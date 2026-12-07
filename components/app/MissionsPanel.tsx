'use client';

import { useState } from 'react';
import { CheckCircle2, Gift, Loader2 } from 'lucide-react';
import type { DailyMission } from '@/lib/types';
import { useI18n } from '@/lib/locale-context';
import { missionTemplates } from '@/data/achievements';
import { cn } from '@/lib/utils';

export function MissionsPanel({ missions }: { missions: DailyMission[] }) {
  const { locale } = useI18n();
  const [state, setState] = useState(missions);
  const [busy, setBusy] = useState<string | null>(null);
  const [msg, setMsg] = useState('');

  const claim = async (key: string) => {
    setBusy(key);
    setMsg('');
    try {
      const res = await fetch('/api/missions', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ key }) });
      const data = await res.json();
      if (!res.ok) {
        setMsg(data.error ?? 'Could not claim.');
        return;
      }
      setState((prev) => prev.map((m) => (m.key === key ? { ...m, claimed: true } : m)));
      setMsg(locale === 'ar' ? `خدت +${data.xp} نقطة!` : `You earned +${data.xp} XP!`);
    } catch {
      setMsg(locale === 'ar' ? 'تعذر الاستلام.' : 'Could not claim.');
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="card p-4">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-1.5 text-[12px] font-extrabold text-navy-950"><Gift className="h-4 w-4 text-mint-600" aria-hidden /> {locale === 'ar' ? 'مهام النهارده' : "Today's missions"}</h2>
        <span className="badge bg-ink-100 text-ink-500">{state.filter((m) => m.progress >= m.target).length}/{state.length}</span>
      </div>
      <ul className="mt-3 space-y-2.5">
        {state.map((m) => {
          const def = missionTemplates.find((t) => t.key === m.key);
          const done = m.progress >= m.target;
          return (
            <li key={m.key}>
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11.5px] font-semibold text-navy-900">{def ? (locale === 'ar' ? def.titleAr : def.title) : m.key}</p>
                <span className="text-[10px] font-bold text-ink-400">{m.progress}/{m.target}</span>
              </div>
              <div className="mt-1 flex items-center gap-2">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink-100">
                  <div className={cn('h-full rounded-full', done ? 'bg-mint-500' : 'bg-royal-400')} style={{ width: `${Math.min(100, Math.round((m.progress / m.target) * 100))}%` }} />
                </div>
                {m.claimed ? (
                  <span className="inline-flex items-center gap-0.5 text-[9.5px] font-extrabold uppercase tracking-wide text-mint-700"><CheckCircle2 className="h-3 w-3" aria-hidden /> {locale === 'ar' ? 'استلمت' : 'Claimed'}</span>
                ) : done ? (
                  <button type="button" onClick={() => claim(m.key)} disabled={busy === m.key} className="rounded-md bg-sun-400 px-2 py-0.5 text-[9.5px] font-extrabold uppercase tracking-wide text-navy-900 hover:bg-sun-300">
                    {busy === m.key ? <Loader2 className="h-3 w-3 animate-spin" aria-hidden /> : `+${m.xp} XP`}
                  </button>
                ) : (
                  <span className="text-[9.5px] font-bold text-ink-300">+{m.xp} XP</span>
                )}
              </div>
            </li>
          );
        })}
      </ul>
      {msg && <p role="status" className="mt-2 text-[10.5px] font-semibold text-mint-700">{msg}</p>}
      <p className="mt-2 text-[10px] leading-4 text-ink-400">{locale === 'ar' ? 'المهام بتتجدد كل يوم الساعة ١٢ بالليل.' : 'Missions reset daily at midnight.'}</p>
    </div>
  );
}
