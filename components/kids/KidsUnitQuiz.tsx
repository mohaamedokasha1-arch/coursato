'use client';

import { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, Star } from 'lucide-react';
import { useI18n } from '@/lib/locale-context';
import { cn, shuffle } from '@/lib/utils';

type Q = { id: string; prompt: string; options: string[]; answers: string[]; explanation: string; explanationAr?: string };

export function KidsUnitQuiz({ unitSlug, questions }: { unitSlug: string; questions: Q[] }) {
  const { locale } = useI18n();
  const [index, setIndex] = useState(0);
  const [chosen, setChosen] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [saved, setSaved] = useState('');

  // Critically important: kids unit data stores the correct answer at index 0,
  // so every quiz view shuffles options deterministically before rendering.
  const shuffled = useMemo(
    () => questions.map((q, i) => ({ ...q, options: shuffle(q.options, i * 11 + 5) })),
    [questions],
  );
  const q = shuffled[index];

  const answer = async (opt: string) => {
    if (chosen) return;
    setChosen(opt);
    const ok = q.answers.includes(opt);
    const nextScore = score + (ok ? 1 : 0);
    if (ok) setScore(nextScore);
    window.setTimeout(async () => {
      if (index + 1 >= shuffled.length) {
        setDone(true);
        try {
          const res = await fetch('/api/progress', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action: 'quiz', kind: 'kids-unit', refId: unitSlug, score: nextScore, total: shuffled.length }),
          });
          setSaved(res.ok ? (locale === 'ar' ? 'النتيجة اتحفظت ⭐' : 'Score saved ⭐') : locale === 'ar' ? 'سجّل الدخول عشان تتحفظ.' : 'Sign in to save your score.');
        } catch {
          setSaved('');
        }
      } else {
        setIndex((i) => i + 1);
        setChosen(null);
      }
    }, 1100);
  };

  if (done) {
    const pctScore = Math.round((score / shuffled.length) * 100);
    return (
      <div className="rounded-2xl bg-grape-50 p-5 text-center">
        <p className="text-4xl" aria-hidden>{pctScore === 100 ? '🏆' : pctScore >= 60 ? '🎉' : '💪'}</p>
        <p className="mt-1 font-kids text-2xl font-extrabold text-grape-700">{score}/{shuffled.length} ⭐</p>
        <p className="font-kids text-[12px] font-bold text-mint-700">{saved}</p>
        <button type="button" onClick={() => { setIndex(0); setScore(0); setChosen(null); setDone(false); }} className="btn-kids mt-3 !py-2 !text-[12px]"><RotateCcw className="h-3.5 w-3.5" aria-hidden /> {locale === 'ar' ? 'العب تاني' : 'Play again'}</button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="font-kids text-[11px] font-extrabold uppercase tracking-wider text-ink-400">{index + 1}/{shuffled.length}</p>
        <div className="flex items-center gap-0.5">
          {shuffled.map((_, i) => (
            <span key={i} className={cn('h-1.5 w-5 rounded-full', i < index ? 'bg-mint-400' : i === index ? 'bg-grape-400' : 'bg-ink-100')} />
          ))}
        </div>
      </div>
      <p className="mt-3 font-kids text-lg font-extrabold text-navy-950">{q.prompt}</p>
      <div className="mt-3 grid gap-2">
        {q.options.map((o) => {
          const isChosen = chosen === o;
          const isRight = q.answers.includes(o);
          return (
            <button
              key={o}
              type="button"
              onClick={() => answer(o)}
              className={cn(
                'rounded-xl border-2 px-3 py-2.5 text-start font-kids text-[13.5px] font-bold transition',
                !chosen && 'border-ink-200 bg-white text-navy-900 hover:border-grape-400 hover:bg-grape-50',
                chosen && isRight && 'border-mint-500 bg-mint-50 text-mint-900',
                chosen && isChosen && !isRight && 'border-coral-500 bg-coral-50 text-coral-900',
                chosen && !isChosen && !isRight && 'border-ink-200 bg-white text-ink-400',
              )}
            >
              {o}
              {chosen && isRight && <CheckCircle2 className="ms-1.5 inline h-4 w-4" aria-hidden />}
            </button>
          );
        })}
      </div>
      {chosen && (
        <p className="mt-2 rounded-xl bg-sun-50 px-3 py-2 font-kids text-[11.5px] font-semibold text-sun-900">
          <Star className="me-1 inline h-3 w-3" aria-hidden /> {locale === 'ar' ? q.explanationAr ?? q.explanation : q.explanation}
        </p>
      )}
    </div>
  );
}
