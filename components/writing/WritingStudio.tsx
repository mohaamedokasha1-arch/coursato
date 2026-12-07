'use client';

import { useState } from 'react';
import { CheckCircle2, Info, Lightbulb, RotateCcw, Save, XCircle, AlertTriangle } from 'lucide-react';
import type { WritingTask } from '@/lib/types';
import { analyseWriting, type WritingAnalysis } from '@/lib/writing-feedback';
import { useI18n } from '@/lib/locale-context';
import { cn } from '@/lib/utils';

export function WritingStudio({ task }: { task: WritingTask }) {
  const { locale } = useI18n();
  const [text, setText] = useState('');
  const [analysis, setAnalysis] = useState<WritingAnalysis | null>(null);
  const [tab, setTab] = useState<'write' | 'example' | 'vocab'>('write');
  const [checked, setChecked] = useState<{ [k: string]: boolean }>({});
  const [savedMsg, setSavedMsg] = useState('');

  const run = async () => {
    const a = analyseWriting(text, task);
    setAnalysis(a);
    try {
      const res = await fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'activity',
          type: 'writing',
          label: `Wrote: ${task.title}`,
          labelAr: `كتبت: ${task.titleAr}`,
          xp: 25,
          minutes: 20,
          href: `/practice/writing/${task.slug}`,
        }),
      });
      if (res.ok) setSavedMsg(locale === 'ar' ? 'اتحفظ في حسابك ✓' : 'Saved to your progress ✓');
      else if (res.status === 401) setSavedMsg(locale === 'ar' ? 'سجّل الدخول عشان تتحفظ.' : 'Sign in to save this session.');
      else setSavedMsg(locale === 'ar' ? 'ماتحفظش.' : 'Could not save the session.');
    } catch {
      setSavedMsg(locale === 'ar' ? 'ماتحفظش (مشكلة اتصال).' : 'Not saved (connection issue).');
    }
  };

  const checks = task.checklist;
  const doneCount = checks.filter((c) => checked[c]).length;

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div>
        <div className="flex gap-1 rounded-xl bg-ink-100 p-1" role="tablist" aria-label="Writing workspace">
          {(
            [
              ['write', locale === 'ar' ? 'اكتب' : 'Write'],
              ['example', locale === 'ar' ? 'مثال' : 'Example'],
              ['vocab', locale === 'ar' ? 'كلمات مساعدة' : 'Word bank'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className={cn('flex-1 rounded-lg px-3 py-2 text-[12.5px] font-bold transition', tab === id ? 'bg-white text-navy-950 shadow-sm' : 'text-ink-500 hover:text-navy-900')}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === 'write' && (
          <div className="mt-3">
            <label htmlFor="writing" className="label">
              {locale === 'ar' ? 'مهمتك' : 'Your task'}
            </label>
            <p className="mb-2 rounded-xl bg-royal-50 px-3 py-2 text-[12.5px] leading-6 text-royal-900">{locale === 'ar' ? task.promptAr : task.prompt}</p>
            <textarea
              id="writing"
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={14}
              placeholder={locale === 'ar' ? 'ابدأ الكتابة هنا…' : 'Start writing here…'}
              className="w-full rounded-xl border border-ink-200 bg-white p-4 font-sans text-[14px] leading-7 text-navy-900 placeholder:text-ink-400 focus:border-royal-400 focus:outline-none focus:ring-4 focus:ring-royal-100"
              dir={locale === 'ar' ? 'rtl' : 'ltr'}
            />
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11.5px] font-semibold text-ink-500">
                {text.trim().split(/\s+/).filter(Boolean).length} {locale === 'ar' ? 'كلمة' : 'words'} · {task.minWords}–{task.maxWords} {locale === 'ar' ? 'المطلوب' : 'expected'}
              </p>
              <div className="flex gap-2">
                <button type="button" onClick={() => { setText(''); setAnalysis(null); }} className="btn-secondary !py-2 !text-[12px]">
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden /> {locale === 'ar' ? 'مسح' : 'Clear'}
                </button>
                <button type="button" onClick={run} className="btn-primary !py-2 !text-[12px]">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden /> {locale === 'ar' ? 'افحص كتابتي' : 'Check my writing'}
                </button>
              </div>
            </div>
            {savedMsg && <p role="status" className="mt-2 text-[11.5px] font-semibold text-mint-700">{savedMsg}</p>}
          </div>
        )}

        {tab === 'example' && (
          <article className="mt-3 rounded-2xl border border-mint-200 bg-mint-50/30 p-5">
            <h2 className="text-[11px] font-extrabold uppercase tracking-wider text-mint-800">{locale === 'ar' ? 'إجابة نموذجية' : 'Model answer'}</h2>
            <pre className="mt-2 whitespace-pre-wrap font-sans text-[13.5px] leading-7 text-ink-800">{task.example}</pre>
            {task.exampleAr && (
              <>
                <div className="my-3 h-px bg-mint-200" aria-hidden />
                <p dir="rtl" className="whitespace-pre-wrap font-arabic text-[13px] leading-7 text-ink-600">{task.exampleAr}</p>
              </>
            )}
            <p className="mt-3 flex items-start gap-1.5 rounded-xl bg-white/70 p-2.5 text-[11.5px] leading-5 text-ink-500">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
              {locale === 'ar' ? 'الإجابة النموذجية للتعلم — جرب تكتب نسخة من عندك بالكلمات بتاعتك.' : 'Use the model to learn — then write your own version in your own words.'}
            </p>
          </article>
        )}

        {tab === 'vocab' && (
          <div className="mt-3 rounded-2xl border border-ink-200 bg-white p-5">
            <h2 className="text-[11px] font-extrabold uppercase tracking-wider text-ink-400">{locale === 'ar' ? 'عبارات مفيدة' : 'Useful phrases'}</h2>
            <ul className="mt-2 flex flex-wrap gap-2">
              {task.vocabulary.map((v) => (
                <li key={v} className="rounded-full bg-royal-50 px-3 py-1 text-[12px] font-semibold text-royal-800">{v}</li>
              ))}
            </ul>
            {task.grammarFocus && (
              <p className="mt-4 rounded-xl bg-sun-50 px-3 py-2 text-[12px] text-sun-900">
                <Lightbulb className="me-1 inline h-3.5 w-3.5" aria-hidden />
                {locale === 'ar' ? 'محور الجرامر: ' : 'Grammar focus: '}
                {task.grammarFocus}
              </p>
            )}
          </div>
        )}

        {analysis && (
          <section className="mt-6" aria-live="polite">
            <div className="rounded-2xl border border-ink-200 bg-white p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-lg font-extrabold text-navy-950">{locale === 'ar' ? 'تقرير قواعدي' : 'Rule-based report'}</h2>
                <div className="flex items-center gap-3">
                  <span className="text-[11.5px] font-semibold text-ink-500">
                    {analysis.words} {locale === 'ar' ? 'كلمة' : 'words'} · {analysis.sentences} {locale === 'ar' ? 'جملة' : 'sentences'}
                  </span>
                  <span className={cn('rounded-full px-3 py-1 text-[12px] font-extrabold', analysis.score >= 70 ? 'bg-mint-100 text-mint-800' : analysis.score >= 45 ? 'bg-sun-100 text-sun-900' : 'bg-coral-100 text-coral-800')}>
                    {analysis.score}/100
                  </span>
                </div>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-ink-100">
                <div className={cn('h-full rounded-full', analysis.score >= 70 ? 'bg-mint-500' : analysis.score >= 45 ? 'bg-sun-400' : 'bg-coral-500')} style={{ width: `${analysis.score}%` }} />
              </div>
              <p className="mt-2 text-[11px] text-ink-400">
                {locale === 'ar'
                  ? 'الدرجة دي بتقيس الطول والتنظيم والكابيتال والترقيم والعبارات المطلوبة — مش جودة الأفكار. مفيش تصحيح بالذكاء الاصطناعي.'
                  : 'This score measures length, structure, capitalisation, punctuation and required phrases — not the quality of your ideas. There is no AI correction.'}
              </p>

              <ul className="mt-4 space-y-2">
                {analysis.items.map((it, i) => {
                  const Icon = it.level === 'good' ? CheckCircle2 : it.level === 'warn' ? AlertTriangle : it.level === 'bad' ? XCircle : Info;
                  const tone = it.level === 'good' ? 'border-mint-200 bg-mint-50/50 text-mint-800' : it.level === 'warn' ? 'border-sun-200 bg-sun-50/60 text-sun-900' : it.level === 'bad' ? 'border-coral-200 bg-coral-50/50 text-coral-800' : 'border-sky-200 bg-sky-50/50 text-sky-900';
                  return (
                    <li key={i} className={cn('flex gap-2.5 rounded-xl border p-3', tone)}>
                      <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                      <div>
                        <p className="text-[12.5px] font-bold">{locale === 'ar' ? it.titleAr : it.title}</p>
                        <p className="text-[11.5px] leading-5 opacity-80">{locale === 'ar' ? it.detailAr : it.detail}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-4 rounded-xl bg-navy-950 p-4 text-white">
                <h3 className="text-[12px] font-extrabold uppercase tracking-wider text-sky-300">{locale === 'ar' ? 'الخطوات الجاية' : 'Next steps'}</h3>
                <ul className="mt-1.5 list-disc space-y-1 ps-4 text-[12px] leading-6 text-white/75">
                  {(locale === 'ar' ? analysis.nextStepsAr : analysis.nextSteps).map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}
      </div>

      <aside className="space-y-4">
        <div className="card p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-[12px] font-extrabold uppercase tracking-wider text-ink-400">{locale === 'ar' ? 'قائمة التحقق' : 'Checklist'}</h2>
            <span className="badge bg-ink-100 text-ink-600">{doneCount}/{checks.length}</span>
          </div>
          <ul className="mt-3 space-y-2">
            {checks.map((c) => (
              <li key={c}>
                <label className="flex cursor-pointer items-start gap-2 text-[12.5px] leading-5 text-ink-700">
                  <input type="checkbox" checked={Boolean(checked[c])} onChange={(e) => setChecked((p) => ({ ...p, [c]: e.target.checked }))} className="mt-0.5 h-3.5 w-3.5 rounded border-ink-300 text-royal-600" />
                  <span className={checked[c] ? 'line-through decoration-ink-300' : ''}>{c}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-ink-200 bg-ink-50/60 p-4">
          <h2 className="text-[12px] font-extrabold uppercase tracking-wider text-ink-400">{locale === 'ar' ? 'معلومة صادقة' : 'Honest note'}</h2>
          <p className="mt-1.5 text-[11.5px] leading-5 text-ink-500">
            {locale === 'ar'
              ? 'كورسينو مش بيصحح مقالات بالذكاء الاصطناعي. الأداة دي بتتحقق من حاجات قابلة للقياس: الطول والتنظيم والعبارات. للتصحيح العميق محتاج مدرّس بشري.'
              : 'COURSENO does not grade essays with AI. This tool verifies measurable things — length, structure and required phrases. Deep language correction needs a human teacher.'}
          </p>
        </div>
      </aside>
    </div>
  );
}
