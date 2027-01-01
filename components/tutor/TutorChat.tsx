'use client';

import { useState } from 'react';
import { Bot, Send, Sparkles, User } from 'lucide-react';
import { useI18n } from '@/lib/locale-context';

type Msg = { role: 'user' | 'assistant'; content: string };

/**
 * In-lesson AI teacher. One conversation per lesson, held in memory: the student
 * asks anything in the lesson, the teacher explains one step at a time, asks a
 * question back and corrects the answer.
 */
export function TutorChat({
  lesson,
  course,
  level,
  context,
}: {
  lesson: string;
  course: string;
  level?: string;
  /** The lesson text the student is reading, so the teacher can build on it. */
  context?: string;
}) {
  const { locale } = useI18n();
  const ar = locale === 'ar';
  const [messages, setMessages] = useState<Msg[]>([]);
  const [draft, setDraft] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const ask = async (text: string) => {
    const question = text.trim();
    if (!question || busy) return;
    const next: Msg[] = [...messages, { role: 'user', content: question }];
    setMessages(next);
    setDraft('');
    setBusy(true);
    setError(null);
    try {
      const res = await fetch('/api/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lesson, course, level, locale, context, messages: next }),
      });
      const data = (await res.json()) as { reply?: string; error?: string };
      if (!res.ok || !data.reply) throw new Error(data.error || 'tutor failed');
      setMessages([...next, { role: 'assistant', content: data.reply }]);
    } catch {
      setError(
        ar
          ? 'المدرس مش متاح دلوقتي. جرّب تاني بعد شوية.'
          : 'The teacher is unavailable right now. Try again in a moment.',
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="mt-8 rounded-2xl border border-ink-200 bg-white p-4 shadow-card sm:p-5" aria-label={ar ? 'المدرس الذكي' : 'AI teacher'}>
      <div className="flex items-center gap-2">
        <span className="grid h-8 w-8 place-items-center rounded-xl bg-royal-50 text-royal-700">
          <Bot className="h-4 w-4" aria-hidden />
        </span>
        <div className="min-w-0">
          <h2 className="text-[13.5px] font-extrabold text-navy-950">
            {ar ? 'اسأل المدرس' : 'Ask the teacher'}
          </h2>
          <p className="text-[11px] text-ink-500">
            {ar ? 'شرح خطوة بخطوة لحد ما تفهم الدرس ده' : 'Step by step until this lesson clicks'}
          </p>
        </div>
      </div>

      {messages.length > 0 && (
        <ul className="mt-4 space-y-3">
          {messages.map((m, i) => (
            <li key={i} className={m.role === 'user' ? 'flex justify-end' : 'flex justify-start'}>
              <div
                className={
                  m.role === 'user'
                    ? 'max-w-[85%] rounded-2xl rounded-br-sm bg-royal-600 px-3.5 py-2.5 text-[12.5px] leading-6 text-white'
                    : 'max-w-[90%] rounded-2xl rounded-bl-sm bg-ink-50 px-3.5 py-2.5 text-[12.5px] leading-6 text-navy-900'
                }
              >
                <span className="mb-1 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide opacity-70">
                  {m.role === 'user' ? <User className="h-3 w-3" aria-hidden /> : <Sparkles className="h-3 w-3" aria-hidden />}
                  {m.role === 'user' ? (ar ? 'إنت' : 'You') : ar ? 'المدرس' : 'Teacher'}
                </span>
                <p className="whitespace-pre-wrap">{m.content}</p>
              </div>
            </li>
          ))}
          {busy && (
            <li className="flex justify-start">
              <div className="rounded-2xl bg-ink-50 px-3.5 py-2.5 text-[12px] text-ink-500">
                {ar ? 'بيفكر…' : 'Thinking…'}
              </div>
            </li>
          )}
        </ul>
      )}

      {messages.length === 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {(ar
            ? ['اشرحلي الدرس من الأول', 'مش فاهم الفكرة، بسّطها', 'اديني مثال']
            : ['Explain this lesson from the start', 'I do not get it, simplify', 'Give me an example']
          ).map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => ask(q)}
              className="rounded-full border border-ink-200 px-3 py-1.5 text-[11.5px] font-semibold text-ink-600 transition hover:border-royal-300 hover:text-royal-700"
            >
              {q}
            </button>
          ))}
        </div>
      )}

      {error && <p className="mt-3 text-[11.5px] font-semibold text-coral-600">{error}</p>}

      <form
        className="mt-4 flex items-center gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          void ask(draft);
        }}
      >
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={ar ? 'اكتب سؤالك…' : 'Ask anything about this lesson…'}
          className="min-w-0 flex-1 rounded-xl border border-ink-200 px-3 py-2 text-[12.5px] outline-none focus:border-royal-400"
          aria-label={ar ? 'سؤالك' : 'Your question'}
        />
        <button
          type="submit"
          disabled={busy || !draft.trim()}
          className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-navy-950 text-white disabled:opacity-40"
          aria-label={ar ? 'ابعت' : 'Send'}
        >
          <Send className="h-4 w-4 rtl:rotate-180" aria-hidden />
        </button>
      </form>
    </section>
  );
}
