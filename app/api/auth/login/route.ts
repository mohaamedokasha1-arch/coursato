import { NextResponse } from 'next/server';
import { z } from 'zod';
import { setSessionCookie, verifyPassword } from '@/lib/auth';
import { findUserByEmail } from '@/lib/db/queries';

const schema = z.object({
  email: z.string().trim().email().max(160),
  password: z.string().min(1).max(200),
});

const attempts = new Map<string, { count: number; first: number }>();

function rateLimited(key: string) {
  const now = Date.now();
  const rec = attempts.get(key);
  if (!rec || now - rec.first > 10 * 60_000) {
    attempts.set(key, { count: 1, first: now });
    return false;
  }
  rec.count += 1;
  return rec.count > 12;
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: 'Enter a valid email and password.' }, { status: 400 });

  const key = parsed.data.email.toLowerCase();
  if (rateLimited(key)) {
    return NextResponse.json({ error: 'Too many attempts. Please wait a few minutes.' }, { status: 429 });
  }

  const user = await findUserByEmail(parsed.data.email);
  // Always run a hash comparison to reduce timing differences.
  const ok = user ? verifyPassword(parsed.data.password, user.passwordHash) : verifyPassword(parsed.data.password, 'scrypt$16384$8$1$00$00');
  if (!user || !ok) {
    return NextResponse.json({ error: 'Email or password is incorrect.' }, { status: 401 });
  }

  attempts.delete(key);
  await setSessionCookie({ uid: user.id, role: user.role, aud: user.audience });

  const redirect =
    user.role === 'admin' ? '/admin' : user.role === 'instructor' ? '/instructor' : user.role === 'parent' ? '/parent' : user.audience === 'kids' ? '/kids' : '/dashboard';

  return NextResponse.json({ ok: true, redirect, user: { id: user.id, name: user.name, role: user.role } });
}
