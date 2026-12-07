import { NextResponse } from 'next/server';
import { z } from 'zod';
import { currentUser } from '@/lib/db/queries';
import { completeLesson, recordActivity, saveQuizAttempt, setWordProgress } from '@/lib/db/queries';

const bodySchema = z.discriminatedUnion('action', [
  z.object({
    action: z.literal('complete-lesson'),
    courseId: z.string().min(1).max(120),
    lessonId: z.string().min(1).max(120),
    minutes: z.number().int().min(1).max(600),
    xp: z.number().int().min(0).max(1000),
    score: z.number().int().min(0).max(500).optional(),
    total: z.number().int().min(1).max(500).optional(),
    label: z.string().min(1).max(160),
    labelAr: z.string().min(1).max(160),
  }),
  z.object({
    action: z.literal('activity'),
    type: z.string().min(1).max(60),
    label: z.string().min(1).max(160),
    labelAr: z.string().min(1).max(160),
    xp: z.number().int().min(0).max(500),
    minutes: z.number().int().min(0).max(300),
    href: z.string().max(300).optional(),
  }),
  z.object({
    action: z.literal('quiz'),
    kind: z.enum(['grammar', 'lesson', 'kids-unit', 'placement', 'reading', 'listening', 'vocab', 'game', 'conversation', 'challenge']),
    refId: z.string().min(1).max(120),
    score: z.number().int().min(0).max(500),
    total: z.number().int().min(1).max(500),
  }),
  z.object({
    action: z.literal('word'),
    wordId: z.string().min(1).max(120),
    status: z.enum(['learning', 'known']),
  }),
]);

export async function POST(req: Request) {
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: 'UNAUTHENTICATED' }, { status: 401 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }
  const parsed = bodySchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: 'Invalid progress payload' }, { status: 400 });

  const d = parsed.data;
  try {
    if (d.action === 'complete-lesson') {
      const res = await completeLesson({
        userId: user.id,
        courseId: d.courseId,
        lessonId: d.lessonId,
        minutes: d.minutes,
        xp: d.xp,
        score: d.score,
        total: d.total,
        label: d.label,
        labelAr: d.labelAr,
      });
      return NextResponse.json({ ...res, ok: true });
    }
    if (d.action === 'activity') {
      const res = await recordActivity({ userId: user.id, type: d.type, label: d.label, labelAr: d.labelAr, xp: d.xp, minutes: d.minutes, href: d.href });
      return NextResponse.json({ ...res, ok: true });
    }
    if (d.action === 'quiz') {
      await saveQuizAttempt({ userId: user.id, kind: d.kind, refId: d.refId, score: d.score, total: d.total });
      return NextResponse.json({ ok: true });
    }
    if (d.action === 'word') {
      const rec = await setWordProgress(user.id, d.wordId, d.status);
      return NextResponse.json({ ok: true, word: rec });
    }
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'Unknown error';
    return NextResponse.json({ error: msg }, { status: 400 });
  }
  return NextResponse.json({ error: 'Unsupported action' }, { status: 400 });
}
