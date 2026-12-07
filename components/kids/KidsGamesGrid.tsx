'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Play } from 'lucide-react';
import { useI18n } from '@/lib/locale-context';
import { cn } from '@/lib/utils';

type G = { slug: string; title: string; titleAr: string; emoji: string; description: string; descriptionAr: string; ageGroup: string };

const AGES = ['all', '4-6', '7-9', '10-12'] as const;

export function KidsGamesGrid({ games }: { games: G[] }) {
  const { locale } = useI18n();
  const [age, setAge] = useState<(typeof AGES)[number]>('all');
  const list = games.filter((g) => (age === 'all' ? true : g.ageGroup === age));

  return (
    <>
      <div className="mt-6 flex flex-wrap justify-center gap-1.5">
        {AGES.map((a) => (
          <button
            key={a}
            type="button"
            onClick={() => setAge(a)}
            aria-pressed={age === a}
            className={cn('rounded-full border-2 px-3.5 py-1.5 font-kids text-[12px] font-extrabold', age === a ? 'border-grape-600 bg-grape-600 text-white' : 'border-grape-200 bg-white text-grape-700 hover:bg-grape-50')}
          >
            {a === 'all' ? (locale === 'ar' ? 'كل الأعمار' : 'All ages') : a}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((g) => (
          <Link
            key={g.slug}
            href={`/kids/games/${g.slug}`}
            className="group flex flex-col rounded-3xl border-4 border-white bg-white p-5 shadow-kids ring-1 ring-grape-100 transition hover:-translate-y-0.5 hover:ring-2 hover:ring-grape-300"
          >
            <div className="flex items-start justify-between">
              <span className="text-4xl transition group-hover:scale-110" aria-hidden>{g.emoji}</span>
              <span className="rounded-full bg-grape-50 px-2 py-0.5 font-kids text-[10px] font-extrabold text-grape-700">{g.ageGroup}</span>
            </div>
            <h2 className="mt-2 font-kids text-lg font-extrabold text-navy-950">{locale === 'ar' ? g.titleAr : g.title}</h2>
            <p className="flex-1 font-kids text-[12px] font-semibold leading-5 text-ink-500">{locale === 'ar' ? g.descriptionAr : g.description}</p>
            <span className="mt-3 inline-flex items-center gap-1.5 font-kids text-[12px] font-extrabold text-grape-700">
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden /> {locale === 'ar' ? 'العب' : 'Play now'}
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}
