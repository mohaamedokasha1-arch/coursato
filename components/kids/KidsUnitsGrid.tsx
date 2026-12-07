'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Lock, Star } from 'lucide-react';
import { useI18n } from '@/lib/locale-context';
import { cn } from '@/lib/utils';

type U = { slug: string; number: number; title: string; titleAr: string; emoji: string; ageGroup: string; color: string; words: number };

const COLORS: Record<string, string> = {
  royal: 'from-royal-500 to-royal-600',
  mint: 'from-mint-400 to-mint-600',
  sun: 'from-sun-300 to-sun-500',
  coral: 'from-coral-400 to-coral-600',
  grape: 'from-grape-400 to-grape-600',
  sky: 'from-sky-400 to-sky-600',
};

const AGES = ['all', '4-6', '7-9', '10-12'] as const;

export function KidsUnitsGrid({ units, done }: { units: U[]; done: string[] }) {
  const { locale } = useI18n();
  const [age, setAge] = useState<(typeof AGES)[number]>('all');
  const list = units.filter((u) => (age === 'all' ? true : u.ageGroup === age));
  const doneSet = new Set(done);

  return (
    <>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {AGES.map((a) => (
          <button
            key={a}
            type="button"
            onClick={() => setAge(a)}
            aria-pressed={age === a}
            className={cn('rounded-full border-2 px-3 py-1 font-kids text-[11px] font-extrabold', age === a ? 'border-grape-600 bg-grape-600 text-white' : 'border-white bg-white text-grape-700 shadow-sm hover:bg-grape-50')}
          >
            {a === 'all' ? (locale === 'ar' ? 'الكل' : 'All ages') : a}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((u) => {
          const isDone = doneSet.has(`kids-${u.slug}`);
          return (
            <Link
              key={u.slug}
              href={`/kids/unit/${u.slug}`}
              className="group flex items-center gap-3 rounded-2xl border-2 border-white bg-white p-3 shadow-kids ring-1 ring-grape-100 transition hover:-translate-y-0.5 hover:ring-2 hover:ring-grape-300"
            >
              <span className={cn('grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br text-2xl text-white shadow-sm', COLORS[u.color] ?? COLORS.royal)} aria-hidden>
                {u.emoji}
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-kids text-[10px] font-extrabold uppercase tracking-wider text-ink-400">
                  {locale === 'ar' ? `الوحدة ${u.number}` : `Unit ${u.number}`} · {u.ageGroup}
                </p>
                <p className="truncate font-kids text-[14px] font-extrabold text-navy-950 group-hover:text-grape-700">{locale === 'ar' ? u.titleAr : u.title}</p>
                <p className="font-kids text-[10.5px] font-semibold text-ink-400">{u.words} {locale === 'ar' ? 'كلمة' : 'words'} · 5 {locale === 'ar' ? 'أنشطة' : 'activities'}</p>
              </div>
              {isDone ? <Star className="h-5 w-5 shrink-0 fill-sun-400 text-sun-400" aria-label={locale === 'ar' ? 'خلصت' : 'Finished'} /> : <Lock className="h-4 w-4 shrink-0 text-ink-200 group-hover:text-grape-300" aria-hidden />}
            </Link>
          );
        })}
      </div>
    </>
  );
}
