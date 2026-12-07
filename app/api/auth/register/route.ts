import { NextResponse } from 'next/server';
import { z } from 'zod';
import { hashPassword, passwordIssues, setSessionCookie, verifyPassword } from '@/lib/auth';
import { findUserByEmail, findUserById } from '@/lib/db/queries';
import { tx } from '@/lib/db/local';
import { seedDatabase } from '@/lib/db/seed';
import type { Role, StoredUser } from '@/lib/types';
import { newId } from '@/lib/db/local';

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(160),
  password: z.string().min(8).max(200),
  role: z.enum(['student', 'parent', 'instructor']).default('student'),
  audience: z.enum(['kids', 'adults']).default('adults'),
  childName: z.string().trim().min(2).max(60).optional(),
  childAge: z.coerce.number().int().min(4).max(12).optional(),
  consent: z.boolean().optional(),
});

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Please check the form fields.', issues: parsed.error.flatten().fieldErrors }, { status: 400 });
  }
  const data = parsed.data;
  const issues = passwordIssues(data.password);
  if (issues.length) return NextResponse.json({ error: `Password needs: ${issues.join(', ')}` }, { status: 400 });

  const existing = await findUserByEmail(data.email);
  if (existing) return NextResponse.json({ error: 'An account with this email already exists. Log in instead?' }, { status: 409 });

  if (data.role === 'student' && data.audience === 'kids' && !data.consent) {
    return NextResponse.json({ error: 'A parent or guardian must consent for children’s accounts.' }, { status: 400 });
  }
  if (data.role === 'student' && data.audience === 'kids' && (!data.childName || !data.childAge)) {
    return NextResponse.json({ error: 'Please add the child’s name and age.' }, { status: 400 });
  }

  const colors = ['royal', 'sun', 'grape', 'mint', 'sky', 'coral'];
  const passwordHash = hashPassword(data.password);
  const id = newId('user');

  // A parent registration also creates the supervised child profile.
  const parentId = data.role === 'parent' ? id : undefined;

  const user: StoredUser = {
    id,
    name: data.role === 'student' && data.audience === 'kids' ? data.childName! : data.name,
    email: data.email.toLowerCase(),
    passwordHash,
    role: data.role as Role,
    locale: 'en',
    avatarColor: colors[Math.floor(Math.random() * colors.length)],
    createdAt: new Date().toISOString(),
    level: 'unknown',
    audience: data.audience,
    ageGroup: data.audience === 'kids' && data.childAge ? (data.childAge <= 6 ? '4-6' : data.childAge <= 9 ? '7-9' : '10-12') : undefined,
    parentId,
    goalMinutes: data.audience === 'kids' ? 15 : 20,
  };

  const child: StoredUser | null =
    data.role === 'parent' && data.childName && data.childAge
      ? {
          id: newId('user'),
          name: data.childName,
          email: `${data.email.split('@')[0]}+child@kids.courseno.app`,
          passwordHash,
          role: 'student',
          locale: 'en',
          avatarColor: 'sun',
          createdAt: new Date().toISOString(),
          level: 'pre-a1',
          audience: 'kids',
          ageGroup: data.childAge <= 6 ? '4-6' : data.childAge <= 9 ? '7-9' : '10-12',
          parentId,
          goalMinutes: 15,
        }
      : null;

  await tx(seedDatabase, (db) => {
    db.users.push(user);
    if (child) {
      db.users.push(child);
      db.enrollments.push({ userId: child.id, courseId: 'course-kids', at: new Date().toISOString() });
      db.childGoals.push({ parentId: id, childId: child.id, weeklyMinutes: 60 });
      db.notifications.push({
        id: newId('notif'),
        userId: id,
        title: `Welcome! ${child.name}’s Kids profile is ready.`,
        titleAr: `أهلًا! ملف ${child.name} في عالم الأطفال جاهز.`,
        body: 'Open the Parent Dashboard to follow progress and set a weekly goal.',
        bodyAr: 'افتح لوحة ولي الأمر لمتابعة التقدم وتحديد هدف أسبوعي.',
        kind: 'announcement',
        read: false,
        at: new Date().toISOString(),
        href: '/parent',
      });
    } else {
      db.notifications.push({
        id: newId('notif'),
        userId: id,
        title: 'Welcome to COURSENO',
        titleAr: 'أهلًا بيك في كورسينو',
        body: 'Take the free placement test or browse the catalogue to choose your first course.',
        bodyAr: 'اعمل اختبار تحديد المستوى المجاني أو تصفح الكتالوج واختار أول دورة.',
        kind: 'announcement',
        read: false,
        at: new Date().toISOString(),
        href: '/placement-test',
      });
    }
  });

  const saved = await findUserById(id);
  if (!saved || !verifyPassword(data.password, saved.passwordHash)) {
    return NextResponse.json({ error: 'Account creation failed. Please try again.' }, { status: 500 });
  }

  await setSessionCookie({ uid: user.id, role: user.role, aud: user.audience });
  return NextResponse.json({ ok: true, user: { id, name: user.name, role: user.role }, redirect: '/' });
}
