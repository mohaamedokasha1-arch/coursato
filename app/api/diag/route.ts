import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

type Ctx = { env?: Record<string, unknown> };
type KV = { get(k: string): Promise<string | null>; put(k: string, v: string): Promise<void> };
type Row = { email?: string; role?: string };

export async function GET() {
  const out: Record<string, unknown> = {
    nodeEnv: process.env.NODE_ENV ?? null,
    storageVar: process.env.COURSENO_STORAGE ?? null,
  };
  try {
    const mod = (await import('@opennextjs/cloudflare')) as unknown as {
      getCloudflareContext?: (opts?: { async?: boolean }) => Promise<Ctx> | Ctx;
    };
    const ctx = await Promise.resolve(mod.getCloudflareContext?.({ async: true }));
    const kv = ctx?.env?.COURSENO_KV as KV | undefined;
    out.hasKV = Boolean(kv);
    if (kv) {
      const raw = await kv.get('courseno/db.json');
      out.dbBytes = raw ? raw.length : null;
      try {
        const d = JSON.parse(raw ?? '{}') as { users?: Row[]; seededAt?: string };
        out.dbSeededAt = d.seededAt ?? null;
        out.dbUsers = (d.users ?? []).map((u) => `${u.email}:${u.role}`);
      } catch (e) {
        out.dbParseError = String(e);
      }
    }
  } catch (e) {
    out.error = String(e);
  }
  return NextResponse.json(out);
}
