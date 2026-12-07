'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check, X, Lightbulb, RotateCcw, ArrowRight, Trophy, Volume2 } from 'lucide-react';
import type { Question } from '@/lib/types';
import { isAnswerCorrect, shuffle } from '@/lib/utils';
import { useI18n } from '@/lib/locale-context';
import { cn } from '@/lib/utils';

type Props = {
  questions: Question[];
  title?: string;
  /** Called when all questions are answered (score = correct count). */
  onFinish?: (result: { score: number; total: number; answers: { qid: string; correct: boolean; given: string }[] }) => void;
  /** Persist attempt kind for server-side saving. */
  quizKind?: string;
  quizRefId?: string;
  /** Kids theme */
  tone?: 'adult' | 'kids';
  passMark?: number;
  xpPerQuestion?: number;
};

function speak(text: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-GB';
    u.rate = 0.86;
    const voices = window.speechSynthesis.getVoices();
    const en = voices.find((v) => /en-GB/i.test(v.lang)) || voices.find((v) => /^en/i.test(v.lang));
    if (en) u.voice = en;
    window.speechSynthesis.speak(u);
  } catch {
    /* SpeechSynthesis unsupported — transcript is always available. */
  }
}

export function ExerciseEngine({ questions, title, onFinish, quizKind, quizRefId, tone = 'adult', passMark = 70 }: Props) {
  const { t, locale } = useI18n();
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [typed, setTyped] = useState('');
  const [ordered, setOrdered] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);
  const [correct, setCorrect] = useState(false);
  const [answers, setAnswers] = useState<{ qid: string; correct: boolean; given: string }[]>([]);
  const [done, setDone] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const startRef = useRef(Date.now());

  const q = questions[index];
  const total = questions.length;

  const options = useMemo(() => {
    if (!q) return [];
    if (q.type === 'multiple-choice' || q.type === 'true-false') {
      return q.options ?? (q.type === 'true-false' ? ['True', 'False'] : []);
    }
    return [];
  }, [q]);

  useEffect(() => {
    setSelected(null);
    setTyped('');
    setOrdered([]);
    setChecked(false);
    setCorrect(false);
    setShowHint(false);
  }, [index]);

  if (!q) {
    return <p className="text-sm text-ink-500">No questions available.</p>;
  }

  const check = useCallback(() => {
    if (!q || checked) return;
    let given = '';
    let ok = false;
    if (q.type === 'multiple-choice' || q.type === 'true-false') {
      if (selected === null) return;
      given = selected;
      ok = isAnswerCorrect(selected, q.answers);
    } else if (q.type === 'sentence-order') {
      if (!ordered.length) return;
      given = ordered.join(' ');
      ok = isAnswerCorrect(given, q.answers);
    } else if (q.type === 'word-match') {
      if (selected === null) return;
      given = selected;
      ok = isAnswerCorrect(selected, q.answers);
    } else {
      if (!typed.trim()) return;
      given = typed;
      ok = isAnswerCorrect(typed, q.answers);
    }
    setCorrect(ok);
    setChecked(true);
    setAnswers((prev) => [...prev.filter((a) => a.qid !== q.id), { qid: q.id, correct: ok, given }]);
  }, [q, checked, selected, ordered, typed]);

  const next = useCallback(() => {
    if (index + 1 >= total) {
      setDone(true);
      const finalAnswers = answers;
      const score = finalAnswers.filter((a) => a.correct).length;
      onFinish?.({ score, total, answers: finalAnswers });
      if (quizKind && quizRefId) {
        fetch('/api/progress', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'quiz', kind: quizKind, refId: quizRefId, score, total }),
        }).catch(() => {
          /* offline / signed out — attempt is not persisted */
        });
      }
    } else {
      setIndex((i) => i + 1);
    }
  }, [index, total, answers, onFinish, quizKind, quizRefId]);

  const restart = () => {
    setIndex(0);
    setAnswers([]);
    setDone(false);
    setChecked(false);
    setDone(false);
    startRef.current = Date.now();
  };

  if (done) {
    const score = answers.filter((a) => a.correct).length;
    const percent = Math.round((score / total) * 100);
    const passed = percent >= passMark;
    return (
      <div className={cn('rounded-3xl border p-6 text-center sm:p-10', tone === 'kids' ? 'border-4 border-sun-200 bg-white' : 'border-ink-200 bg-white shadow-card')}>
        <div className={cn('mx-auto grid h-20 w-20 place-items-center rounded-full', passed ? 'bg-mint-100 text-mint-700' : 'bg-sun-100 text-sun-700')}>
          <Trophy className="h-9 w-9" aria-hidden />
        </div>
        <h3 className="mt-5 font-display text-2xl font-extrabold text-navy-950">{passed ? (tone === 'kids' ? t('kids.excellent') : t('common.correct')) : t('kids.tryAgain')}</h3>
        <p className="mt-2 text-sm text-ink-500">
          {score} / {total} · {percent}%
          {quizKind === undefined && <span className="ms-1">({locale === 'ar' ? 'لم يتم الحفظ — سجّل الدخول للحفظ' : 'not saved — sign in to save'})</span>}
        </p>
        <div className={cn('mx-auto mt-4 h-3 w-full max-w-sm overflow-hidden rounded-full', tone === 'kids' ? 'bg-ink-100' : 'bg-ink-100')}>
          <div className={cn('h-full rounded-full transition-all', passed ? 'bg-mint-500' : 'bg-sun-400')} style={{ width: `${percent}%` }} />
        </div>
        <div className="mt-6">
          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-ink-400">{locale === 'ar' ? 'مراجعة الإجابات' : 'Answer review'}</p>
          <ul className="mx-auto max-w-xl space-y-2 text-start">
            {questions.map((qq, i) => {
              const a = answers.find((x) => x.qid === qq.id);
              const ok = Boolean(a?.correct);
              return (
                <li key={qq.id} className={cn('rounded-xl border p-3 text-[12.5px]', ok ? 'border-mint-200 bg-mint-50/50' : 'border-coral-200 bg-coral-50/40')}>
                  <div className="flex items-start gap-2">
                    <span className={cn('mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-white', ok ? 'bg-mint-600' : 'bg-coral-500')}>
                      {ok ? <Check className="h-3 w-3" aria-hidden /> : <X className="h-3 w-3" aria-hidden />}
                    </span>
                    <div>
                      <p className="font-semibold text-navy-900">
                        {i + 1}. {qq.prompt}
                      </p>
                      {!ok && (
                        <p className="mt-1 text-ink-600">
                          <span className="font-bold">{locale === 'ar' ? 'الصح: ' : 'Correct: '}</span>
                          {qq.answers[0]}
                        </p>
                      )}
                      <p className="mt-0.5 text-ink-500">{locale === 'ar' && qq.explanationAr ? qq.explanationAr : qq.explanation}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button type="button" onClick={restart} className={tone === 'kids' ? 'btn-kids bg-royal-600 text-white shadow-kids' : 'btn-secondary'}>
            <RotateCcw className="h-4 w-4" aria-hidden /> {t('common.retry')}
          </button>
        </div>
      </div>
    );
  }

  const progress = Math.round((index / total) * 100);

  return (
    <div className={cn('rounded-3xl border bg-white', tone === 'kids' ? 'border-4 border-sun-200 shadow-kids' : 'border-ink-200 shadow-card')}>
      <div className="flex items-center justify-between gap-3 border-b border-ink-100 px-5 py-3">
        <p className="text-[11.5px] font-extrabold uppercase tracking-wider text-ink-400">
          {title ?? (locale === 'ar' ? 'تمارين' : 'Practice')} · {index + 1}/{total}
        </p>
        <p className="text-[11.5px] font-bold text-royal-600">
          {locale === 'ar' ? `${Math.round((answers.filter((a) => a.correct).length / total) * 100)}٪ صحيح` : `${Math.round((answers.filter((a) => a.correct).length / total) * 100)}% correct`}
        </p>
      </div>
      <div className="h-1.5 bg-ink-100">
        <div className="h-full rounded-e-full bg-royal-500 transition-all duration-300" style={{ width: `${progress}%` }} />
      </div>

      <div className="p-5 sm:p-7">
        <p className={cn('font-display font-extrabold text-navy-950', tone === 'kids' ? 'text-xl' : 'text-lg')}>{q.prompt}</p>
        {q.promptAr && locale === 'ar' && <p className="mt-1 text-[12.5px] text-ink-500">{q.promptAr}</p>}
        {q.hint && (
          <div className="mt-3">
            {showHint ? (
              <p className="rounded-xl bg-sun-50 px-3 py-2 text-[12px] font-medium text-sun-900">
                <Lightbulb className="me-1 inline h-3.5 w-3.5" aria-hidden /> {q.hint}
              </p>
            ) : (
              <button type="button" onClick={() => setShowHint(true)} className="inline-flex items-center gap-1 text-[12px] font-bold text-sun-700 hover:underline">
                <Lightbulb className="h-3.5 w-3.5" aria-hidden /> {locale === 'ar' ? 'تلميح' : 'Hint'}
              </button>
            )}
          </div>
        )}

        {(q.type === 'multiple-choice' || q.type === 'true-false' || q.type === 'word-match') && (
          <div className="mt-5 grid gap-2.5 sm:grid-cols-2" role="group" aria-label="Options">
            {(q.type === 'word-match' ? (q.options ?? []) : options).map((opt) => {
              const isPicked = selected === opt;
              const isRight = checked && isAnswerCorrect(opt, q.answers);
              const isWrong = checked && isPicked && !isRight;
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={checked}
                  onClick={() => setSelected(opt)}
                  aria-pressed={isPicked}
                  className={cn(
                    'flex items-center justify-between gap-2 rounded-xl border-2 px-4 py-3 text-start text-[13.5px] font-semibold transition',
                    !checked && isPicked && 'border-royal-500 bg-royal-50 text-royal-800',
                    !checked && !isPicked && 'border-ink-200 bg-white text-navy-900 hover:border-royal-300 hover:bg-royal-50/40',
                    isRight && 'border-mint-500 bg-mint-50 text-mint-800',
                    isWrong && 'border-coral-500 bg-coral-50 text-coral-800',
                    checked && !isRight && !isWrong && 'border-ink-200 bg-white text-ink-400',
                  )}
                >
                  <span>{opt}</span>
                  {isRight && <Check className="h-4 w-4 shrink-0" aria-hidden />}
                  {isWrong && <X className="h-4 w-4 shrink-0" aria-hidden />}
                </button>
              );
            })}
          </div>
        )}

        {q.type === 'sentence-order' && (
          <div className="mt-5">
            <div className="min-h-14 rounded-xl border-2 border-dashed border-ink-300 bg-ink-50/60 p-2" aria-live="polite">
              <div className="flex flex-wrap gap-1.5">
                {ordered.length === 0 && <span className="p-2 text-[12px] text-ink-400">{locale === 'ar' ? 'دوس على الكلمات بالترتيب' : 'Tap the words in order'}</span>}
                {ordered.map((w, i) => (
                  <button
                    key={`${w}-${i}`}
                    type="button"
                    disabled={checked}
                    onClick={() => setOrdered((prev) => prev.filter((_, j) => j !== i))}
                    className="rounded-lg bg-royal-600 px-2.5 py-1.5 text-[13px] font-bold text-white"
                  >
                    {w}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {(q.tokens ?? []).map((w, i) => {
                const used = ordered.filter((x) => x === w).length;
                const available = (q.tokens ?? []).filter((x) => x === w).length;
                return (
                  <button
                    key={`${w}-tok-${i}`}
                    type="button"
                    disabled={checked || used >= available}
                    onClick={() => setOrdered((prev) => [...prev, w])}
                    className={cn('rounded-lg border border-ink-200 bg-white px-2.5 py-1.5 text-[13px] font-semibold text-navy-900', used >= available ? 'opacity-30' : 'hover:border-royal-400 hover:bg-royal-50')}
                  >
                    {w}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {q.type !== 'multiple-choice' && q.type !== 'true-false' && q.type !== 'word-match' && q.type !== 'sentence-order' && (
          <div className="mt-5">
            <label htmlFor="ex-answer" className="sr-only">
              {locale === 'ar' ? 'إجابتك' : 'Your answer'}
            </label>
            <input
              id="ex-answer"
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') (checked ? next() : check());
              }}
              disabled={checked}
              placeholder={locale === 'ar' ? 'اكتب إجابتك…' : 'Type your answer…'}
              className={cn('input !text-[15px]', checked && (correct ? '!border-mint-400 !bg-mint-50' : '!border-coral-400 !bg-coral-50'))}
              autoComplete="off"
              spellCheck={false}
            />
            {q.type === 'translation' && (
              <button type="button" onClick={() => speak(q.prompt)} className="mt-2 inline-flex items-center gap-1 text-[12px] font-bold text-royal-600">
                <Volume2 className="h-3.5 w-3.5" aria-hidden /> {locale === 'ar' ? 'اسمع الجملة' : 'Listen'}
              </button>
            )}
          </div>
        )}

        {checked && (
          <div className={cn('mt-5 rounded-xl border p-4', correct ? 'border-mint-200 bg-mint-50/60' : 'border-coral-200 bg-coral-50/50')} role="status" aria-live="polite">
            <p className={cn('flex items-center gap-1.5 text-[13px] font-extrabold', correct ? 'text-mint-800' : 'text-coral-800')}>
              {correct ? <Check className="h-4 w-4" aria-hidden /> : <X className="h-4 w-4" aria-hidden />}
              {correct ? t('common.correct') : t('common.incorrect')}
            </p>
            {!correct && (
              <p className="mt-1 text-[12.5px] font-semibold text-navy-900">
                {locale === 'ar' ? 'الإجابة الصحيحة: ' : 'Correct answer: '}
                <span className="rounded bg-white px-1.5 py-0.5 font-mono text-[12px]">{q.answers[0]}</span>
              </p>
            )}
            <p className="mt-1.5 text-[12.5px] leading-6 text-ink-600">{locale === 'ar' && q.explanationAr ? q.explanationAr : q.explanation}</p>
          </div>
        )}

        <div className="mt-6 flex items-center justify-between gap-3">
          <button type="button" onClick={() => setIndex((i) => Math.min(total - 1, i + 1))} disabled={checked} className="text-[12px] font-semibold text-ink-400 hover:text-ink-600 disabled:opacity-0">
            {t('common.skip')}
          </button>
          {checked ? (
            <button type="button" onClick={next} className={cn(tone === 'kids' ? 'btn-kids bg-mint-600 text-white' : 'btn-primary')}>
              {index + 1 >= total ? t('common.finish') : t('common.next')} <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
            </button>
          ) : (
            <button type="button" onClick={check} className={cn(tone === 'kids' ? 'btn-kids bg-royal-600 text-white' : 'btn-primary')} disabled={q.type === 'multiple-choice' || q.type === 'true-false' || q.type === 'word-match' ? selected === null : q.type === 'sentence-order' ? ordered.length === 0 : !typed.trim()}>
              {t('common.check')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/** Small helper for content pages that need TT-S audio on words. */
export function SpeakButton({ text, label, className }: { text: string; label?: string; className?: string }) {
  const { locale } = useI18n();
  const [unsupported, setUnsupported] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        if (typeof window !== 'undefined' && !('speechSynthesis' in window)) {
          setUnsupported(true);
          return;
        }
        speak(text);
      }}
      className={cn('inline-flex items-center gap-1.5 rounded-full border border-ink-200 bg-white px-2.5 py-1 text-[11px] font-bold text-ink-600 transition hover:border-royal-300 hover:text-royal-700', className)}
      aria-label={`${locale === 'ar' ? 'اسمع' : 'Listen'}: ${text}`}
    >
      <Volume2 className="h-3.5 w-3.5" aria-hidden />
      {unsupported ? (locale === 'ar' ? 'الصوت غير مدعوم' : 'Audio unsupported') : label ?? (locale === 'ar' ? 'اسمع' : 'Listen')}
    </button>
  );
}
