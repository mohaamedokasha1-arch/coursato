'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ArrowRight, Clock, Search, SlidersHorizontal } from 'lucide-react';
import type { Course } from '@/lib/types';
import { useI18n } from '@/lib/locale-context';
import { cn, levelLabel } from '@/lib/utils';

const LEVELS = ['all', 'pre-a1', 'a1', 'a2', 'b1', 'b2', 'c1', 'c2'] as const;

/** Compact catalogue browser. Server passes plain course data, so it works for DB courses too. */
export function Catalogue({ items }: { items: Course[] }) {
  const { locale } = useI18n();
  const [q, setQ] = useState('');
  const [level, setLevel] = useState<(typeof LEVELS)[number]>('all');
  const [sort, setSort] = useState<'level' | 'hours' | 'title'>('level');

  const filtered = useMemo(() => {
    const order = ['pre-a1', 'a1', 'a2', 'b1', 'b2', 'c1', 'c2'];
    const term = q.trim().toLowerCase();
    return items
      .filter((c) => (level === 'all' ? true : c.level === level))
      .filter((c) =>
        !term
          ? true
          : [c.title, c.titleAr, c.tagline, c.taglineAr, c.description, ...c.objectives].join(' ').toLowerCase().includes(term),
      )
      .sort((a, b) => {
        if (sort === 'hours') return b.hours - a.hours;
        if (sort === 'title') return a.title.localeCompare(b.title);
        return order.indexOf(a.level) - order.indexOf(b.level);
      });
  }, [items, q, level, sort]);

  return (
    <div>
      <div className="flex flex-col gap-3 rounded-2xl border border-ink-200 bg-white p-3.5 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" aria-hidden />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={locale === 'ar' ? 'دوّر على دورة…' : 'Search courses…'} className="input !border-0 !bg-ink-50 !ps-9 focus:!ring-2 focus:!ring-royal-200" aria-label={locale === 'ar' ? 'بحث في الدورات' : 'Search courses'} />
        </div>
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-ink-400" aria-hidden />
          <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} className="input !w-auto !border-0 !bg-ink-50 !py-2 !text-[12px] font-semibold" aria-label={locale === 'ar' ? 'ترتيب' : 'Sort by'}>
            <option value="level">{locale === 'ar' ? 'المستوى' : 'Level'}</option>
            <option value="hours">{locale === 'ar' ? 'الساعات' : 'Hours'}</option>
            <option value="title">{locale === 'ar' ? 'الاسم' : 'Name'}</option>
          </select>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {LEVELS.map((l) => (
          <button
            key={l}
            type="button"
            onClick={() => setLevel(l)}
            aria-pressed={level === l}
            className={cn('rounded-full border px-3 py-1.5 text-[11px] font-bold transition', level === l ? 'border-navy-900 bg-navy-900 text-white' : 'border-ink-200 bg-white text-ink-500 hover:border-ink-300 hover:text-ink-700')}
          >
            {l === 'all' ? (locale === 'ar' ? 'الكل' : 'All levels') : levelLabel(l, locale)}
          </button>
        ))}
      </div>

      <p className="mt-4 text-[11.5px] font-semibold text-ink-400">{filtered.length} {locale === 'ar' ? 'دورة' : 'courses'}</p>

      {filtered.length === 0 ? (
        <div className="mt-4 rounded-2xl border border-dashed border-ink-200 bg-white p-10 text-center">
          <p className="text-[13px] font-semibold text-ink-500">{locale === 'ar' ? 'مفيش دورة بالمواصفات دي. جرّب كلمة تانية أو مستوى تاني.' : 'No courses match those filters. Try another word or level.'}</p>
          <button type="button" onClick={() => { setQ(''); setLevel('all'); }} className="btn-secondary mt-3 !py-2 !text-[12px]">{locale === 'ar' ? 'امسح الفلاتر' : 'Clear filters'}</button>
        </div>
      ) : (
        <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c) => {
            const lessons = c.modules.flatMap((m) => m.lessons);
            return (
              <Link key={c.id} href={`/courses/${c.slug}`} className="card-hover group flex flex-col overflow-hidden">
                <div className="flex items-start gap-3 p-5 pb-3">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-royal-50 to-sky-50 text-2xl" aria-hidden>{c.emoji}</span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-md bg-navy-900 px-1.5 py-0.5 text-[9.5px] font-extrabold uppercase tracking-wide text-white">{c.level}</span>
                      {c.featured && <span className="rounded-md bg-sun-100 px-1.5 py-0.5 text-[9.5px] font-extrabold uppercase tracking-wide text-sun-900">{locale === 'ar' ? 'مميزة' : 'Popular'}</span>}
                    </div>
                    <h2 className="mt-1 text-[15px] font-bold leading-snug text-navy-950 group-hover:text-royal-700">{locale === 'ar' ? c.titleAr : c.title}</h2>
                  </div>
                </div>
                <p className="flex-1 px-5 text-[12.5px] leading-6 text-ink-500">{locale === 'ar' ? c.taglineAr : c.tagline}</p>
                <div className="mt-3 flex items-center justify-between border-t border-ink-100 px-5 py-3 text-[10.5px] font-semibold text-ink-400">
                  <span className="inline-flex items-center gap-2">
                    <span>{c.modules.length} {locale === 'ar' ? 'وحدات' : 'modules'}</span>
                    <span>·</span>
                    <span>{lessons.length} {locale === 'ar' ? 'دروس' : 'lessons'}</span>
                  </span>
                  <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" aria-hidden /> {c.hours}h</span>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      <div className="mt-10 rounded-2xl bg-navy-950 p-6 text-white sm:flex sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-lg font-extrabold">{locale === 'ar' ? 'مش متأكد من مستواك؟' : 'Not sure where you fit?'}</h2>
          <p className="mt-1 text-[12.5px] text-white/60">{locale === 'ar' ? 'اختبار تحديد المستوى ٣٠ سؤال ونتيجته فورية.' : 'The placement test is 30 questions with an instant result.'}</p>
        </div>
        <Link href="/placement-test" className="btn-sun mt-4 sm:mt-0">{locale === 'ar' ? 'اختبر مستواك' : 'Take the test'} <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden /></Link>
      </div>
    </div>
  );
}
