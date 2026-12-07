'use client';

import { useMemo, useState } from 'react';
import { Search, Volume2, Check, Loader2 } from 'lucide-react';
import { useI18n } from '@/lib/locale-context';
import { cn } from '@/lib/utils';

type Row = { wordId: string; en: string; ar: string; ipa?: string; pos: string; status: 'known' | 'learning'; nextDue: string; reviews: number };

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

export function VocabReviewPanel({ rows }: { rows: Row[] }) {
  const { locale } = useI18n();
  const [filter, setFilter] = useState<'all' | 'known' | 'learning'>('all');
  const [q, setQ] = useState('');
  const [state, setState] = useState(rows);
  const [busy, setBusy] = useState<string | null>(null);
  const today = new Date().toISOString().slice(0, 10);

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return state
      .filter((r) => (filter === 'all' ? true : r.status === filter))
      .filter((r) => (!term ? true : r.en.toLowerCase().includes(term) || r.ar.includes(term)));
  }, [state, filter, q]);

  const toggle = async (row: Row) => {
    const nextStatus = row.status === 'known' ? 'learning' : 'known';
    setBusy(row.wordId);
    try {
      const res = await fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'word', wordId: row.wordId, status: nextStatus }),
      });
      if (res.ok) {
        setState((prev) => prev.map((r) => (r.wordId === row.wordId ? { ...r, status: nextStatus, reviews: r.reviews + 1 } : r)));
      }
    } catch {
      /* keep UI as-is on failure */
    } finally {
      setBusy(null);
    }
  };

  return (
    <section aria-labelledby="vocab-table">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="vocab-table" className="text-[13px] font-extrabold text-navy-950">{locale === 'ar' ? 'كل الكلمات' : 'All words'}</h2>
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute start-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-400" aria-hidden />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={locale === 'ar' ? 'دوّر كلمة…' : 'Search words…'} className="input !w-40 !py-1.5 !ps-8 !text-[12px]" aria-label={locale === 'ar' ? 'بحث' : 'Search'} />
          </div>
          <div className="flex rounded-lg bg-ink-100 p-0.5">
            {(['all', 'known', 'learning'] as const).map((f) => (
              <button key={f} type="button" onClick={() => setFilter(f)} aria-pressed={filter === f} className={cn('rounded-md px-2 py-1 text-[10.5px] font-bold capitalize', filter === f ? 'bg-white text-navy-900 shadow-sm' : 'text-ink-500')}>
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-2 overflow-x-auto rounded-xl border border-ink-200 bg-white">
        <table className="w-full min-w-[560px] text-start">
          <thead>
            <tr className="border-b border-ink-100 text-[9.5px] font-extrabold uppercase tracking-wider text-ink-400">
              <th scope="col" className="px-3 py-2 text-start">{locale === 'ar' ? 'الكلمة' : 'Word'}</th>
              <th scope="col" className="px-3 py-2 text-start">{locale === 'ar' ? 'المعنى' : 'Meaning'}</th>
              <th scope="col" className="px-3 py-2 text-start">{locale === 'ar' ? 'الحالة' : 'Status'}</th>
              <th scope="col" className="px-3 py-2 text-start">{locale === 'ar' ? 'المراجعة' : 'Review'}</th>
              <th scope="col" className="px-3 py-2 text-end">{locale === 'ar' ? 'إجراء' : 'Action'}</th>
            </tr>
          </thead>
          <tbody>
            {list.map((r) => {
              const due = r.nextDue <= today;
              return (
                <tr key={r.wordId} className="border-b border-ink-50 last:border-0 hover:bg-ink-50/50">
                  <td className="px-3 py-2">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[12.5px] font-bold text-navy-900">{r.en}</span>
                      <button type="button" onClick={() => speak(r.en)} className="rounded p-0.5 text-ink-300 hover:bg-royal-50 hover:text-royal-600" aria-label={`Pronounce ${r.en}`}>
                        <Volume2 className="h-3 w-3" aria-hidden />
                      </button>
                    </div>
                    {r.ipa && <p className="font-mono text-[10px] text-ink-400">{r.ipa}</p>}
                  </td>
                  <td className="px-3 py-2" dir="rtl"><span className="font-arabic text-[11.5px] text-ink-600">{r.ar}</span><span className="ms-1 text-[9.5px] uppercase text-ink-300">{r.pos}</span></td>
                  <td className="px-3 py-2">
                    <span className={cn('rounded-full px-2 py-0.5 text-[9.5px] font-extrabold uppercase tracking-wide', r.status === 'known' ? 'bg-mint-100 text-mint-800' : 'bg-sun-100 text-sun-800')}>{r.status}</span>
                  </td>
                  <td className="px-3 py-2 text-[10.5px] font-semibold">
                    {due ? <span className="text-coral-600">{locale === 'ar' ? 'مستحقة' : 'Due'}</span> : <span className="text-ink-400">{r.nextDue}</span>}
                    <span className="block text-[9px] text-ink-300">{r.reviews} {locale === 'ar' ? 'مراجعات' : 'reviews'}</span>
                  </td>
                  <td className="px-3 py-2 text-end">
                    <button type="button" onClick={() => toggle(r)} disabled={busy === r.wordId} className={cn('inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] font-extrabold uppercase tracking-wide transition', r.status === 'known' ? 'bg-ink-100 text-ink-500 hover:bg-ink-200' : 'bg-mint-500 text-white hover:bg-mint-600')}>
                      {busy === r.wordId ? <Loader2 className="h-3 w-3 animate-spin" aria-hidden /> : <Check className="h-3 w-3" aria-hidden />}
                      {r.status === 'known' ? (locale === 'ar' ? 'راجعها' : 'Relearn') : locale === 'ar' ? 'أعرفها' : 'Know it'}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {list.length === 0 && <p className="p-6 text-center text-[12px] text-ink-400">{locale === 'ar' ? 'مفيش نتايج.' : 'No words match.'}</p>}
      </div>
    </section>
  );
}
