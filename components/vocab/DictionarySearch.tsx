'use client';

import { useMemo, useState } from 'react';
import { Search, Volume2 } from 'lucide-react';
import { useI18n } from '@/lib/locale-context';
import { cn } from '@/lib/utils';

type Word = {
  id: string;
  en: string;
  ar: string;
  ipa?: string;
  pos: string;
  level: string;
  category: string;
  example: string;
  exampleAr: string;
  emoji?: string;
  synonyms?: string[];
  antonyms?: string[];
};

function speak(text: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-GB';
    u.rate = 0.85;
    window.speechSynthesis.speak(u);
  } catch {
    /* ignore */
  }
}

export function DictionarySearch({ words }: { words: Word[] }) {
  const { locale } = useI18n();
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('all');
  const [level, setLevel] = useState('all');
  const [sort, setSort] = useState<'az' | 'level' | 'category'>('az');

  const categories = useMemo(() => Array.from(new Set(words.map((w) => w.category))).sort(), [words]);
  const levels = useMemo(() => Array.from(new Set(words.map((w) => w.level))), [words]);

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    let list = words.filter((w) => {
      const match =
        !needle ||
        w.en.toLowerCase().includes(needle) ||
        w.ar.includes(q.trim()) ||
        (w.synonyms ?? []).some((s) => s.toLowerCase().includes(needle));
      return match && (category === 'all' || w.category === category) && (level === 'all' || w.level === level);
    });
    if (sort === 'az') list = [...list].sort((a, b) => a.en.localeCompare(b.en));
    if (sort === 'level') list = [...list].sort((a, b) => a.level.localeCompare(b.level));
    if (sort === 'category') list = [...list].sort((a, b) => a.category.localeCompare(b.category));
    return list;
  }, [q, category, level, sort, words]);

  return (
    <div>
      <div className="flex flex-col gap-3 rounded-2xl border border-ink-200 bg-white p-3 shadow-card sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" aria-hidden />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            type="search"
            placeholder={locale === 'ar' ? 'اكتب كلمة بالإنجليزي أو بالعربي…' : 'Type an English or Arabic word…'}
            className="input !border-0 !bg-transparent ps-9 !ring-0 focus:!ring-0"
            aria-label={locale === 'ar' ? 'بحث القاموس' : 'Search the dictionary'}
            autoFocus
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <label className="sr-only" htmlFor="dict-cat">{locale === 'ar' ? 'الفئة' : 'Category'}</label>
          <select id="dict-cat" value={category} onChange={(e) => setCategory(e.target.value)} className="rounded-xl border border-ink-200 bg-ink-50 px-3 py-2 text-[12px] font-semibold text-ink-700">
            <option value="all">{locale === 'ar' ? 'كل الفئات' : 'All categories'}</option>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <label className="sr-only" htmlFor="dict-level">{locale === 'ar' ? 'المستوى' : 'Level'}</label>
          <select id="dict-level" value={level} onChange={(e) => setLevel(e.target.value)} className="rounded-xl border border-ink-200 bg-ink-50 px-3 py-2 text-[12px] font-semibold text-ink-700">
            <option value="all">{locale === 'ar' ? 'كل المستويات' : 'All levels'}</option>
            {levels.map((l) => (
              <option key={l} value={l}>{l.toUpperCase()}</option>
            ))}
          </select>
          <label className="sr-only" htmlFor="dict-sort">{locale === 'ar' ? 'ترتيب' : 'Sort'}</label>
          <select id="dict-sort" value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} className="rounded-xl border border-ink-200 bg-ink-50 px-3 py-2 text-[12px] font-semibold text-ink-700">
            <option value="az">A–Z</option>
            <option value="level">{locale === 'ar' ? 'المستوى' : 'Level'}</option>
            <option value="category">{locale === 'ar' ? 'الفئة' : 'Category'}</option>
          </select>
        </div>
      </div>

      <p className="mt-3 text-[12px] font-semibold text-ink-500" aria-live="polite">
        {results.length} {locale === 'ar' ? 'نتيجة' : results.length === 1 ? 'result' : 'results'}
      </p>

      {results.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-ink-300 bg-ink-50/60 p-10 text-center">
          <p className="text-2xl" aria-hidden>🔎</p>
          <p className="mt-2 font-bold text-navy-900">{locale === 'ar' ? 'مفيش كلمة بالاسم ده' : 'No word found'}</p>
          <p className="mt-1 text-[12.5px] text-ink-500">{locale === 'ar' ? 'جرّب كلمة تانية أو امسح الفلاتر.' : 'Try a different spelling or clear the filters.'}</p>
        </div>
      ) : (
        <ul className="mt-4 space-y-2.5">
          {results.slice(0, 300).map((w) => (
            <li key={w.id} className="card p-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-2">
                    {w.emoji && <span aria-hidden>{w.emoji}</span>}
                    <h2 className="font-display text-lg font-extrabold text-navy-950">{w.en}</h2>
                    {w.ipa && <span className="font-mono text-[11.5px] text-ink-400">{w.ipa}</span>}
                    <span className="badge bg-ink-100 text-[10px] text-ink-500">{w.pos}</span>
                    <span className="badge bg-royal-50 text-[10px] text-royal-700">{w.level.toUpperCase()}</span>
                  </div>
                  <p dir="rtl" className="mt-1 font-arabic text-[15px] font-bold text-ink-700">{w.ar}</p>
                </div>
                <button type="button" onClick={() => speak(w.en)} className="inline-flex items-center gap-1 rounded-full border border-ink-200 px-2.5 py-1 text-[11px] font-bold text-ink-600 hover:border-royal-300 hover:text-royal-700" aria-label={`${locale === 'ar' ? 'اسمع' : 'Listen'}: ${w.en}`}>
                  <Volume2 className="h-3.5 w-3.5" aria-hidden /> {locale === 'ar' ? 'اسمع' : 'Listen'}
                </button>
              </div>
              <p className={cn('mt-2 text-[12.5px] leading-6 text-ink-600')}>{w.example}</p>
              <p dir="rtl" className="font-arabic text-[12px] text-ink-500">{w.exampleAr}</p>
              {(w.synonyms?.length || w.antonyms?.length) ? (
                <div className="mt-2 flex flex-wrap gap-1.5 text-[10.5px] font-bold">
                  {w.synonyms?.map((s) => <span key={s} className="rounded-full bg-mint-50 px-2 py-0.5 text-mint-800">= {s}</span>)}
                  {w.antonyms?.map((s) => <span key={s} className="rounded-full bg-coral-50 px-2 py-0.5 text-coral-800">≠ {s}</span>)}
                </div>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
