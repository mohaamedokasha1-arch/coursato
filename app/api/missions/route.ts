import { NextResponse } from 'next/server';
import { z } from 'zod';
import { claimMission, currentUser, getMissions } from '@/lib/db/queries';

const schema = z.object({ key: z.string().min(1).max(60) });

export async function GET() {
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: 'UNAUTHENTICATED' }, { status: 401 });
  return NextResponse.json({ missions: await getMissions(user.id) });
}

export async function POST(req: Request) {
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: 'UNAUTHENTICATED' }, { status: 401 });
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: 'Invalid mission' }, { status: 400 });
  const res = await claimMission(user.id, parsed.data.key);
  if (!res.ok) return NextResponse.json({ error: 'Mission is not complete yet.' }, { status: 400 });
  return NextResponse.json({ ok: true, xp: res.xp });
}
