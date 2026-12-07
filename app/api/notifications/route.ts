import { NextResponse } from 'next/server';
import { currentUser, getUserProgress, markNotificationsRead } from '@/lib/db/queries';

export async function GET() {
  const user = await currentUser();
  if (!user) return NextResponse.json({ notifications: [], unread: 0 });
  const p = await getUserProgress(user.id);
  return NextResponse.json({ notifications: p.notifications.slice(0, 20), unread: p.notifications.filter((n) => !n.read).length });
}

export async function POST() {
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: 'UNAUTHENTICATED' }, { status: 401 });
  await markNotificationsRead(user.id);
  return NextResponse.json({ ok: true });
}
