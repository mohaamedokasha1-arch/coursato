import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

type Ctx = { env?: Record<string, unknown> };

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
    out.hasCtx = Boolean(ctx);
    out.envKeys = ctx?.env ? Object.keys(ctx.env) : null;
    const kv = ctx?.env?.COURSENO_KV as
      | { get(k: string): Promise<string | null>; put(k: string, v: string): Promise<void> }
      | undefined;
    out.hasKV = Boolean(kv);
    if (kv) {
      const stamp = String(Date.now());
      await kv.put('diag/ping', stamp);
      out.ping = await kv.get('diag/ping');
      out.pingOk = out.ping === stamp;
    }
  } catch (e) {
    out.error = String(e);
  }
  return NextResponse.json(out);
}
