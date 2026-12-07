import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import type { LocalDB } from '@/lib/types';

/**
 * Local JSON demo database.
 *
 * COURSENO boots with zero configuration. When Supabase environment
 * variables are absent, the app runs in "Local demo mode": all accounts,
 * progress, certificates and content live in ./.data/courseno.json.
 *
 * This is intentionally a single small module with an async mutex so the
 * rest of the app never cares which storage backend is active. Server-side
 * only. See database/schema.sql + docs/SUPABASE.md for the cloud schema.
 */

const DATA_DIR = process.env.COURSENO_DATA_DIR
  ? path.resolve(process.cwd(), process.env.COURSENO_DATA_DIR)
  : path.join(process.cwd(), '.data');
const DB_FILE = path.join(DATA_DIR, 'courseno.json');

declare global {
  // eslint-disable-next-line no-var
  var __coursenoDb: { data: LocalDB | null; queue: Promise<unknown> } | undefined;
}

const g = globalThis as typeof globalThis & {
  __coursenoDb?: { data: LocalDB | null; queue: Promise<unknown> };
};

if (!g.__coursenoDb) g.__coursenoDb = { data: null, queue: Promise.resolve() };
const state = g.__coursenoDb!;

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

function readFileSync(): LocalDB {
  try {
    if (!fs.existsSync(DB_FILE)) return emptyDB();
    const raw = fs.readFileSync(DB_FILE, 'utf8');
    if (!raw.trim()) return emptyDB();
    const parsed = JSON.parse(raw) as LocalDB;
    return { ...emptyDB(), ...parsed, settings: { ...emptyDB().settings, ...parsed.settings } };
  } catch {
    return emptyDB();
  }
}

function writeFileSync(data: LocalDB) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmp = `${DB_FILE}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmp, DB_FILE);
}

export function isCloudConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
}

export function storageMode(): 'cloud' | 'local' {
  return isCloudConfigured() ? 'cloud' : 'local';
}

/** Ensure the database exists and has seed content. Runs once per process. */
export async function ensureDB(seed: (db: LocalDB) => void): Promise<LocalDB> {
  if (state.data) return state.data;
  const data = readFileSync();
  if (!data.seededAt) {
    seed(data);
    data.seededAt = new Date().toISOString();
    writeFileSync(data);
  }
  state.data = data;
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
    const db = await ensureDB(seed);
    const result = await fn(db);
    writeFileSync(db);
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
