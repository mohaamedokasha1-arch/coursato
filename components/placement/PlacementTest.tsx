'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Headphones, RotateCcw, Save, Volume2, XCircle } from 'lucide-react';
import { placementQuestions } from '@/data/placement';
import { useI18n } from '@/lib/locale-context';
import { cn, levelLabel, pct } from '@/lib/utils';
import { courses } from '@/data/courses';
import { skillLabel } from '@/lib/placement';
import type { PlacementComputation } from '@/lib/placement';
import { speak as speakText } from '@/lib/audio';

function speak(text: string, rate = 0.85) {
  return speakText(text, { lang: 'en-GB', rate });
}

type Phase = 'intro' | 'test' | 'result';

export function PlacementTest() {
  const { locale, t } = useI18n();
  const [phase, setPhase] = useState<Phase>('intro');
  const [answers, setAnswers] = useState<(number | null)[]>(Array(placementQuestions.length).fill(null));
  const [i, setI] = useState(0);
  const [result, setResult] = useState<PlacementComputation | null>(null);
  const [saved, setSaved] = useState<'idle' | 'anon' | 'saved'>('idle');
  const [busy, setBusy] = useState(false);
  const [audioUnsupported, setAudioUnsupported] = useState(false);

  const q = placementQuestions[i];
  const answeredCount = answers.filter((a) => a !== null).length;
  const canSubmit = answeredCount === placementQuestions.length;

  const submit = async () => {
    setBusy(true);
    try {
      const res = await fetch('/api/placement', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers }),
      });
      const data = await res.json();
      if (data.ok) {
        setResult(data.result as PlacementComputation);
        setSaved(data.saved ? 'saved' : 'anon');
        setPhase('result');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } catch {
      /* the result can still be computed client-side only if the API fails — but we prefer the server */
    } finally {
      setBusy(false);
    }
  };

  const pick0 = (qi: number, oi: number) => setAnswers((prev) => prev.map((v, j) => (j === qi ? oi : v)));

  if (phase === 'intro') {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-ink-200 bg-white p-6 shadow-card sm:p-8">
        <h2 className="font-display text-xl font-extrabold text-navy-950">{locale === 'ar' ? 'قبل ما نبدأ' : 'Before you start'}</h2>
        <ul className="mt-4 space-y-2.5 text-[13px] leading-6 text-ink-600">
          {[
            locale === 'ar' ? '٣٠ سؤال: جرامر ومفردات وقراءة واستماع.' : '30 questions: grammar, vocabulary, reading and listening.',
            locale === 'ar' ? 'الأسئلة مرتبة من السهل للصعب — مش مشكلة لو مش عارف بعضهم.' : 'Questions get harder as you go — it is normal not to know them all.',
            locale === 'ar' ? 'مفيش وقت إجباري، بس خد حوالي ١٥ دقيقة.' : 'There is no timer, but allow about 15 minutes.',
            locale === 'ar' ? 'النتيجة تقدير لمستوى CEFR — مابتعتمدش على محادثة أو كتابة.' : 'The result is a CEFR estimate — it does not assess speaking or writing.',
          ].map((x) => (
            <li key={x} className="flex gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-mint-600" aria-hidden />
              {x}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-2">
          <button type="button" onClick={() => setPhase('test')} className="btn-primary">
            {locale === 'ar' ? 'ابدأ الاختبار' : 'Start the test'} <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
          </button>
          <Link href="/levels" className="btn-secondary">{locale === 'ar' ? 'شوف المستويات' : 'See level guides'}</Link>
        </div>
      </div>
    );
  }

  if (phase === 'result' && result) {
    const rec = result.recommendedCourse;
    // Course ids and course slugs differ (`course-c1-advanced` vs `c1-advanced`);
    // every link below must use the slug or it lands on the 404 page.
    const recSlug = result.recommendedCourseSlug || courses.find((c) => c.id === rec)?.slug || '';
    const recCourse = courses.find((c) => c.slug === recSlug);
    const skillRows = Object.entries(result.breakdown) as [keyof typeof result.breakdown, { correct: number; total: number; percent: number }][];
    const strengthLabels = skillRows.filter(([, v]) => v.total > 0 && v.percent >= 70).map(([k]) => skillLabel(k, locale));
    const gapLabels = skillRows.filter(([, v]) => v.total > 0 && v.percent < 70).map(([k]) => skillLabel(k, locale));
    const levels = ['pre-a1', 'a1', 'a2', 'b1', 'b2', 'c1', 'c2'];
    return (
      <div className="mx-auto max-w-3xl space-y-5">
        <div className="rounded-3xl border border-royal-200 bg-gradient-to-br from-royal-50 to-white p-6 text-center sm:p-8">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-royal-600">{locale === 'ar' ? 'تقدير مستواك' : 'Your estimated level'}</p>
          <p className="mt-2 font-display text-4xl font-extrabold text-navy-950">{levelLabel(result.level, locale)}</p>
          <p className="mt-1 text-[13px] text-ink-500">
            {result.score}/{result.maxScore} {locale === 'ar' ? 'نقطة' : 'points'} · {result.percent}%
          </p>
          <div className="mx-auto mt-5 flex max-w-xl items-center justify-between gap-1">
            {levels.map((l) => (
              <div key={l} className="flex-1">
                <div className={cn('h-2 rounded-full', l === result.level ? 'bg-royal-600' : levels.indexOf(l) < levels.indexOf(result.level) ? 'bg-mint-400' : 'bg-ink-200')} />
                <p className={cn('mt-1 text-[9px] font-bold uppercase', l === result.level ? 'text-royal-700' : 'text-ink-400')}>{l.toUpperCase()}</p>
              </div>
            ))}
          </div>
          {saved === 'saved' && <p className="mt-3 inline-flex items-center gap-1 text-[11.5px] font-bold text-mint-700"><CheckCircle2 className="h-3.5 w-3.5" aria-hidden /> {locale === 'ar' ? 'النتيجة اتحفظت في حسابك' : 'Result saved to your account'}</p>}
          {saved === 'anon' && <p className="mt-3 text-[11.5px] font-semibold text-sun-700">{locale === 'ar' ? 'سجّل الدخول عشان النتيجة والتوصية تتحفظوا.' : 'Sign in to save the result and your learning-path recommendation.'}</p>}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="card p-5">
            <h2 className="text-[12px] font-extrabold uppercase tracking-wider text-ink-400">{locale === 'ar' ? 'المهارات' : 'Skill breakdown'}</h2>
            <ul className="mt-3 space-y-2.5">
              {Object.entries(result.breakdown).map(([skill, v]) => (
                <li key={skill}>
                  <div className="flex items-center justify-between text-[11.5px] font-semibold">
                    <span className="text-navy-900">{skillLabel(skill as keyof typeof result.breakdown, locale)}</span>
                    <span className="text-ink-500">{v.correct}/{v.total} · {v.percent}%</span>
                  </div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-ink-100">
                    <div className={cn('h-full rounded-full', v.percent >= 70 ? 'bg-mint-500' : v.percent >= 45 ? 'bg-sun-400' : 'bg-coral-500')} style={{ width: `${v.percent}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="card p-5">
            <h2 className="text-[12px] font-extrabold uppercase tracking-wider text-ink-400">{locale === 'ar' ? 'القوة والضعف' : 'Strengths & gaps'}</h2>
            <p className="mt-2 text-[11px] font-bold uppercase tracking-wider text-mint-700">{locale === 'ar' ? 'نقاط قوة' : 'Strengths'}</p>
            <p className="text-[12.5px] text-ink-700">{strengthLabels.length ? strengthLabels.join('، ') : locale === 'ar' ? 'لسه محتاجين نشوف — كمّل تدريب.' : 'Not enough evidence yet — keep practising.'}</p>
            <p className="mt-3 text-[11px] font-bold uppercase tracking-wider text-coral-700">{locale === 'ar' ? 'محتاجة شغل' : 'Focus areas'}</p>
            <p className="text-[12.5px] text-ink-700">{gapLabels.length ? gapLabels.join('، ') : locale === 'ar' ? 'مفيش نقطة ضعف واضحة — راجع كل المهارات.' : 'No clear gap yet — keep reviewing every skill.'}</p>
            <div className="mt-4 rounded-xl bg-ink-50 p-3">
              <p className="text-[11px] font-bold uppercase tracking-wider text-ink-400">{locale === 'ar' ? 'الدورة المقترحة' : 'Recommended course'}</p>
              <p className="mt-0.5 text-[13px] font-bold text-navy-900">{recCourse ? (locale === 'ar' ? recCourse.titleAr : recCourse.title) : rec.replace(/-/g, ' ')}</p>
              <Link href={`/courses/${recSlug}`} className="mt-1 inline-flex items-center gap-1 text-[11.5px] font-bold text-royal-700 hover:underline">
                {locale === 'ar' ? 'افتح الدورة' : 'Open course'} <ArrowRight className="h-3 w-3 rtl:rotate-180" aria-hidden />
              </Link>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-sun-200 bg-sun-50 p-4 text-[11.5px] leading-5 text-sun-900">
          {locale === 'ar'
            ? 'ده تقدير مبني على أربع مهارات. المحادثة والكتابة محتاجين تقييم مدرّس بشري — خد النتيجة كنقطة بداية.'
            : 'This is an estimate from four skills. Speaking and writing need a human teacher’s assessment — treat the result as a starting point.'}
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          <button type="button" onClick={() => { setAnswers(Array(placementQuestions.length).fill(null)); setI(0); setPhase('test'); setResult(null); }} className="btn-secondary">
            <RotateCcw className="h-4 w-4" aria-hidden /> {locale === 'ar' ? 'أعد الاختبار' : 'Retake test'}
          </button>
          <Link href={`/courses/${recSlug}`} className="btn-primary">{locale === 'ar' ? 'ابدأ الدورة المقترحة' : 'Start recommended course'}</Link>
        </div>
        <p className="text-center text-[10.5px] text-ink-400">
          <Save className="me-1 inline h-3 w-3" aria-hidden />
          {locale === 'ar' ? 'النتايج بتتحفظ تلقائيًا لما تكون مسجل دخول.' : 'Results are stored automatically when you are signed in.'}
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="text-[12px] font-bold text-ink-500">
          {locale === 'ar' ? `سؤال ${i + 1} من ${placementQuestions.length}` : `Question ${i + 1} of ${placementQuestions.length}`}
        </p>
        <div className="flex items-center gap-2">
          <div className="h-1.5 w-28 overflow-hidden rounded-full bg-ink-100">
            <div className="h-full rounded-full bg-royal-500 transition-all" style={{ width: `${pct(answeredCount, placementQuestions.length)}%` }} />
          </div>
          <span className="text-[11px] font-bold text-ink-400">{answeredCount}/{placementQuestions.length}</span>
        </div>
      </div>

      <div className="rounded-3xl border border-ink-200 bg-white p-5 shadow-card sm:p-7">
        <div className="flex items-center justify-between gap-2">
          <span className="badge bg-ink-100 capitalize text-ink-500">{q.skill}</span>
          <span className="badge bg-royal-50 text-royal-700">{q.level.toUpperCase()}</span>
        </div>

        {q.passage && (
          <blockquote className="mt-4 rounded-xl border-s-4 border-royal-300 bg-royal-50/40 px-4 py-3 text-[13.5px] leading-7 text-ink-700">{q.passage}</blockquote>
        )}
        {q.audioText && (
          <div className="mt-4 rounded-xl border border-sky-200 bg-sky-50/60 p-3">
            <button type="button" onClick={() => { if (typeof window !== 'undefined' && !('speechSynthesis' in window)) setAudioUnsupported(true); else speak(q.audioText!); }} className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-3 py-2 text-[12px] font-bold text-white hover:bg-sky-700">
              <Volume2 className="h-3.5 w-3.5" aria-hidden /> {locale === 'ar' ? 'شغّل الصوت' : 'Play audio'}
            </button>
            {audioUnsupported ? (
              <p className="mt-2 text-[11.5px] leading-5 text-sky-900">
                {locale === 'ar' ? 'الصوت مش مدعوم هنا. النص للاستماع: ' : 'Audio is not supported here. Transcript: '}
                <span className="font-semibold">“{q.audioText}”</span>
              </p>
            ) : (
              <p className="mt-1 flex items-center gap-1 text-[10.5px] text-sky-800"><Headphones className="h-3 w-3" aria-hidden /> {locale === 'ar' ? 'النص بيظهر بعد الإجابة لو الصوت مش شغال.' : 'Transcript appears after you answer if audio is unavailable.'}</p>
            )}
          </div>
        )}

        <h2 className="mt-4 text-[16px] font-bold leading-7 text-navy-950">{q.prompt}</h2>
        {locale === 'ar' && q.promptAr && <p dir="rtl" className="mt-1 font-arabic text-[12.5px] text-ink-500">{q.promptAr}</p>}

        <div className="mt-4 grid gap-2">
          {q.options.map((o, oi) => (
            <button
              key={o}
              type="button"
              onClick={() => pick0(i, oi)}
              aria-pressed={answers[i] === oi}
              className={cn(
                'flex items-center justify-between gap-2 rounded-xl border-2 px-4 py-2.5 text-start text-[13px] font-semibold transition',
                answers[i] === oi ? 'border-royal-500 bg-royal-50 text-royal-800' : 'border-ink-200 bg-white text-navy-900 hover:border-royal-300 hover:bg-royal-50/30',
              )}
            >
              <span>{o}</span>
              {answers[i] === oi && <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden />}
            </button>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between gap-2">
          <button type="button" onClick={() => setI((x) => Math.max(0, x - 1))} disabled={i === 0} className="btn-secondary !py-2 !text-[12.5px]">
            <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden /> {t('common.previous')}
          </button>
          {i + 1 < placementQuestions.length ? (
            <button type="button" onClick={() => setI((x) => x + 1)} className="btn-primary !py-2 !text-[12.5px]">
              {t('common.next')} <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden />
            </button>
          ) : (
            <button type="button" onClick={submit} disabled={!canSubmit || busy} className="btn-primary !py-2 !text-[12.5px]">
              {busy ? (locale === 'ar' ? 'بنصحح…' : 'Scoring…') : locale === 'ar' ? 'شوف النتيجة' : 'See my result'}
            </button>
          )}
        </div>
        {i + 1 === placementQuestions.length && !canSubmit && (
          <p className="mt-3 flex items-center gap-1.5 text-[11.5px] font-semibold text-sun-700">
            <XCircle className="h-3.5 w-3.5" aria-hidden />
            {locale === 'ar' ? `جاوب ${placementQuestions.length - answeredCount} سؤال كمان عشان تشوف النتيجة.` : `Answer ${placementQuestions.length - answeredCount} more question(s) to see your result.`}
          </p>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5" aria-label="Question navigator">
        {placementQuestions.map((_, qi) => (
          <button
            key={qi}
            type="button"
            onClick={() => setI(qi)}
            className={cn('h-7 w-7 rounded-lg text-[10.5px] font-bold', qi === i ? 'bg-navy-900 text-white' : answers[qi] !== null ? 'bg-mint-100 text-mint-800' : 'bg-ink-100 text-ink-500 hover:bg-ink-200')}
            aria-label={`${locale === 'ar' ? 'سؤال' : 'Question'} ${qi + 1}${answers[qi] !== null ? ' (answered)' : ''}`}
          >
            {qi + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
