'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, Loader2 } from 'lucide-react';
import { useI18n } from '@/lib/locale-context';

export function GoalEditor({ childId, current }: { childId: string; current: number }) {
  const { locale } = useI18n();
  const router = useRouter();
  const [value, setValue] = useState(current);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  const save = async () => {
    setBusy(true);
    setMsg('');
    try {
      const res = await fetch('/api/parent/child', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ childId, weeklyMinutes: value }),
      });
      if (res.ok) {
        setMsg(locale === 'ar' ? 'اتحفظ' : 'Saved');
        router.refresh();
      } else {
        setMsg(locale === 'ar' ? 'خطأ' : 'Error');
      }
    } catch {
      setMsg(locale === 'ar' ? 'خطأ' : 'Error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mt-1.5 flex items-center gap-1.5">
      <input
        type="number"
        min={10}
        max={1000}
        step={10}
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
        className="input !py-1.5 !text-[12px]"
        aria-label={locale === 'ar' ? 'هدف أسبوعي بالدقايق' : 'Weekly goal in minutes'}
      />
      <button type="button" onClick={save} disabled={busy || value === current} className="shrink-0 rounded-lg bg-navy-900 px-2.5 py-1.5 text-[10.5px] font-extrabold uppercase tracking-wide text-white disabled:opacity-40">
        {busy ? <Loader2 className="h-3 w-3 animate-spin" aria-hidden /> : <Check className="h-3 w-3" aria-hidden />}
      </button>
      {msg && <span className="text-[9.5px] font-bold text-mint-700">{msg}</span>}
    </div>
  );
}
