'use client';

import { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useI18n } from '@/lib/locale-context';

/**
 * The homepage demo of the AI teacher. It asks the same endpoint the lessons
 * use, in general mode, so a visitor can feel the product before signing up.
 */
export function HomeTutor() {
  const { locale } = useI18n();
  const ar = locale === 'ar';
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  const suggestions = ar
    ? ['إيه الفرق بين since و for؟', 'اشرحلي الكسور ببساطة', 'إزاي أحفظ كلمات جديدة؟']
    : ['What is the difference between since and for?', 'Explain fractions simply', 'How do I memorise new words?'];

  const ask = async (text: string) => {
    const q = text.trim();
    if (!q || busy) return;
    setQuestion(q);
    setBusy(true);
    setFailed(false);
    setAnswer(null);
    try {
      const res = await fetch('/api/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'general',
          lesson: 'Free question',
          course: 'COURSENO',
          locale,
          messages: [{ role: 'user', content: q }],
        }),
      });
      const data = (await res.json()) as { reply?: string };
      if (!res.ok || !data.reply) throw new Error('failed');
      setAnswer(data.reply);
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="section" aria-label={ar ? 'اسأل المدرس' : 'Ask the teacher'}>
      <div className="container-x">
        <div className="grid gap-8 rounded-3xl border border-ink-200/60 bg-white p-6 shadow-card sm:p-9 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="eyebrow">{ar ? 'مدرس ذكي' : 'AI teacher'}</p>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-navy-950 sm:text-3xl">
              {ar ? 'اسأل أي حاجة. دلوقتي.' : 'Ask anything. Right now.'}
            </h2>
            <p className="mt-3 text-[13.5px] leading-7 text-ink-600">
              {ar
                ? 'مدرس بيشرح خطوة بخطوة، بيسألك ويصححلك. جرّبه هنا من غير ما تسجّل.'
                : 'A teacher that explains step by step, asks you back and corrects you. Try it here, no account needed.'}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => ask(s)}
                  className="rounded-full border border-ink-200 px-3 py-1.5 text-[11.5px] font-semibold text-ink-600 transition hover:border-royal-300 hover:text-royal-700"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-ink-50/70 p-4 sm:p-5">
            <form
              className="flex items-center gap-2 rounded-xl border border-ink-200 bg-white px-3 py-2"
              onSubmit={(e) => {
                e.preventDefault();
                void ask(question);
              }}
            >
              <input
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder={ar ? 'اكتب سؤالك…' : 'Type your question…'}
                className="min-w-0 flex-1 bg-transparent text-[13px] outline-none placeholder:text-ink-400"
                aria-label={ar ? 'سؤالك' : 'Your question'}
              />
              <button
                type="submit"
                disabled={busy || !question.trim()}
                className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-royal-600 text-white disabled:opacity-40"
                aria-label={ar ? 'ابعت' : 'Send'}
              >
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
              </button>
            </form>

            <div className="mt-3 min-h-[92px] rounded-xl bg-white p-3 text-[12.5px] leading-6 text-navy-900">
              {busy && <span className="text-ink-400">{ar ? 'المدرس بيفكر…' : 'The teacher is thinking…'}</span>}
              {!busy && answer && <p className="whitespace-pre-wrap">{answer}</p>}
              {!busy && !answer && !failed && (
                <span className="flex items-center gap-1.5 text-ink-400">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden />
                  {ar ? 'الرد هيظهر هنا' : 'The answer appears here'}
                </span>
              )}
              {failed && (
                <span className="text-coral-600">
                  {ar ? 'المدرس مش متاح دلوقتي، جرّب تاني.' : 'The teacher is unavailable, try again.'}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
