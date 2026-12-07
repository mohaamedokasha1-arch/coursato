'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, ChevronLeft, ChevronRight, Headphones, Lightbulb, PenLine, Volume2, X } from 'lucide-react';
import type { Lesson, Question, VocabWord } from '@/lib/types';
import { ExerciseEngine } from '@/components/exercise/ExerciseEngine';
import { ListeningPlayer } from '@/components/listening/ListeningPlayer';
import { WritingStudio } from '@/components/writing/WritingStudio';
import { SpeakingLab } from '@/components/speaking/SpeakingLab';
import { useI18n } from '@/lib/locale-context';
import { cn, levelLabel } from '@/lib/utils';
import type { WritingTask, ListeningTrack } from '@/lib/types';

export type LessonPlayerProps = {
  courseId: string;
  courseTitle: string;
  courseTitleAr: string;
  lesson: Lesson;
  moduleTitle: string;
  moduleTitleAr: string;
  prevId?: string;
  nextId?: string;
  index: number;
  count: number;
  alreadyDone: boolean;
  /** Deep-linked content from the lesson `ref` */
  grammar?: { slug: string; title: string; titleAr: string; level: string; explanation: string; explanationAr: string; rules: { en: string; ar: string }[]; examples: { en: string; ar: string }[]; mistakes: { wrong: string; right: string; note: string; noteAr: string }[]; exercises: { questions: Question[] } };
  reading?: { slug: string; title: string; titleAr: string; text: string; textAr: string; minutes: number; vocab: { en: string; ar: string; ipa?: string }[]; questions: Question[] };
  listening?: ListeningTrack;
  writing?: WritingTask;
  vocabulary?: VocabWord[];
  conversation?: { slug: string; title: string; titleAr: string };
  kidMode?: boolean;
};

type Step = 'learn' | 'practice' | 'done';

export function LessonPlayer(props: LessonPlayerProps) {
  const { locale, t } = useI18n();
  const { lesson, courseId, index, count, prevId, nextId } = props;
  const [step, setStep] = useState<Step>('learn');
  const [result, setResult] = useState<{ score: number; total: number } | null>(null);
  const [saving, setSaving] = useState(false);
  const [finished, setFinished] = useState(props.alreadyDone);
  const [saveError, setSaveError] = useState('');
  const [certificate, setCertificate] = useState<string | null>(null);
  const [showVocab, setShowVocab] = useState(false);

  const questions: Question[] = useMemo(() => {
    if (props.grammar) return props.grammar.exercises.questions;
    if (props.reading) return props.reading.questions;
    if (props.listening) return props.listening.questions;
    if (lesson.exercises?.length) return lesson.exercises;
    return [];
  }, [lesson, props.grammar, props.reading, props.listening]);

  const hasWriting = Boolean(props.writing);
  const hasSpeaking = lesson.kind === 'speaking';
  const practiceCount = hasWriting || hasSpeaking ? 1 : questions.length;

  const speak = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-GB';
      u.rate = 0.88;
      window.speechSynthesis.speak(u);
    } catch {
      /* ignore */
    }
  };

  const complete = async (score?: number, total?: number) => {
    setSaving(true);
    setSaveError('');
    try {
      const res = await fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'complete-lesson',
          courseId,
          lessonId: lesson.id,
          minutes: lesson.minutes,
          xp: lesson.xp,
          score,
          total,
          label: `Completed: ${lesson.title}`,
          labelAr: `أتممت: ${lesson.titleAr}`,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSaveError(data.error === 'UNAUTHENTICATED' ? (locale === 'ar' ? 'سجّل الدخول عشان يتحفظ تقدمك.' : 'Sign in to save your progress.') : data.error ?? 'Could not save progress.');
        return;
      }
      setFinished(true);
      setStep('done');
      if (data.certificate?.verifyId) setCertificate(data.certificate.verifyId);
    } catch {
      setSaveError(locale === 'ar' ? 'تعذر الحفظ. حاول تاني.' : 'Could not save. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const onQuizFinish = (r: { score: number; total: number }) => {
    setResult(r);
    void complete(r.score, r.total);
    setStep('done');
  };

  return (
    <div className="min-h-screen bg-ink-50/60">
      {/* Player bar */}
      <header className="sticky top-0 z-40 border-b border-ink-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-2.5">
          <Link href={props.kidMode ? '/kids' : `/courses/${courseId}`} className="inline-flex items-center gap-1 text-[11.5px] font-bold text-ink-500 hover:text-navy-900" aria-label={locale === 'ar' ? 'خروج من الدرس' : 'Exit lesson'}>
            <X className="h-4 w-4" aria-hidden /> <span className="hidden sm:inline">{locale === 'ar' ? 'خروج' : 'Exit'}</span>
          </Link>
          <div className="min-w-0 flex-1 text-center">
            <p className="truncate text-[12.5px] font-bold text-navy-950">{locale === 'ar' ? lesson.titleAr : lesson.title}</p>
            <p className="truncate text-[9.5px] text-ink-400">{locale === 'ar' ? `${props.courseTitleAr} · ${props.moduleTitleAr}` : `${props.courseTitle} · ${props.moduleTitle}`}</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden text-[10px] font-bold text-ink-400 sm:block">{index + 1}/{count}</span>
            <div className="h-1.5 w-20 overflow-hidden rounded-full bg-ink-100 sm:w-32">
              <div className="h-full rounded-full bg-mint-500 transition-all" style={{ width: `${Math.round(((index + (finished ? 1 : 0)) / count) * 100)}%` }} />
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6">
        {/* Step tabs */}
        <div className="mb-4 flex gap-1 rounded-xl bg-white p-1 shadow-sm ring-1 ring-ink-100">
          {(
            [
              ['learn', locale === 'ar' ? '١ · اتعلم' : '1 · Learn', BookOpen],
              ['practice', practiceCount ? (locale === 'ar' ? `٢ · تدرب (${practiceCount})` : `2 · Practise (${practiceCount})`) : (locale === 'ar' ? '٢ · تدرب' : '2 · Practise'), PenLine],
              ['done', locale === 'ar' ? '٣ · خلاص' : '3 · Finish', CheckCircle2],
            ] as const
          ).map(([id, label, Icon]) => (
            <button
              key={id}
              type="button"
              onClick={() => setStep(id as Step)}
              disabled={id === 'practice' && practiceCount === 0}
              aria-current={step === id ? 'step' : undefined}
              className={cn(
                'flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-[11.5px] font-bold transition disabled:opacity-40',
                step === id ? 'bg-navy-900 text-white' : finished && id !== 'done' ? 'text-mint-700 hover:bg-mint-50' : 'text-ink-500 hover:bg-ink-50',
              )}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden /> {label}
            </button>
          ))}
        </div>

        {step === 'learn' && (
          <section className="rounded-3xl border border-ink-200 bg-white p-5 shadow-card sm:p-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="badge bg-royal-50 text-royal-700">{props.grammar ? levelLabel(props.grammar.level, locale) : lesson.kind}</span>
              <span className="badge bg-ink-100 text-ink-500">{lesson.minutes} {t('common.minutes')}</span>
              <span className="badge bg-sun-50 text-sun-800">+{lesson.xp} XP</span>
              {finished && <span className="badge bg-mint-100 text-mint-800">{locale === 'ar' ? 'مكتمل' : 'Completed'}</span>}
            </div>
            <h1 className="mt-3 font-display text-2xl font-extrabold text-navy-950 sm:text-3xl">{locale === 'ar' ? lesson.titleAr : lesson.title}</h1>

            {/* ── Grammar lesson ── */}
            {props.grammar && (
              <div className="mt-5 space-y-5">
                <p className="text-[14px] leading-7 text-ink-700">{locale === 'ar' ? props.grammar.explanationAr : props.grammar.explanation}</p>
                <div>
                  <h2 className="text-[11px] font-extrabold uppercase tracking-wider text-ink-400">{locale === 'ar' ? 'القواعد' : 'Rules'}</h2>
                  <ol className="mt-2 space-y-2">
                    {props.grammar.rules.map((r, i) => (
                      <li key={i} className="flex gap-2.5 rounded-xl bg-ink-50/70 p-3 text-[13px] leading-6 text-ink-700">
                        <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-royal-600 text-[10px] font-extrabold text-white">{i + 1}</span>
                        {locale === 'ar' ? r.ar : r.en}
                      </li>
                    ))}
                  </ol>
                </div>
                <div>
                  <h2 className="text-[11px] font-extrabold uppercase tracking-wider text-ink-400">{locale === 'ar' ? 'أمثلة' : 'Examples'}</h2>
                  <ul className="mt-2 divide-y divide-ink-100 rounded-xl border border-ink-200">
                    {props.grammar.examples.map((ex, i) => (
                      <li key={i} className="flex items-center justify-between gap-2 px-3 py-2.5">
                        <div className="min-w-0">
                          <p className="text-[13px] font-semibold text-navy-900">{ex.en}</p>
                          <p className="font-arabic text-[11.5px] text-ink-500" dir="rtl">{ex.ar}</p>
                        </div>
                        <button type="button" onClick={() => speak(ex.en)} className="shrink-0 rounded-lg p-1.5 text-ink-400 hover:bg-royal-50 hover:text-royal-600" aria-label={`Listen: ${ex.en}`}>
                          <Volume2 className="h-3.5 w-3.5" aria-hidden />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
                {props.grammar.mistakes.length > 0 && (
                  <div>
                    <h2 className="text-[11px] font-extrabold uppercase tracking-wider text-ink-400">{locale === 'ar' ? 'أخطاء شائعة' : 'Common mistakes'}</h2>
                    <ul className="mt-2 space-y-2">
                      {props.grammar.mistakes.map((m, i) => (
                        <li key={i} className="rounded-xl border border-ink-200 p-2.5 text-[12px]">
                          <p><span className="font-bold text-coral-700">✗ {m.wrong}</span> <span className="font-bold text-mint-700">→ ✓ {m.right}</span></p>
                          <p className="mt-0.5 text-[11px] text-ink-500">{locale === 'ar' ? m.noteAr : m.note}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <Link href={`/practice/grammar/${props.grammar.slug}`} className="inline-flex text-[11.5px] font-bold text-royal-700 hover:underline">
                  {locale === 'ar' ? 'افتح صفحة الجرامر الكاملة' : 'Open the full grammar page'} <ArrowRight className="ms-1 h-3 w-3 rtl:rotate-180" aria-hidden />
                </Link>
              </div>
            )}

            {/* ── Reading lesson ── */}
            {props.reading && (
              <div className="mt-5 space-y-4">
                <article className="rounded-2xl bg-ink-50/60 p-4">
                  <p className="whitespace-pre-wrap text-[14px] leading-8 text-ink-800">{props.reading.text}</p>
                  <details className="mt-3">
                    <summary className="cursor-pointer text-[11.5px] font-bold text-royal-700">{locale === 'ar' ? 'الترجمة العربية' : 'Arabic translation'}</summary>
                    <p dir="rtl" className="mt-2 whitespace-pre-wrap border-t border-ink-200 pt-2 font-arabic text-[12.5px] leading-7 text-ink-600">{props.reading.textAr}</p>
                  </details>
                </article>
                <div>
                  <div className="flex items-center justify-between">
                    <h2 className="text-[11px] font-extrabold uppercase tracking-wider text-ink-400">{locale === 'ar' ? 'كلمات النص' : 'Text vocabulary'}</h2>
                    <button type="button" onClick={() => setShowVocab((s) => !s)} className="text-[10.5px] font-bold text-royal-700">{showVocab ? (locale === 'ar' ? 'إخفاء' : 'Hide') : locale === 'ar' ? 'إظهار' : 'Show'}</button>
                  </div>
                  {showVocab && (
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {props.reading.vocab.map((v) => (
                        <li key={v.en}>
                          <button type="button" onClick={() => speak(v.en)} className="rounded-full bg-royal-50 px-2.5 py-1 text-[11px] font-semibold text-royal-800" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
                            {v.en} <span className="font-arabic text-ink-500">· {v.ar}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            )}

            {/* ── Listening lesson ── */}
            {props.listening && (
              <div className="mt-5">
                <ListeningPlayer track={props.listening} />
              </div>
            )}

            {/* ── Conversation lesson ── */}
            {props.conversation && (
              <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/50 p-5">
                <p className="flex items-center gap-2 text-[13px] font-bold text-sky-900"><Headphones className="h-4 w-4" aria-hidden /> {locale === 'ar' ? props.conversation.titleAr : props.conversation.title}</p>
                <p className="mt-1 text-[12px] leading-5 text-sky-800">{locale === 'ar' ? 'المحادثة المتفرعة بتتفتح في صفحتها المخصصة عشان تشوف كل الفروع والتغذية الراجعة.' : 'The branching dialogue opens in its dedicated studio so you can see every branch and its coaching feedback.'}</p>
                <Link href={`/practice/conversation/${props.conversation.slug}`} className="btn-primary mt-3 !py-2 !text-[12px]">{locale === 'ar' ? 'ابدأ المحادثة' : 'Start the conversation'} <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden /></Link>
              </div>
            )}

            {/* ── Vocabulary lesson ── */}
            {props.vocabulary && props.vocabulary.length > 0 && (
              <div className="mt-5 grid gap-2 sm:grid-cols-2">
                {props.vocabulary.map((w) => (
                  <div key={w.id} className="rounded-xl border border-ink-200 p-3">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[13.5px] font-bold text-navy-950">{w.en}</p>
                      <button type="button" onClick={() => speak(w.en)} className="rounded p-1 text-ink-400 hover:bg-royal-50 hover:text-royal-600" aria-label={`Listen ${w.en}`}><Volume2 className="h-3.5 w-3.5" aria-hidden /></button>
                    </div>
                    <p className="text-[11px] text-ink-400">{w.ipa} · {w.pos}</p>
                    <p dir="rtl" className="font-arabic text-[12px] text-ink-600">{w.ar}</p>
                    <p className="mt-1 border-t border-ink-100 pt-1 text-[11px] italic text-ink-500">{w.example}</p>
                  </div>
                ))}
              </div>
            )}

            {/* ── Generic content blocks ── */}
            {!props.grammar && !props.reading && !props.listening && !props.conversation && (
              <div className="mt-5">
                {lesson.content?.objectives?.length ? (
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl bg-mint-50/60 p-3">
                      <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-mint-800">{locale === 'ar' ? 'أهداف' : 'Objectives'}</p>
                      <ul className="mt-1 list-disc ps-4 text-[12px] leading-6 text-ink-600">
                        {(locale === 'ar' ? lesson.content.objectivesAr : lesson.content.objectives).map((o) => <li key={o}>{o}</li>)}
                      </ul>
                    </div>
                    {lesson.content.prompt && (
                      <div className="rounded-xl bg-royal-50/60 p-3">
                        <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-royal-800">{locale === 'ar' ? 'المهمة' : 'Task'}</p>
                        <p className="mt-1 text-[12px] leading-6 text-ink-600">{locale === 'ar' ? lesson.content.prompt.ar : lesson.content.prompt.en}</p>
                      </div>
                    )}
                  </div>
                ) : null}
                {lesson.content?.blocks?.map((b, i) => (
                  <div key={i} className={cn('mt-3 rounded-xl p-3.5', b.type === 'tip' ? 'bg-sun-50/70' : b.type === 'example' ? 'bg-mint-50/50' : 'bg-ink-50/60')}>
                    <p className="text-[13px] leading-6 text-ink-700">{locale === 'ar' ? b.ar : b.en}</p>
                  </div>
                ))}
                {lesson.content?.checklist?.length ? (
                  <ul className="mt-3 space-y-1.5">
                    {lesson.content.checklist.map((c) => <li key={c} className="flex gap-1.5 text-[12px] text-ink-600"><CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-mint-600" aria-hidden /> {c}</li>)}
                  </ul>
                ) : null}
                {lesson.content?.wordlist?.length ? (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {lesson.content.wordlist.map((w) => (
                      <button key={w.id} type="button" onClick={() => speak(w.en)} className="rounded-full bg-royal-50 px-2.5 py-1 text-[11px] font-semibold text-royal-800">{w.en} <span className="font-arabic text-ink-500">· {w.ar}</span></button>
                    ))}
                  </div>
                ) : null}
              </div>
            )}

            <div className="mt-7 flex flex-wrap items-center justify-between gap-2 border-t border-ink-100 pt-4">
              <div className="flex gap-2">
                {prevId && (
                  <Link href={`/learn/${courseId}/${prevId}`} className="btn-secondary !py-2 !text-[12px]"><ChevronLeft className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden /> {locale === 'ar' ? 'السابق' : 'Previous'}</Link>
                )}
              </div>
              <button type="button" onClick={() => setStep('practice')} disabled={practiceCount === 0} className="btn-primary !py-2.5 !text-[13px]">
                {practiceCount === 0 ? (locale === 'ar' ? 'خلّص الدرس' : 'Mark as complete') : locale === 'ar' ? 'يلا نتدرب' : 'Practise now'} <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
              </button>
            </div>
            {practiceCount === 0 && (
              <button type="button" onClick={() => complete()} disabled={saving} className="mt-2 text-[11px] font-bold text-royal-700 hover:underline disabled:opacity-50">
                {saving ? '…' : finished ? (locale === 'ar' ? 'متكمل بالفعل' : 'Already completed') : locale === 'ar' ? 'أكمل الدرس واحفظ' : 'Complete and save this lesson'}
              </button>
            )}
          </section>
        )}

        {step === 'practice' && (
          <section>
            {props.writing ? (
              <div className="rounded-3xl border border-ink-200 bg-white p-5 shadow-card">
                <h2 className="mb-3 font-display text-lg font-extrabold text-navy-950">{locale === 'ar' ? 'ورشة كتابة' : 'Writing workshop'}</h2>
                <WritingStudio task={props.writing} />
                <button type="button" onClick={() => complete()} disabled={saving} className="btn-primary mt-4 !py-2.5 !text-[13px]">
                  {saving ? '…' : locale === 'ar' ? 'خلّص الدرس' : 'Complete lesson'} <CheckCircle2 className="h-4 w-4" aria-hidden />
                </button>
              </div>
            ) : hasSpeaking ? (
              <div className="rounded-3xl border border-ink-200 bg-white p-5 shadow-card">
                <h2 className="mb-3 font-display text-lg font-extrabold text-navy-950">{locale === 'ar' ? 'تدريب صوتي' : 'Speaking practice'}</h2>
                <SpeakingLab drills={lesson.content?.prompt ? [lesson.content.prompt.en] : ['Tell me about yourself in three sentences.']} />
                <button type="button" onClick={() => complete()} disabled={saving} className="btn-primary mt-4 !py-2.5 !text-[13px]">
                  {saving ? '…' : locale === 'ar' ? 'خلّص الدرس' : 'Complete lesson'} <CheckCircle2 className="h-4 w-4" aria-hidden />
                </button>
              </div>
            ) : questions.length > 0 ? (
              <div className="rounded-3xl border border-ink-200 bg-white p-4 shadow-card sm:p-6">
                <ExerciseEngine questions={questions} title={locale === 'ar' ? 'تمرين الدرس' : 'Lesson practice'} onFinish={onQuizFinish} passMark={60} />
              </div>
            ) : (
              <div className="rounded-3xl border border-ink-200 bg-white p-6 text-center">
                <p className="text-[13px] text-ink-500">{locale === 'ar' ? 'الدرس ده مفيهوش تمارين — كمّل المحتوى وسجّل إتمامه.' : 'This lesson has no exercises — read the content and mark it complete.'}</p>
                <button type="button" onClick={() => complete()} disabled={saving} className="btn-primary mt-3 !py-2 !text-[12px]">{locale === 'ar' ? 'خلّص الدرس' : 'Complete lesson'}</button>
              </div>
            )}
            {saveError && <p role="alert" className="mt-2 text-center text-[11.5px] font-semibold text-coral-700">{saveError}</p>}
          </section>
        )}

        {step === 'done' && (
          <section className="rounded-3xl border border-ink-200 bg-white p-6 text-center shadow-card sm:p-10">
            <div className={cn('mx-auto grid h-20 w-20 place-items-center rounded-full', finished ? 'bg-mint-100 text-mint-700' : 'bg-sun-100 text-sun-700')}>
              <CheckCircle2 className="h-10 w-10" aria-hidden />
            </div>
            <h2 className="mt-4 font-display text-2xl font-extrabold text-navy-950">
              {finished ? (locale === 'ar' ? 'اتسجل إتمام الدرس!' : 'Lesson completed!') : locale === 'ar' ? 'لسه ماسجلناش' : 'Not saved yet'}
            </h2>
            {result && <p className="mt-1 text-[13px] text-ink-500">{locale === 'ar' ? `نتيجتك ${result.score}/${result.total}` : `Your score: ${result.score}/${result.total}`}</p>}
            {finished && <p className="mt-1 text-[13px] font-bold text-mint-700">+{lesson.xp} XP · {lesson.minutes} {locale === 'ar' ? 'دقيقة اتحسبوا' : 'minutes logged'}</p>}
            {certificate && (
              <p className="mx-auto mt-3 max-w-sm rounded-xl bg-sun-50 px-3 py-2 text-[12px] font-bold text-sun-900">
                🎓 {locale === 'ar' ? 'مبروك! اتعملت شهادة للدورة دي.' : 'Congratulations — a certificate was issued for this course.'}{' '}
                <Link href="/certificates" className="underline">{locale === 'ar' ? 'شوفها' : 'View it'}</Link>
              </p>
            )}
            {saveError && <p role="alert" className="mt-2 text-[12px] font-semibold text-coral-700">{saveError}</p>}
            {!finished && (
              <button type="button" onClick={() => complete(result?.score, result?.total)} disabled={saving} className="btn-primary mt-4 !py-2 !text-[12px]">{locale === 'ar' ? 'حاول تسجيل الإتمام' : 'Retry saving'}</button>
            )}
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {nextId ? (
                <Link href={`/learn/${courseId}/${nextId}`} className="btn-primary !py-2.5 !text-[13px]">{locale === 'ar' ? 'الدرس الجاي' : 'Next lesson'} <ChevronRight className="h-4 w-4 rtl:rotate-180" aria-hidden /></Link>
              ) : (
                <Link href={`/courses/${courseId}`} className="btn-primary !py-2.5 !text-[13px]">{locale === 'ar' ? 'رجوع للدورة' : 'Back to course'}</Link>
              )}
              <Link href={props.kidMode ? '/kids' : '/dashboard'} className="btn-secondary !py-2.5 !text-[13px]">{locale === 'ar' ? 'لوحة التحكم' : 'Dashboard'}</Link>
            </div>
            {!nextId && <p className="mt-3 text-[11px] text-ink-400">{locale === 'ar' ? 'ده آخر درس في الدورة.' : 'This is the final lesson in the course.'}</p>}
          </section>
        )}

        {/* Footer nav */}
        <div className="mt-5 flex items-center justify-between">
          {prevId ? <Link href={`/learn/${courseId}/${prevId}`} className="inline-flex items-center gap-1 text-[11.5px] font-bold text-ink-500 hover:text-navy-900"><ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden /> {locale === 'ar' ? 'الدرس السابق' : 'Previous lesson'}</Link> : <span />}
          {nextId ? <Link href={`/learn/${courseId}/${nextId}`} className="inline-flex items-center gap-1 text-[11.5px] font-bold text-ink-500 hover:text-navy-900">{locale === 'ar' ? 'الدرس التالي' : 'Next lesson'} <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden /></Link> : <span />}
        </div>
        <p className="mt-6 flex items-center justify-center gap-1.5 text-[10px] text-ink-400"><Lightbulb className="h-3 w-3" aria-hidden /> {locale === 'ar' ? 'تقدمك بيتحفظ تلقائيًا لما تسجل دخول.' : 'Your progress saves automatically when you are signed in.'}</p>
      </main>
    </div>
  );
}
