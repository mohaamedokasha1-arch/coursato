'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Clock, Loader2, Search as SearchIcon, Sparkles, X } from 'lucide-react';
import { useI18n } from '@/lib/locale-context';
import { labelFor, type SearchHit, type SearchKind, type SearchResponse } from '@/lib/search-kinds';

const FILTERS: { id: 'all' | SearchKind; en: string; ar: string }[] = [
  { id: 'all', en: 'Everything', ar: 'الكل' },
  { id: 'course', en: 'Courses', ar: 'الدورات' },
  { id: 'grammar', en: 'Grammar', ar: 'الجرامر' },
  { id: 'vocabulary', en: 'Words', ar: 'الكلمات' },
  { id: 'reading', en: 'Reading', ar: 'قراءة' },
  { id: 'listening', en: 'Listening', ar: 'استماع' },
  { id: 'conversation', en: 'Speaking', ar: 'محادثة' },
  { id: 'kids-unit', en: 'Kids', ar: 'أطفال' },
];

const SUGGESTIONS = [
  { q: 'present perfect', en: 'present perfect', ar: 'المضارع التام' },
  { q: 'interview', en: 'job interview', ar: 'مقابلة عمل' },
  { q: 'travel', en: 'travel English', ar: 'إنجليزي السفر' },
  { q: 'phrasal verbs', en: 'phrasal verbs', ar: 'أفعال مركبة' },
  { q: 'customer service', en: 'customer service', ar: 'خدمة العملاء' },
  { q: 'animals', en: 'kids · animals', ar: 'أطفال · حيوانات' },
];

const RECENT_KEY = 'courseno:recent-searches';

export function SearchClient({ initialQuery = '' }: { initialQuery?: string }) {
  const { locale } = useI18n();
  const router = useRouter();
  const [q, setQ] = useState(initialQuery);
  const [filter, setFilter] = useState<'all' | SearchKind>('all');
  const [recent, setRecent] = useState<string[]>([]);
  const [hits, setHits] = useState<SearchHit[]>([]);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    inputRef.current?.focus();
    try {
      const raw = localStorage.getItem(RECENT_KEY);
      if (raw) setRecent(JSON.parse(raw).slice(0, 5));
    } catch {
      /* ignore malformed storage */
    }
  }, []);

  // Debounced query against /api/search. The old version filtered a local array
  // on every keystroke; the corpus now lives on the server.
  useEffect(() => {
    const term = q.trim();
    abortRef.current?.abort();
    if (term.length < 2) {
      setHits([]);
      setLoading(false);
      setFailed(false);
      return;
    }
    const controller = new AbortController();
    abortRef.current = controller;
    setLoading(true);
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(term)}`, { signal: controller.signal });
        if (!res.ok) throw new Error(String(res.status));
        const data = (await res.json()) as SearchResponse;
        setHits(data.hits);
        setFailed(false);
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setHits([]);
          setFailed(true);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 180);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [q]);

  const counts = useMemo(() => {
    const c: Partial<Record<SearchKind, number>> = {};
    for (const h of hits) c[h.kind] = (c[h.kind] ?? 0) + 1;
    return c;
  }, [hits]);

  const visible = useMemo(() => (filter === 'all' ? hits : hits.filter((h) => h.kind === filter)), [hits, filter]);

  const commit = useCallback(
    (term: string) => {
      setQ(term);
      if (term.trim().length < 2) return;
      try {
        const next = [term.trim(), ...recent.filter((r) => r !== term.trim())].slice(0, 5);
        setRecent(next);
        localStorage.setItem(RECENT_KEY, JSON.stringify(next));
      } catch {
        /* storage may be unavailable */
      }
    },
    [recent],
  );

  const clearRecent = () => {
    setRecent([]);
    try {
      localStorage.removeItem(RECENT_KEY);
    } catch {
      /* noop */
    }
  };

  const term = q.trim();
  const showing = term.length >= 2;

  return (
    <div>
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          commit(q);
          if (term.length >= 2) router.replace(`/search?q=${encodeURIComponent(term)}`);
        }}
        className="relative"
      >
        <label htmlFor="site-search" className="sr-only">{locale === 'ar' ? 'ابحث' : 'Search'}</label>
        <SearchIcon className="pointer-events-none absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-400" aria-hidden />
        <input
          ref={inputRef}
          id="site-search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          type="search"
          autoComplete="off"
          placeholder={locale === 'ar' ? 'ابحث في الدروس والكلمات والألعاب…' : 'Search lessons, words, games…'}
          className="w-full rounded-2xl border border-ink-200 bg-white py-4 pe-12 ps-12 text-[15px] font-semibold text-navy-950 shadow-card outline-none placeholder:font-normal placeholder:text-ink-400 focus:border-royal-400 focus:ring-4 focus:ring-royal-100"
        />
        {q && (
          <button
            type="button"
            onClick={() => { setQ(''); inputRef.current?.focus(); }}
            className="absolute end-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-ink-400 hover:bg-ink-100 hover:text-navy-900"
            aria-label={locale === 'ar' ? 'امسح' : 'Clear'}
          >
            <X className="h-4 w-4" aria-hidden />
          </button>
        )}
      </form>

      {!showing ? (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="card p-4">
            <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-ink-400">{locale === 'ar' ? 'اقتراحات' : 'Try searching for'}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {SUGGESTIONS.map((s) => (
                <button key={s.q} type="button" onClick={() => commit(s.q)} className="rounded-full border border-ink-200 bg-white px-3 py-1.5 text-[11.5px] font-semibold text-ink-600 hover:border-royal-300 hover:text-royal-700">
                  {locale === 'ar' ? s.ar : s.en}
                </button>
              ))}
            </div>
          </div>
          <div className="card p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-ink-400">{locale === 'ar' ? 'بحثت عن' : 'Recent searches'}</p>
              {recent.length > 0 && (
                <button type="button" onClick={clearRecent} className="text-[10px] font-bold text-ink-400 hover:text-coral-700">{locale === 'ar' ? 'امسح' : 'Clear'}</button>
              )}
            </div>
            {recent.length === 0 ? (
              <p className="mt-2 flex items-center gap-1.5 text-[11.5px] text-ink-400"><Clock className="h-3.5 w-3.5" aria-hidden /> {locale === 'ar' ? 'مفيش بحث سابق على الجهاز ده.' : 'Nothing yet on this device.'}</p>
            ) : (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {recent.map((r) => (
                  <button key={r} type="button" onClick={() => commit(r)} className="rounded-full bg-ink-100 px-3 py-1.5 text-[11.5px] font-semibold text-ink-600 hover:bg-royal-50 hover:text-royal-700">
                    {r}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : (
        <>
          <div className="mt-4 flex flex-wrap items-center gap-1.5" role="group" aria-label={locale === 'ar' ? 'تصفية النتائج' : 'Filter results'}>
            {FILTERS.map((f) => {
              const n = f.id === 'all' ? hits.length : counts[f.id] ?? 0;
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  aria-pressed={active}
                  disabled={n === 0}
                  className={
                    active
                      ? 'rounded-full bg-navy-950 px-3 py-1.5 text-[11.5px] font-bold text-white'
                      : 'rounded-full border border-ink-200 bg-white px-3 py-1.5 text-[11.5px] font-semibold text-ink-500 hover:border-royal-300 hover:text-royal-700 disabled:opacity-40'
                  }
                >
                  {locale === 'ar' ? f.ar : f.en} {n > 0 && <span className="opacity-60">· {n}</span>}
                </button>
              );
            })}
          </div>

          <p className="mt-4 flex items-center gap-1.5 text-[11.5px] font-semibold text-ink-400" role="status" aria-live="polite">
            {loading && <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden />}
            {failed
              ? locale === 'ar' ? 'تعذر تحميل النتايج. جرّب تاني.' : 'Could not load results. Try again.'
              : loading && hits.length === 0
                ? locale === 'ar' ? 'بندور…' : 'Searching…'
                : hits.length === 0
                  ? locale === 'ar' ? `مفيش نتايج لـ «${q}».` : `No results for “${q}”.`
                  : locale === 'ar'
                    ? `${hits.length} نتيجة لـ «${q}» — بتعرض ${visible.length}.`
                    : `${hits.length} result${hits.length === 1 ? '' : 's'} for “${q}” — showing ${visible.length}.`}
          </p>

          {!loading && hits.length === 0 ? (
            <div className="card mt-3 p-8 text-center">
              <SearchIcon className="mx-auto h-8 w-8 text-ink-300" aria-hidden />
              <h2 className="mt-2 font-display text-lg font-extrabold text-navy-950">{locale === 'ar' ? 'جرّب كلمة أوسع' : 'Try a broader word'}</h2>
              <p className="mx-auto mt-1 max-w-sm text-[12px] leading-6 text-ink-500">
                {locale === 'ar'
                  ? 'بحثنا في العناوين والكلمات المفتاحية والملخصات بالعربي والإنجليزي. جرّب «جرامر» أو «مقابلة» أو «animals».'
                  : 'We search titles, keywords and summaries in both English and Arabic. Try “grammar”, “interview” or the Arabic for a topic.'}
              </p>
              <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                {['grammar', 'interview', 'travel'].map((s) => (
                  <button key={s} type="button" onClick={() => commit(s)} className="rounded-full border border-ink-200 px-3 py-1.5 text-[11.5px] font-semibold text-ink-600 hover:border-royal-300 hover:text-royal-700">{s}</button>
                ))}
              </div>
            </div>
          ) : (
            <ul className="mt-3 divide-y divide-ink-100 overflow-hidden rounded-2xl border border-ink-200 bg-white">
              {visible.map((h) => (
                <li key={h.id}>
                  <Link href={h.href} className="group flex items-start gap-3 px-4 py-3 hover:bg-royal-50/40">
                    <span className="mt-0.5 shrink-0 rounded-md bg-ink-100 px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wide text-ink-500">
                      {labelFor(h.kind, locale)}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-baseline gap-1.5">
                        <span className="text-[13px] font-bold text-navy-950 group-hover:text-royal-700">{locale === 'ar' && h.kind !== 'vocabulary' ? h.titleAr : h.title}</span>
                        {h.level && <span className="rounded bg-royal-50 px-1 py-px text-[9px] font-extrabold uppercase text-royal-700">{h.level.toUpperCase()}</span>}
                      </span>
                      <span className="mt-0.5 line-clamp-1 block text-[11.5px] text-ink-500">{locale === 'ar' ? h.noteAr : h.note}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}

          {!loading && hits.length > 0 && visible.length < hits.length && (
            <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-ink-400">
              <Sparkles className="h-3.5 w-3.5" aria-hidden />
              {locale === 'ar' ? 'صفّي بالتصنيف فوق عشان تشوف الباقي.' : 'Pick a category above to see the rest.'}
            </p>
          )}
        </>
      )}
    </div>
  );
}
