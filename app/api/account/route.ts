import { NextResponse } from 'next/server';
import { z } from 'zod';
import { hashPassword, passwordIssueCodes, passwordIssues, verifyPassword } from '@/lib/auth';
import { currentUser } from '@/lib/db/queries';
import { tx } from '@/lib/db/local';
import { seedDatabase } from '@/lib/db/seed';
import { saveContactMessage } from '@/lib/db/queries';

const profileSchema = z.object({
  action: z.literal('profile'),
  name: z.string().trim().min(2).max(80),
  bio: z.string().trim().max(280).optional().default(''),
  goalMinutes: z.coerce.number().int().min(5).max(180),
  locale: z.enum(['en', 'ar']),
  avatarColor: z.enum(['royal', 'sun', 'grape', 'mint', 'sky', 'coral']),
});

const passwordSchema = z.object({
  action: z.literal('password'),
  current: z.string().min(1).max(200),
  next: z.string().min(8).max(200),
});

const deleteRequestSchema = z.object({
  action: z.literal('delete-request'),
  reason: z.string().trim().max(500).optional().default(''),
});

const bodySchema = z.discriminatedUnion('action', [profileSchema, passwordSchema, deleteRequestSchema]);

/**
 * Self-service account updates. The user id always comes from the signed
 * session — a client can never patch another user's record.
 */
export async function POST(req: Request) {
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: 'UNAUTHENTICATED' }, { status: 401 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
  const parsed = bodySchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: 'Please check the fields and try again.' }, { status: 400 });

  const d = parsed.data;
  if (d.action === 'profile') {
    await tx(seedDatabase, (db) => {
      const u = db.users.find((x) => x.id === user.id);
      if (!u) return;
      u.name = d.name;
      u.bio = d.bio;
      u.goalMinutes = d.goalMinutes;
      u.locale = d.locale;
      u.avatarColor = d.avatarColor;
    });
    return NextResponse.json({ ok: true, message: 'Profile updated.' });
  }

  if (d.action === 'delete-request') {
    // Deletion is never silent and never immediate: the request lands in the
    // admin inbox with the *session* identity attached, so the admin can act on
    // it and the learner has a written record that they asked.
    await saveContactMessage({
      name: user.name,
      email: user.email,
      topic: 'deletion',
      message: `Account deletion requested by ${user.name} <${user.email}> (${user.role}). Reason: ${d.reason || 'not given'}`,
    });
    return NextResponse.json({ ok: true, message: 'Your deletion request was recorded. An administrator will action it.' });
  }

  const issues = passwordIssues(d.next);
  const issueCodes = passwordIssueCodes(d.next);
  // Stable code + English detail: the client localises from the code so an
  // Arabic learner never receives an English-only error.
  if (issues.length) return NextResponse.json({ error: `Password needs: ${issues.join(', ')}`, code: 'WEAK_PASSWORD', issues, issueCodes }, { status: 400 });

  const updated = await tx(seedDatabase, (db) => {
    const u = db.users.find((x) => x.id === user.id);
    if (!u) return 'missing' as const;
    if (!verifyPassword(d.current, u.passwordHash)) return 'wrong' as const;
    u.passwordHash = hashPassword(d.next);
    return 'ok' as const;
  });
  if (updated === 'missing') return NextResponse.json({ error: 'Account not found.', code: 'ACCOUNT_MISSING' }, { status: 404 });
  if (updated === 'wrong') return NextResponse.json({ error: 'Your current password is incorrect.', code: 'WRONG_CURRENT_PASSWORD' }, { status: 400 });
  return NextResponse.json({ ok: true, message: 'Password changed.', code: 'PASSWORD_CHANGED' });
}
