import crypto from 'node:crypto';
import type { LocalDB } from '@/lib/types';

/**
 * JSON document database.
 *
 * The app boots with zero configuration. All accounts, progress, certificates
 * and content live in one JSON document. Where that document is stored depends
 * on the host:
 *
 *   - Cloudflare KV (binding COURSENO_KV) when deployed to Cloudflare Workers.
 *   - ./.data/courseno.json on any Node host.
 *
 * This is intentionally a single small module with an async mutex so the rest
 * of the app never cares which backend is active. Server-side only. See
 * database/schema.sql + docs/SUPABASE.md for the cloud SQL schema.
 */

const DB_FILE_NAME = 'courseno.json';
const KV_KEY = 'courseno/db.json';
/** How long a Cloudflare KV read is reused before asking KV again. */
const KV_CACHE_MS = 0;

type KVLike = {
  get(key: string): Promise<string | null>;
  put(key: string, value: string): Promise<void>;
};

declare global {
  // eslint-disable-next-line no-var
  var __coursenoDb:
    | { data: LocalDB | null; loadedAt: number; queue: Promise<unknown> }
    | undefined;
}

const g = globalThis as typeof globalThis & {
  __coursenoDb?: { data: LocalDB | null; loadedAt: number; queue: Promise<unknown> };
};

if (!g.__coursenoDb) g.__coursenoDb = { data: null, loadedAt: 0, queue: Promise.resolve() };
const state = g.__coursenoDb!;

let kv: KVLike | null = null;

/**
 * Resolve the Cloudflare KV binding. A miss is never cached: the binding only
 * exists inside a request scope, so resolving outside one must not poison the
 * binding for later requests. In production (COURSENO_STORAGE=kv) a missing
 * binding is a hard error rather than a silent fallback to local files, which
 * would give every isolate its own private database.
 */
async function resolveKV(): Promise<KVLike | null> {
  if (kv) return kv;
  const mod = (await import('@opennextjs/cloudflare')) as unknown as {
    getCloudflareContext?: (opts?: { async?: boolean }) =>
      | Promise<{ env?: Record<string, unknown> }>
      | { env?: Record<string, unknown> };
  };
  try {
    const ctx = await Promise.resolve(mod.getCloudflareContext?.({ async: true }));
    const binding = ctx?.env?.COURSENO_KV;
    if (binding) kv = binding as KVLike;
  } catch {
    /* not inside a Cloudflare request scope */
  }
  if (!kv && process.env.COURSENO_STORAGE === 'kv') {
    throw new Error('COURSENO_KV binding unavailable in this context; refusing to use local file storage.');
  }
  return kv;
}

const emptyDB = (): LocalDB => ({
  version: 1,
  seededAt: '',
  users: [],
  courses: [],
  enrollments: [],
  lessonProgress: [],
  vocabProgress: [],
  quizAttempts: [],
  activity: [],
  userAchievements: [],
  certificates: [],
  notifications: [],
  placementResults: [],
  contactMessages: [],
  blogPosts: [],
  missions: [],
  childGoals: [],
  settings: {
    siteName: 'COURSENO',
    supportEmail: 'hello@courseno.example',
    maintenance: false,
    pricingNote: 'Core learning is free while COURSENO is in public beta.',
  },
});

function normalize(parsed: Partial<LocalDB> | null): LocalDB {
  if (!parsed || typeof parsed !== 'object') return emptyDB();
  return {
    ...emptyDB(),
    ...parsed,
    settings: { ...emptyDB().settings, ...(parsed.settings ?? {}) },
  } as LocalDB;
}

async function readRaw(): Promise<string | null> {
  const binding = await resolveKV();
  if (binding) {
    try {
      return await binding.get(KV_KEY);
    } catch (err) {
      throw err;
    }
  }
  try {
    const [{ default: fs }, { default: path }] = await Promise.all([
      import('node:fs'),
      import('node:path'),
    ]);
    const dir = process.env.COURSENO_DATA_DIR
      ? path.resolve(process.cwd(), process.env.COURSENO_DATA_DIR)
      : path.join(process.cwd(), '.data');
    const file = path.join(dir, DB_FILE_NAME);
    if (!fs.existsSync(file)) return null;
    return fs.readFileSync(file, 'utf8');
  } catch {
    return null;
  }
}

async function writeRaw(raw: string): Promise<void> {
  const binding = await resolveKV();
  if (binding) {
    await binding.put(KV_KEY, raw);
    return;
  }
  const [{ default: fs }, { default: path }] = await Promise.all([
    import('node:fs'),
    import('node:path'),
  ]);
  const dir = process.env.COURSENO_DATA_DIR
    ? path.resolve(process.cwd(), process.env.COURSENO_DATA_DIR)
    : path.join(process.cwd(), '.data');
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, DB_FILE_NAME);
  const tmp = `${file}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, raw, 'utf8');
  fs.renameSync(tmp, file);
}

export function isCloudConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
}

export function storageMode(): 'cloud' | 'local' | 'kv' {
  if (process.env.COURSENO_STORAGE === 'kv') return 'kv';
  return isCloudConfigured() ? 'cloud' : 'local';
}

/** Ensure the database exists and has seed content. */
export async function ensureDB(seed: (db: LocalDB) => void): Promise<LocalDB> {
  const binding = await resolveKV();
  const now = Date.now();
  if (state.data && (!binding || now - state.loadedAt < KV_CACHE_MS)) return state.data;

  let raw: string | null = null;
  let readFailed = false;
  try {
    raw = await readRaw();
  } catch {
    readFailed = true;
  }
  let data: LocalDB = emptyDB();
  try {
    data = normalize(raw && raw.trim() ? (JSON.parse(raw) as Partial<LocalDB>) : null);
  } catch {
    data = emptyDB();
    readFailed = true;
  }
  if (!data.seededAt) {
    seed(data);
    data.seededAt = new Date().toISOString();
    // Never overwrite an existing database with seed data: write only when the
    // key is genuinely absent and the read succeeded.
    if (!readFailed && raw === null) await writeRaw(JSON.stringify(data));
  }
  state.data = data;
  state.loadedAt = now;
  return data;
}

export async function readDB(seed: (db: LocalDB) => void): Promise<LocalDB> {
  return ensureDB(seed);
}

/**
 * Serialize a read-modify-write transaction. The callback receives the live
 * in-memory copy and mutates it; the result is persisted atomically.
 */
export async function transact<T>(
  seed: (db: LocalDB) => void,
  fn: (db: LocalDB) => T | Promise<T>,
): Promise<T> {
  const run = async () => {
    state.data = null;
    state.loadedAt = 0;
    const db = await ensureDB(seed);
    const result = await fn(db);
    await writeRaw(JSON.stringify(db));
    state.loadedAt = Date.now();
    return result;
  };
  const next = state.queue.then(run, run);
  state.queue = next.catch(() => undefined);
  return next as Promise<T>;
}

export function newId(prefix = 'id') {
  return `${prefix}_${crypto.randomBytes(9).toString('base64url')}`;
}

export function idFrom(prefix: string, ...parts: string[]) {
  return `${prefix}_${crypto.createHash('sha1').update(parts.join('|')).digest('hex').slice(0, 14)}`;
}

/** Alias used by API routes: transpose the (seed, fn) argument order. */
export function tx<T>(seed: (db: LocalDB) => void, fn: (db: LocalDB) => T | Promise<T>): Promise<T> {
  return transact(seed, fn);
}
