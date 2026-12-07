import { NextResponse } from 'next/server';
import { z } from 'zod';
import { currentUser, enroll, getCourseById } from '@/lib/db/queries';

const schema = z.object({ courseId: z.string().min(1).max(120) });

export async function POST(req: Request) {
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: 'UNAUTHENTICATED' }, { status: 401 });
  if (user.role === 'parent') return NextResponse.json({ error: 'Parents enrol through their child profiles.' }, { status: 403 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: 'Invalid course' }, { status: 400 });

  const course = await getCourseById(parsed.data.courseId);
  if (!course || !course.published) return NextResponse.json({ error: 'Course not found' }, { status: 404 });

  const res = await enroll(user.id, course.id);
  return NextResponse.json({ ...res, ok: true, slug: course.slug, lessons: course.modules.flatMap((m) => m.lessons)[0]?.id });
}
