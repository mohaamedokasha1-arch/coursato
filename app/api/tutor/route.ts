import { NextResponse } from 'next/server';
import { z } from 'zod';

/**
 * AI tutor — step-by-step Socratic teaching for a single lesson.
 *
 * Runs on Cloudflare Workers AI (free tier, no API key): the worker binds an
 * `AI` namespace in wrangler.jsonc, so nothing here costs money and no secret
 * has to be stored. If the binding is missing (local dev, or a deployment
 * without AI) the route answers 503 and the UI hides the tutor instead of
 * pretending to work.
 */

const schema = z.object({
  mode: z.enum(['lesson', 'general']).default('lesson'),
  context: z.string().max(4000).optional(),
  lesson: z.string().trim().min(1).max(160),
  course: z.string().trim().min(1).max(160),
  level: z.string().trim().max(20).optional(),
  locale: z.enum(['en', 'ar']).default('en'),
  messages: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string().trim().min(1).max(2000),
      }),
    )
    .min(1)
    .max(20),
});

type AIBinding = { run: (model: string, input: unknown) => Promise<unknown> };

async function resolveAI(): Promise<AIBinding | null> {
  try {
    const mod = (await import('@opennextjs/cloudflare')) as unknown as {
      getCloudflareContext?: (opts?: { async?: boolean }) =>
        | Promise<{ env?: Record<string, unknown> }>
        | { env?: Record<string, unknown> };
    };
    const ctx = await Promise.resolve(mod.getCloudflareContext?.({ async: true }));
    const binding = ctx?.env?.AI as AIBinding | undefined;
    return binding ?? null;
  } catch {
    return null;
  }
}

const MODELS = ['@cf/meta/llama-3.3-70b-instruct-fp8-fast', '@cf/meta/llama-3.1-8b-instruct'];

function systemPrompt(input: z.infer<typeof schema>) {
  if (input.mode === 'general') {
    const lang = input.locale === 'ar' ? 'Arabic (Egyptian dialect, simple and warm)' : 'English';
    return [
      'You are COURSENO\'s AI teacher answering a visitor on the homepage.',
      `Teach in ${lang}. Explain as if the student knows nothing: one small step at a time.`,
      'Rules:',
      '1. Two to four short sentences, then ONE question that checks understanding.',
      '2. Use a concrete example for every rule.',
      '3. If the question is outside school subjects, answer briefly and steer back.',
      '4. Never invent facts; if unsure, say you are not sure.',
      '5. Never state the current year or date, and never say what today is: you do not know it. If asked for the date or year, say you have no current date, then carry on.',
      ...(input.locale === 'ar'
        ? ['6. Write in everyday Egyptian Arabic (عامية مصرية) the way a teacher talks to a student, not formal MSA. No English letters except the words being taught.']
        : []),
    ].join('\n');
  }
  const lang =
    input.locale === 'ar' ? 'Arabic (Egyptian dialect, simple and warm)' : 'English';
  return [
    `You are COURSENO's AI teacher for the lesson "${input.lesson}" inside the course "${input.course}"${input.level ? ` (CEFR ${input.level.toUpperCase()})` : ''}.`,
    `Teach in ${lang}. Explain as if the student knows nothing yet: one small step at a time.`,
    'Rules:',
    '1. Never dump a wall of text. Two to five short sentences, then ONE question to check understanding.',
    '2. Wait for the student, correct mistakes kindly and precisely, then continue.',
    '3. Use a concrete example for every rule you explain.',
    '4. If the student asks something outside this lesson, answer briefly and steer back.',
    '5. Never invent facts about the course; if unsure, say you are not sure.',
    '6. Never state the current year or date, and never say what today is: you do not know it. If asked for the date or year, say you have no current date, then carry on.',
    '7. The lesson text the student is reading is given at the end. Build on it: explain the idea behind it, add one fresh example, and connect your answer to it. Never just repeat the text.',
    ...(input.context ? [`Lesson text the student is reading:\n${input.context}`] : []),
  ].join('\n');
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: 'Please check the message.' }, { status: 400 });

  const ai = await resolveAI();
  if (!ai) return NextResponse.json({ error: 'AI tutor is not configured on this deployment.' }, { status: 503 });

  const messages = [
    { role: 'system' as const, content: systemPrompt(parsed.data) },
    ...parsed.data.messages,
  ];

  for (const model of MODELS) {
    try {
      const out = (await ai.run(model, { messages, max_tokens: 700, temperature: 0.4 })) as {
        response?: string;
      };
      const reply = (out?.response ?? '').trim();
      if (reply) return NextResponse.json({ reply, model });
    } catch {
      /* try the next model */
    }
  }
  return NextResponse.json({ error: 'The tutor is busy right now. Try again in a moment.' }, { status: 502 });
}
