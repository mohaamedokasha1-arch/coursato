import { NextResponse } from 'next/server';
import { z } from 'zod';
import { currentUser, savePlacementResult } from '@/lib/db/queries';
import { computePlacement } from '@/lib/placement';
import { placementQuestions } from '@/data/placement';

const schema = z.object({ answers: z.array(z.number().int().min(0).max(10).nullable()).length(placementQuestions.length) });

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: 'Invalid answer sheet' }, { status: 400 });

  const result = computePlacement(parsed.data.answers);
  const user = await currentUser();
  if (user) {
    await savePlacementResult({
      userId: user.id,
      level: result.level,
      score: result.score,
      total: result.maxScore,
      breakdown: result.breakdown,
      recommendedCourse: result.recommendedCourse,
    });
  }
  return NextResponse.json({ ok: true, result, saved: Boolean(user) });
}
