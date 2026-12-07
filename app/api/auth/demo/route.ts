import { NextResponse } from 'next/server';
import { z } from 'zod';
import { demoAuthAllowed, setSessionCookie } from '@/lib/auth';
import { findUserByEmail } from '@/lib/db/queries';
import { storageMode } from '@/lib/db/local';

const schema = z.object({ role: z.enum(['student', 'parent', 'instructor', 'admin', 'kid']) });

const emails: Record<string, string> = {
  student: 'student@courseno.app',
  parent: 'parent@courseno.app',
  instructor: 'instructor@courseno.app',
  admin: 'admin@courseno.app',
  kid: 'youssef@courseno.app',
};

export async function POST(req: Request) {
  if (!demoAuthAllowed()) {
    return NextResponse.json({ error: 'Demo accounts are disabled in this deployment.' }, { status: 403 });
  }
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: 'Unknown demo role.' }, { status: 400 });

  const user = await findUserByEmail(emails[parsed.data.role]);
  if (!user || !user.demo) return NextResponse.json({ error: 'Demo account not available.' }, { status: 404 });

  await setSessionCookie({ uid: user.id, role: user.role, aud: user.audience });
  const redirect =
    parsed.data.role === 'admin'
      ? '/admin'
      : parsed.data.role === 'instructor'
        ? '/instructor'
        : parsed.data.role === 'parent'
          ? '/parent'
          : parsed.data.role === 'kid'
            ? '/kids'
            : '/dashboard';

  return NextResponse.json({ ok: true, redirect, mode: storageMode(), demoPassword: 'Courseno123' });
}
