'use client';

import { useMemo, useState } from 'react';
import type { Locale } from '@/lib/types';
import type { IrregularVerb, PhrasalVerb } from '@/data/reference';

const GROUPS = [
  { id: 'all', en: 'All', ar: 'الكل' },
  { id: 'everyday', en: 'Everyday', ar: 'يومي' },
  { id: 'work', en: 'Work', ar: 'شغل' },
  { id: 'travel', en: 'Travel', ar: 'سفر' },
  { id: 'social', en: 'Social', ar: 'اجتماعي' },
] as const;

export function PhrasalTable({ verbs, locale }: { verbs: PhrasalVerb[]; locale: Locale }) {
  const [group, setGroup] = useState<(typeof GROUPS)[number]['id']>('all');
  const [q, setQ] = useState('');

  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return verbs.filter(
      (v) =>
        (group === 'all' || v.group === group) &&
        (!needle || v.verb.toLowerCase().includes(needle) || v.ar.includes(needle) || v.meaning.toLowerCase().includes(needle)),
    );
  }, [verbs, group, q]);

  return (
    <div className="mt-4">
      <div className="flex flex-wrap items-center gap-1.5">
        {GROUPS.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => setGroup(g.id)}
            aria-pressed={group === g.id}
            className={group === g.id ? 'rounded-full bg-navy-950 px-3 py-1.5 text-[11px] font-bold text-white' : 'rounded-full border border-ink-200 bg-white px-3 py-1.5 text-[11px] font-semibold text-ink-500 hover:border-royal-300 hover:text-royal-700'}
          >
            {locale === 'ar' ? g.ar : g.en}
          </button>
        ))}
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={locale === 'ar' ? 'فلتر الأفعال…' : 'Filter verbs…'}
          aria-label={locale === 'ar' ? 'فلتر الأفعال' : 'Filter verbs'}
          className="ms-auto w-full rounded-lg border border-ink-200 px-2.5 py-1.5 text-[11.5px] outline-none focus:border-royal-400 focus:ring-2 focus:ring-royal-100 sm:w-44"
        />
      </div>

      <div className="mt-3 overflow-hidden rounded-2xl border border-ink-200 bg-white">
        <table className="w-full text-start">
          <caption className="sr-only">{locale === 'ar' ? 'جدول الأفعال المركبة' : 'Phrasal verbs reference table'}</caption>
          <thead>
            <tr className="border-b border-ink-200 bg-ink-50 text-[9.5px] font-extrabold uppercase tracking-wider text-ink-500">
              <th scope="col" className="px-3 py-2 text-start">{locale === 'ar' ? 'الفعل' : 'Verb'}</th>
              <th scope="col" className="px-3 py-2 text-start">{locale === 'ar' ? 'المعنى' : 'Meaning'}</th>
              <th scope="col" className="hidden px-3 py-2 text-start sm:table-cell">{locale === 'ar' ? 'مثال' : 'Example'}</th>
              <th scope="col" className="px-3 py-2 text-start">{locale === 'ar' ? 'ملاحظة' : 'Note'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {rows.map((v) => (
              <tr key={v.verb} className="align-top hover:bg-royal-50/30">
                <th scope="row" className="whitespace-nowrap px-3 py-2 text-start text-[12px] font-extrabold text-navy-950">{v.verb}</th>
                <td className="px-3 py-2 text-[11.5px] leading-5 text-ink-600">
                  <span className="font-bold text-royal-700">{v.ar}</span>
                  <span className="block text-[10.5px] text-ink-400">{v.meaning}</span>
                </td>
                <td className="hidden px-3 py-2 text-[11px] leading-5 text-ink-600 sm:table-cell">
                  {v.example}
                  <span className="block text-[10.5px] text-ink-400" dir="rtl">{v.exampleAr}</span>
                </td>
                <td className="px-3 py-2 text-[10px] font-semibold">
                  {v.separable ? (
                    <span className="rounded bg-sun-100 px-1.5 py-0.5 text-sun-900" title="Can be split: turn it on">{locale === 'ar' ? 'منفصل' : 'separable'}</span>
                  ) : (
                    <span className="text-ink-300">—</span>
                  )}
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr><td colSpan={4} className="px-3 py-6 text-center text-[11.5px] text-ink-400">{locale === 'ar' ? 'مفيش نتايج.' : 'No matches.'}</td></tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="mt-1.5 text-[10px] text-ink-400">{rows.length} / {verbs.length}</p>
    </div>
  );
}

const PATTERNS = [
  { id: 'all', en: 'All shapes', ar: 'كل الأشكال' },
  { id: 'same', en: 'Same form', ar: 'نفس الشكل' },
  { id: 'vowel', en: 'Vowel change', ar: 'تغيير حرف علة' },
  { id: 'en', en: '-en participle', ar: 'تصريف بـ -en' },
  { id: 'other', en: 'Irregular', ar: 'غير منتظم' },
] as const;

export function IrregularTable({ verbs, locale }: { verbs: IrregularVerb[]; locale: Locale }) {
  const [pattern, setPattern] = useState<(typeof PATTERNS)[number]['id']>('all');
  const [q, setQ] = useState('');
  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return verbs.filter((v) => (pattern === 'all' || v.pattern === pattern) && (!needle || v.base.includes(needle) || v.ar.includes(needle)));
  }, [verbs, pattern, q]);

  return (
    <div className="mt-4">
      <div className="flex flex-wrap items-center gap-1.5">
        {PATTERNS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPattern(p.id)}
            aria-pressed={pattern === p.id}
            className={pattern === p.id ? 'rounded-full bg-navy-950 px-3 py-1.5 text-[11px] font-bold text-white' : 'rounded-full border border-ink-200 bg-white px-3 py-1.5 text-[11px] font-semibold text-ink-500 hover:border-royal-300 hover:text-royal-700'}
          >
            {locale === 'ar' ? p.ar : p.en}
          </button>
        ))}
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={locale === 'ar' ? 'فلتر…' : 'Filter…'}
          aria-label={locale === 'ar' ? 'فلتر الأفعال' : 'Filter verbs'}
          className="ms-auto w-full rounded-lg border border-ink-200 px-2.5 py-1.5 text-[11.5px] outline-none focus:border-royal-400 focus:ring-2 focus:ring-royal-100 sm:w-44"
        />
      </div>

      <div className="mt-3 overflow-hidden rounded-2xl border border-ink-200 bg-white">
        <table className="w-full">
          <caption className="sr-only">{locale === 'ar' ? 'جدول الأفعال الشاذة' : 'Irregular verbs reference table'}</caption>
          <thead>
            <tr className="border-b border-ink-200 bg-ink-50 text-[9.5px] font-extrabold uppercase tracking-wider text-ink-500">
              <th scope="col" className="px-3 py-2 text-start">Base</th>
              <th scope="col" className="px-3 py-2 text-start">Past</th>
              <th scope="col" className="px-3 py-2 text-start">Participle</th>
              <th scope="col" className="px-3 py-2 text-start">{locale === 'ar' ? 'المعنى' : 'Arabic'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {rows.map((v) => (
              <tr key={v.base} className="hover:bg-royal-50/30">
                <th scope="row" className="px-3 py-1.5 text-start text-[12px] font-extrabold text-navy-950">{v.base}</th>
                <td className="px-3 py-1.5 text-[11.5px] font-semibold text-royal-700">{v.past}</td>
                <td className="px-3 py-1.5 text-[11.5px] font-semibold text-grape-700">{v.participle}</td>
                <td className="px-3 py-1.5 text-[11.5px] text-ink-500">{v.ar}</td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr><td colSpan={4} className="px-3 py-6 text-center text-[11.5px] text-ink-400">{locale === 'ar' ? 'مفيش نتايج.' : 'No matches.'}</td></tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="mt-1.5 text-[10px] text-ink-400">{rows.length} / {verbs.length}</p>
    </div>
  );
}
