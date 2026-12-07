import { NextResponse } from 'next/server';
import { z } from 'zod';
import { saveContactMessage } from '@/lib/db/queries';
import { CONTACT_TOPICS } from '@/lib/types';

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(160),
  topic: z.enum(CONTACT_TOPICS),
  message: z.string().trim().min(10).max(3000),
  website: z.string().max(0).optional(),
});

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Please complete every field. Messages need at least 10 characters.' }, { status: 400 });
  }
  if (parsed.data.website) return NextResponse.json({ ok: true }); // honeypot
  await saveContactMessage({ name: parsed.data.name, email: parsed.data.email, topic: parsed.data.topic, message: parsed.data.message });
  return NextResponse.json({ ok: true, message: 'Thank you — your message is saved and the team reviews messages in the admin dashboard.' });
}
