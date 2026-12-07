import { NextResponse } from 'next/server';
import { z } from 'zod';
import { currentUser, getSettings, updateSettings } from '@/lib/db/queries';
import { getAllCourses } from '@/lib/db/queries';
import { transact } from '@/lib/db/local';
import { seedDatabase } from '@/lib/db/seed';
import type { LocalDB } from '@/lib/types';

const tx = <T,>(fn: (db: LocalDB) => T) => transact(seedDatabase, fn);
import { hashPassword } from '@/lib/auth';
import { courses as baseCourses } from '@/data/courses';
import { newId } from '@/lib/db/local';
import type { Role } from '@/lib/types';

/**
 * Admin API. Every branch re-checks the role on the server — the UI hiding
 * buttons is never treated as security.
 */
async function requireAdmin() {
  const user = await currentUser();
  if (!user) return { error: NextResponse.json({ error: 'UNAUTHENTICATED' }, { status: 401 }) };
  if (user.role !== 'admin') return { error: NextResponse.json({ error: 'Admin permission required.' }, { status: 403 }) };
  return { user };
}

const userUpdate = z.object({
  action: z.literal('user.update'),
  userId: z.string().min(1),
  role: z.enum(['student', 'parent', 'instructor', 'admin']).optional(),
  level: z.enum(['unknown', 'pre-a1', 'a1', 'a2', 'b1', 'b2', 'c1', 'c2']).optional(),
  name: z.string().trim().min(2).max(80).optional(),
});

const userCreate = z.object({
  action: z.literal('user.create'),
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(160),
  password: z.string().min(8).max(200),
  role: z.enum(['student', 'parent', 'instructor', 'admin']),
});

const userDelete = z.object({ action: z.literal('user.delete'), userId: z.string().min(1) });
const coursePublish = z.object({ action: z.literal('course.publish'), courseId: z.string().min(1), published: z.boolean() });
const courseDelete = z.object({ action: z.literal('course.delete'), courseId: z.string().min(1) });
const settingsUpdate = z.object({
  action: z.literal('settings.update'),
  siteName: z.string().min(1).max(60).optional(),
  supportEmail: z.string().email().max(160).optional(),
  maintenance: z.boolean().optional(),
  announcement: z.string().max(300).optional(),
  pricingNote: z.string().max(300).optional(),
});
const announce = z.object({
  action: z.literal('announce'),
  title: z.string().min(2).max(120),
  titleAr: z.string().min(2).max(120),
  body: z.string().min(2).max(500),
  bodyAr: z.string().min(2).max(500),
  audience: z.enum(['all', 'kids', 'adults']).default('all'),
});
const messageHandled = z.object({ action: z.literal('message.handle'), messageId: z.string().min(1) });

const bodySchema = z.discriminatedUnion('action', [
  userUpdate,
  userCreate,
  userDelete,
  coursePublish,
  courseDelete,
  settingsUpdate,
  announce,
  messageHandled,
]);

export async function GET() {
  const guard = await requireAdmin();
  if (guard.error) return guard.error;
  const [all, settings] = await Promise.all([getAllCourses(), getSettings()]);
  return NextResponse.json({ courses: all, settings });
}

export async function POST(req: Request) {
  const guard = await requireAdmin();
  if (guard.error) return guard.error;

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
  const parsed = bodySchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: 'Invalid admin action', issues: parsed.error.flatten() }, { status: 400 });
  const d = parsed.data;

  try {
    if (d.action === 'user.update') {
      const ok = await tx((db) => {
        const u = db.users.find((x) => x.id === d.userId);
        if (!u) return false;
        if (d.role) u.role = d.role as Role;
        if (d.level) u.level = d.level;
        if (d.name) u.name = d.name;
        return true;
      });
      return ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    if (d.action === 'user.create') {
      const exists = await tx((db) => db.users.some((u) => u.email.toLowerCase() === d.email.toLowerCase()));
      if (exists) return NextResponse.json({ error: 'That email already exists.' }, { status: 409 });
      await tx((db) => {
        db.users.push({
          id: newId('user'),
          name: d.name,
          email: d.email.toLowerCase(),
          passwordHash: hashPassword(d.password),
          role: d.role as Role,
          locale: 'en',
          avatarColor: 'sky',
          createdAt: new Date().toISOString(),
          level: 'unknown',
          audience: d.role === 'parent' ? 'adults' : 'adults',
        });
      });
      return NextResponse.json({ ok: true });
    }

    if (d.action === 'user.delete') {
      if (d.userId === guard.user!.id) return NextResponse.json({ error: 'You cannot delete your own admin account.' }, { status: 400 });
      const ok = await tx((db) => {
        const i = db.users.findIndex((u) => u.id === d.userId);
        if (i < 0) return false;
        const isParentOf = db.users.some((u) => u.parentId === d.userId);
        if (isParentOf) return false;
        db.users.splice(i, 1);
        db.enrollments = db.enrollments.filter((e) => e.userId !== d.userId);
        db.lessonProgress = db.lessonProgress.filter((l) => l.userId !== d.userId);
        db.vocabProgress = db.vocabProgress.filter((v) => v.userId !== d.userId);
        db.quizAttempts = db.quizAttempts.filter((q) => q.userId !== d.userId);
        db.activity = db.activity.filter((a) => a.userId !== d.userId);
        db.notifications = db.notifications.filter((n) => n.userId !== d.userId);
        db.userAchievements = db.userAchievements.filter((a) => a.userId !== d.userId);
        db.certificates = db.certificates.filter((c) => c.userId !== d.userId);
        return true;
      });
      if (!ok) return NextResponse.json({ error: 'Cannot delete this user (not found, or they still have child profiles).' }, { status: 400 });
      return NextResponse.json({ ok: true });
    }

    if (d.action === 'course.publish') {
      const ok = await tx((db) => {
        const c = db.courses.find((x) => x.id === d.courseId);
        if (!c) return false;
        c.published = d.published;
        c.updatedAt = new Date().toISOString();
        return true;
      });
      if (!ok) {
        // Built-in catalogue courses are read-only: publishing state is fixed.
        const isBuiltIn = baseCourses.some((c) => c.id === d.courseId);
        return NextResponse.json(
          { error: isBuiltIn ? 'Built-in curriculum courses are published by the curriculum team and cannot be unpublished here.' : 'Course not found' },
          { status: 400 },
        );
      }
      return NextResponse.json({ ok: true });
    }

    if (d.action === 'course.delete') {
      const ok = await tx((db) => {
        const i = db.courses.findIndex((x) => x.id === d.courseId);
        if (i < 0) return false;
        db.courses.splice(i, 1);
        return true;
      });
      if (!ok) {
        const isBuiltIn = baseCourses.some((c) => c.id === d.courseId);
        return NextResponse.json({ error: isBuiltIn ? 'Built-in curriculum courses cannot be deleted.' : 'Course not found' }, { status: 400 });
      }
      return NextResponse.json({ ok: true });
    }

    if (d.action === 'settings.update') {
      await updateSettings({
        siteName: d.siteName,
        supportEmail: d.supportEmail,
        maintenance: d.maintenance,
        announcement: d.announcement,
        pricingNote: d.pricingNote,
      });
      return NextResponse.json({ ok: true });
    }

    if (d.action === 'announce') {
      await tx((db) => {
        const targets = db.users.filter((u) =>
          d.audience === 'all' ? true : u.audience === d.audience,
        );
        for (const u of targets) {
          db.notifications.push({
            id: newId('notif'),
            userId: u.id,
            title: d.title,
            titleAr: d.titleAr,
            body: d.body,
            bodyAr: d.bodyAr,
            kind: 'announcement',
            read: false,
            at: new Date().toISOString(),
            href: '/dashboard',
          });
        }
      });
      return NextResponse.json({ ok: true });
    }

    if (d.action === 'message.handle') {
      const ok = await tx((db) => {
        const m = db.contactMessages.find((x) => x.id === d.messageId);
        if (!m) return false;
        m.handled = true;
        return true;
      });
      return ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: 'Message not found' }, { status: 404 });
    }
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : 'Admin action failed' }, { status: 500 });
  }

  return NextResponse.json({ error: 'Unsupported action' }, { status: 400 });
}

export async function PUT() {
  const guard = await requireAdmin();
  if (guard.error) return guard.error;
  // Data health check used by the admin dashboard
  const all = await getAllCourses();
  return NextResponse.json({
    courses: all.length,
    builtIn: baseCourses.length,
    custom: all.length - baseCourses.length,
  });
}
