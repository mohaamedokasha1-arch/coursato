'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Check, RotateCcw, Star, Volume2, Languages, Lightbulb, X } from 'lucide-react';
import type { ConversationScenario } from '@/lib/types';
import { useI18n } from '@/lib/locale-context';
import { cn } from '@/lib/utils';
import { speak as speakText } from '@/lib/audio';

function speak(text: string, rate = 0.92) {
  return speakText(text, { lang: 'en-GB', rate });
}

type LogEntry = { turnId: string; speaker: string; line: string; lineAr: string; quality?: 'great' | 'ok' | 'poor'; feedback?: string; feedbackAr?: string; chosen?: string; chosenAr?: string };

export function ConversationSim({ scenario }: { scenario: ConversationScenario }) {
  const { locale } = useI18n();
  const [turnId, setTurnId] = useState(scenario.turns[0].id);
  const [log, setLog] = useState<LogEntry[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const [showAr, setShowAr] = useState(locale === 'ar');
  const [showVocab, setShowVocab] = useState(false);
  const [audioOk, setAudioOk] = useState(true);
  const [score, setScore] = useState({ great: 0, ok: 0, poor: 0 });
  const logRef = useRef<HTMLDivElement>(null);

  const turn = useMemo(() => scenario.turns.find((t) => t.id === turnId), [scenario, turnId]);

  /** Choices of the turn the learner is answering, kept for `proceed()` so the
   *  handler never reads a stale `turn` closure. */
  const lastChoicesRef = useRef(turn?.choices);
  if (turn?.choices) lastChoicesRef.current = turn.choices;
  const lastChoices = lastChoicesRef.current;

  useEffect(() => {
    if (!turn) return;
    setLog((prev) => (prev.some((l) => l.turnId === turn.id) ? prev : [...prev, { turnId: turn.id, speaker: turn.speaker, line: turn.line, lineAr: turn.lineAr }]));
    if (!turn.choices?.length) {
      // listen-only turn — moves on automatically
      const timer = setTimeout(() => {
        if (turn.end) {
          finish();
        } else {
          const nextTurn = scenario.turns.find((t) => t.id !== turn.id && t.speaker === turn.speaker);
          if (nextTurn) setTurnId(nextTurn.id);
        }
      }, 1200);
      return () => clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [turnId]);

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [log]);

  const finish = () => {
    setFinished(true);
    const total = score.great + score.ok + score.poor;
    const pct = total ? Math.round(((score.great + score.ok * 0.6 + score.poor * 0.2) / total) * 100) : 0;
    fetch('/api/progress', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'activity', type: 'conversation', label: `Conversation: ${scenario.title} (${pct}%)`, labelAr: `محادثة: ${scenario.titleAr} (${pct}٪)`, xp: 22, minutes: 10, href: `/practice/conversation/${scenario.slug}` }),
    }).catch(() => undefined);
    fetch('/api/progress', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'quiz', kind: 'conversation', refId: scenario.slug, score: Math.round((pct / 100) * total), total: Math.max(total, 1) }),
    }).catch(() => undefined);
  };

  const choose = (i: number) => {
    if (!turn?.choices || selected !== null) return;
    const c = turn.choices[i];
    const turnId = turn.id;
    setSelected(i);
    setScore((s) => ({ ...s, [c.quality]: s[c.quality] + 1 }));
    setLog((prev) => [
      ...prev,
      {
        turnId: `${turnId}-choice`,
        speaker: locale === 'ar' ? 'إنت' : 'You',
        line: c.text,
        lineAr: c.textAr,
        quality: c.quality,
        feedback: c.feedback,
        feedbackAr: c.feedbackAr,
      },
    ]);
    speak(c.text);
  };

  const proceed = () => {
    // Read the picked choice from state, not from `turn`: the closure can be
    // one render behind and threw "Cannot read properties of undefined".
    if (selected === null || !lastChoices?.length) return;
    const c = lastChoices[selected];
    if (!c) return;
    setSelected(null);
    if (c.next === 'end' || !scenario.turns.some((t) => t.id === c.next)) {
      finish();
    } else {
      setTurnId(c.next);
    }
  };

  const restart = () => {
    setTurnId(scenario.turns[0].id);
    setLog([]);
    setSelected(null);
    setFinished(false);
    setScore({ great: 0, ok: 0, poor: 0 });
  };

  const total = score.great + score.ok + score.poor;
  const pct = total ? Math.round(((score.great + score.ok * 0.6 + score.poor * 0.2) / total) * 100) : 0;

  if (finished) {
    return (
      <div className="rounded-3xl border border-ink-200 bg-white p-6 text-center shadow-card sm:p-10">
        <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-mint-100 text-mint-700">
          <Star className="h-9 w-9" aria-hidden />
        </div>
        <h2 className="mt-4 font-display text-2xl font-extrabold text-navy-950">{locale === 'ar' ? 'خلصت المحادثة!' : 'Conversation complete!'}</h2>
        <p className="mt-1 text-[13px] text-ink-500">
          {locale === 'ar' ? `${score.great} إجابة ممتازة · ${score.ok} مقبولة · ${score.poor} تحتاج تحسين` : `${score.great} great · ${score.ok} acceptable · ${score.poor} to improve`}
        </p>
        <div className="mx-auto mt-4 max-w-sm">
          <div className="flex items-center justify-between text-[11px] font-bold text-ink-500"><span>{locale === 'ar' ? 'درجة المحادثة' : 'Conversation score'}</span><span>{pct}%</span></div>
          <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-ink-100"><div className="h-full rounded-full bg-mint-500" style={{ width: `${pct}%` }} /></div>
        </div>
        <div className="mx-auto mt-6 max-w-lg space-y-2 text-start">
          {log.filter((l) => l.quality).map((l, i) => (
            <div key={i} className={cn('rounded-xl border p-3 text-[12px]', l.quality === 'great' ? 'border-mint-200 bg-mint-50/50' : l.quality === 'ok' ? 'border-sun-200 bg-sun-50/50' : 'border-coral-200 bg-coral-50/40')}>
              <p className="font-semibold text-navy-900">“{l.line}”</p>
              {locale === 'ar' && <p dir="rtl" className="font-arabic text-[11.5px] text-ink-500">{l.lineAr}</p>}
              <p className="mt-0.5 text-ink-600">{locale === 'ar' ? l.feedbackAr : l.feedback}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button type="button" onClick={restart} className="btn-primary"><RotateCcw className="h-4 w-4" aria-hidden /> {locale === 'ar' ? 'أعد المحاولة' : 'Try again'}</button>
        </div>
        <p className="mt-4 text-[11px] text-ink-400">
          {locale === 'ar' ? 'التقييم مبني على جودة الردود في السيناريو، مش على تحليل صوت بالذكاء الاصطناعي.' : 'Score reflects the quality of the scripted choices — not AI speech analysis.'}
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
      <div className="rounded-3xl border border-ink-200 bg-white shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink-100 px-4 py-2.5">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-ink-400">
            {locale === 'ar' ? 'الموقف' : 'Scene'}: {locale === 'ar' ? scenario.settingAr : scenario.setting}
          </p>
          <div className="flex items-center gap-1.5">
            <button type="button" onClick={() => setShowAr((s) => !s)} className={cn('inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[10.5px] font-bold', showAr ? 'border-royal-300 bg-royal-50 text-royal-700' : 'border-ink-200 text-ink-500')} aria-pressed={showAr}>
              <Languages className="h-3 w-3" aria-hidden /> {locale === 'ar' ? 'ترجمة' : 'Arabic'}
            </button>
            <button type="button" onClick={() => setShowVocab((s) => !s)} className={cn('inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[10.5px] font-bold', showVocab ? 'border-mint-300 bg-mint-50 text-mint-800' : 'border-ink-200 text-ink-500')} aria-pressed={showVocab}>
              <Lightbulb className="h-3 w-3" aria-hidden /> {locale === 'ar' ? 'كلمات' : 'Vocab'}
            </button>
          </div>
        </div>

        {showVocab && (
          <div className="border-b border-ink-100 bg-mint-50/40 px-4 py-3">
            <ul className="grid gap-1.5 sm:grid-cols-2">
              {scenario.vocab.map((v) => (
                <li key={v.en} className="text-[11.5px]">
                  <span className="font-bold text-navy-900">{v.en}</span>
                  <span dir="rtl" className="ms-1 font-arabic text-ink-500">— {v.ar}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div ref={logRef} className="max-h-[420px] space-y-3 overflow-y-auto p-4" aria-live="polite">
          {log.map((l, i) => {
            const isLearner = l.speaker === (locale === 'ar' ? 'إنت' : 'You') || l.quality !== undefined;
            return (
              <div key={i} className={cn('flex', isLearner ? 'justify-end' : 'justify-start')}>
                <div className={cn('max-w-[85%] rounded-2xl px-3.5 py-2.5', isLearner ? 'bg-royal-600 text-white' : 'bg-ink-100 text-navy-900')}>
                  <p className={cn('text-[10px] font-extrabold uppercase tracking-wider', isLearner ? 'text-white/60' : 'text-ink-400')}>{l.speaker}</p>
                  <p className="text-[13px] font-medium leading-6">{l.line}</p>
                  {showAr && <p dir="rtl" className={cn('font-arabic text-[11.5px]', isLearner ? 'text-white/70' : 'text-ink-500')}>{l.lineAr}</p>}
                  {l.quality && (
                    <div className={cn('mt-1.5 flex items-start gap-1 rounded-lg px-2 py-1 text-[10.5px] font-semibold', l.quality === 'great' ? 'bg-mint-100 text-mint-800' : l.quality === 'ok' ? 'bg-sun-100 text-sun-900' : 'bg-coral-100 text-coral-800')}>
                      {l.quality === 'great' ? <Check className="mt-0.5 h-3 w-3 shrink-0" aria-hidden /> : l.quality === 'ok' ? <Lightbulb className="mt-0.5 h-3 w-3 shrink-0" aria-hidden /> : <X className="mt-0.5 h-3 w-3 shrink-0" aria-hidden />}
                      <span>{showAr ? l.feedbackAr : l.feedback}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="border-t border-ink-100 p-4">
          {turn?.choices && (
            <>
              <div className="mb-2 flex items-center justify-between">
                <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-ink-400">{locale === 'ar' ? 'اختار ردك' : 'Choose your reply'}</p>
                <button type="button" onClick={() => { const ok = speak(turn.line); setAudioOk(ok); }} className="inline-flex items-center gap-1 text-[10.5px] font-bold text-royal-600 hover:underline">
                  <Volume2 className="h-3 w-3" aria-hidden /> {locale === 'ar' ? 'اسمع' : 'Hear it'}
                </button>
              </div>
              <div className="grid gap-2">
                {turn.choices.map((c, i) => {
                  const isPicked = selected === i;
                  const showStyle = selected !== null;
                  return (
                    <button
                      key={c.text}
                      type="button"
                      disabled={selected !== null}
                      onClick={() => choose(i)}
                      className={cn(
                        'rounded-xl border-2 px-3.5 py-2.5 text-start text-[12.5px] font-semibold transition',
                        !showStyle && 'border-ink-200 bg-white text-navy-900 hover:border-royal-300 hover:bg-royal-50/40',
                        showStyle && isPicked && c.quality === 'great' && 'border-mint-500 bg-mint-50 text-mint-900',
                        showStyle && isPicked && c.quality === 'ok' && 'border-sun-400 bg-sun-50 text-sun-900',
                        showStyle && isPicked && c.quality === 'poor' && 'border-coral-500 bg-coral-50 text-coral-900',
                        showStyle && !isPicked && 'border-ink-200 bg-white text-ink-400',
                      )}
                    >
                      {c.text}
                      {showAr && <span dir="rtl" className="mt-0.5 block font-arabic text-[11px] font-medium opacity-70">{c.textAr}</span>}
                    </button>
                  );
                })}
              </div>
              {selected !== null && (
                <button type="button" onClick={proceed} className="btn-primary mt-3 w-full !py-2.5 !text-[13px]">
                  {locale === 'ar' ? 'كمّل' : 'Continue'} <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
                </button>
              )}
            </>
          )}
          {!turn?.choices && (
            <div className="flex items-center justify-between gap-2">
              <p className="text-[11.5px] font-semibold text-ink-500">{locale === 'ar' ? 'اسمع وكرر…' : 'Listen and repeat…'}</p>
              <button type="button" onClick={() => speak(turn?.line ?? '')} className="btn-secondary !py-2 !text-[12px]"><Volume2 className="h-3.5 w-3.5" aria-hidden /> {locale === 'ar' ? 'إعادة' : 'Replay'}</button>
            </div>
          )}
          {!audioOk && <p className="mt-2 text-[10.5px] font-semibold text-sun-700">{locale === 'ar' ? 'الصوت غير مدعوم على المتصفح ده — النصوص متاحة.' : 'Audio unsupported in this browser — text is always available.'}</p>}
        </div>
      </div>

      <aside className="space-y-4">
        <div className="card p-4">
          <h2 className="text-[11px] font-extrabold uppercase tracking-wider text-ink-400">{locale === 'ar' ? 'هدف المحادثة' : 'Goal'}</h2>
          <p className="mt-1.5 text-[12.5px] leading-6 text-ink-600">{locale === 'ar' ? scenario.goalAr : scenario.goal}</p>
          <div className="mt-3 flex items-center gap-2">
            <div className="flex-1">
              <p className="text-[10px] font-bold uppercase tracking-wider text-ink-400">{locale === 'ar' ? 'التقدم' : 'Progress'}</p>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-ink-100"><div className="h-full bg-royal-500" style={{ width: `${Math.min(100, Math.round((log.length / (scenario.turns.length * 1.6)) * 100))}%` }} /></div>
            </div>
            <span className="badge bg-ink-100 text-ink-500">{log.filter((l) => l.quality).length}/{scenario.turns.filter((t) => t.choices).length}</span>
          </div>
        </div>
        <div className="card p-4">
          <h2 className="text-[11px] font-extrabold uppercase tracking-wider text-ink-400">{locale === 'ar' ? 'نصايح' : 'Tips'}</h2>
          <ul className="mt-2 space-y-2">
            {scenario.tips.map((t) => (
              <li key={t.en} className="flex gap-1.5 text-[12px] leading-5 text-ink-600">
                <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sun-500" aria-hidden />
                <span>{locale === 'ar' ? t.ar : t.en}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl bg-navy-950 p-4 text-white">
          <h2 className="text-[11px] font-extrabold uppercase tracking-wider text-sky-300">{locale === 'ar' ? 'الأدوار' : 'Roles'}</h2>
          <ul className="mt-1.5 space-y-1 text-[12px] text-white/70">
            {scenario.roles.map((r) => (
              <li key={r.role}>• {locale === 'ar' ? r.roleAr : r.role}</li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}
