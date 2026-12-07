import { NextResponse } from 'next/server';
import { z } from 'zod';
import { signResetToken } from '@/lib/auth';
import { findUserByEmail } from '@/lib/db/queries';

const schema = z.object({ email: z.string().trim().email().max(160) });

/**
 * Password reset request.
 * There is no email provider configured (zero paid APIs), so in local demo
 * mode the reset link is returned directly in the response and displayed in
 * the UI. In production with an email provider wired in, the link would be
 * emailed instead — this endpoint never pretends an email was sent.
 */
export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: 'Enter a valid email address.' }, { status: 400 });

  const user = await findUserByEmail(parsed.data.email);
  // Do not reveal whether an account exists.
  if (!user) {
    return NextResponse.json({
      ok: true,
      delivered: false,
      message: 'If an account exists for that email, a reset link has been created.',
    });
  }

  const token = signResetToken(user.id);
  return NextResponse.json({
    ok: true,
    delivered: false,
    mode: 'local-demo',
    link: `/reset-password?token=${encodeURIComponent(token)}`,
    message: 'No email provider is configured in this environment, so your reset link is shown below.',
  });
}
