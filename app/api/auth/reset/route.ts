import { NextResponse } from 'next/server';
import { z } from 'zod';
import { hashPassword, passwordIssues, readResetToken } from '@/lib/auth';
import { tx } from '@/lib/db/local';
import { seedDatabase } from '@/lib/db/seed';

const schema = z.object({ token: z.string().min(10), password: z.string().min(8).max(200) });

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: 'Invalid reset request.' }, { status: 400 });
  const issues = passwordIssues(parsed.data.password);
  if (issues.length) return NextResponse.json({ error: `Password needs: ${issues.join(', ')}` }, { status: 400 });

  const payload = readResetToken(parsed.data.token);
  if (!payload) return NextResponse.json({ error: 'This reset link is invalid or has expired. Request a new one.' }, { status: 400 });

  const hash = hashPassword(parsed.data.password);
  const updated = await tx(seedDatabase, (db) => {
    const user = db.users.find((u) => u.id === payload.uid);
    if (!user) return false;
    user.passwordHash = hash;
    return true;
  });
  if (!updated) return NextResponse.json({ error: 'This reset link is invalid or has expired.' }, { status: 400 });
  return NextResponse.json({ ok: true, redirect: '/login' });
}
