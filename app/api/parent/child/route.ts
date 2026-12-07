import { NextResponse } from 'next/server';
import { z } from 'zod';
import { hashPassword } from '@/lib/auth';
import { createChild, currentUser, findUserByEmail, listChildren, setChildGoal } from '@/lib/db/queries';

const createSchema = z.object({
  name: z.string().trim().min(2).max(60),
  age: z.coerce.number().int().min(4).max(12),
  email: z.string().trim().email().max(160),
  password: z.string().min(8).max(200),
  consent: z.literal(true),
});

const goalSchema = z.object({ childId: z.string().min(1).max(120), weeklyMinutes: z.number().int().min(10).max(1000) });

export async function GET() {
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: 'UNAUTHENTICATED' }, { status: 401 });
  if (user.role !== 'parent' && user.role !== 'admin') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  const children = user.role === 'admin' ? [] : await listChildren(user.id);
  return NextResponse.json({ children });
}

export async function POST(req: Request) {
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: 'UNAUTHENTICATED' }, { status: 401 });
  if (user.role !== 'parent' && user.role !== 'admin') return NextResponse.json({ error: 'Only a parent account can add children.' }, { status: 403 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  // Set weekly goal for an existing child of this parent
  const goal = goalSchema.safeParse(body);
  if (goal.success) {
    const kids = await listChildren(user.id);
    if (!kids.some((k) => k.id === goal.data.childId)) return NextResponse.json({ error: 'Child not found for this account.' }, { status: 404 });
    await setChildGoal(user.id, goal.data.childId, goal.data.weeklyMinutes);
    return NextResponse.json({ ok: true });
  }

  const parsed = createSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: 'Please check the child details.', issues: parsed.error.flatten().fieldErrors }, { status: 400 });

  const existing = await findUserByEmail(parsed.data.email);
  if (existing) return NextResponse.json({ error: 'That email is already used. Choose a different one for the child profile.' }, { status: 409 });

  const child = await createChild(user.id, {
    name: parsed.data.name,
    age: parsed.data.age,
    email: parsed.data.email.toLowerCase(),
    passwordHash: hashPassword(parsed.data.password),
  });
  return NextResponse.json({ ok: true, child });
}
