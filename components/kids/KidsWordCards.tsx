'use client';

import { useState } from 'react';
import { Volume2, Check } from 'lucide-react';
import { useI18n } from '@/lib/locale-context';
import { cn } from '@/lib/utils';

type W = { id: string; en: string; ar: string; emoji?: string; example: string };

function speakKids(text: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-GB';
    u.rate = 0.78;
    u.pitch = 1.12;
    window.speechSynthesis.speak(u);
  } catch {
    /* ignore */
  }
}

export function KidsWordCards({ words }: { words: W[] }) {
  const { locale } = useI18n();
  const [known, setKnown] = useState<Record<string, boolean>>({});

  const mark = async (id: string) => {
    setKnown((k) => ({ ...k, [id]: true }));
    speakKids('');
    try {
      await fetch('/api/progress', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'word', wordId: id, status: 'known' }) });
    } catch {
      /* the star stays local if the request fails */
    }
  };

  return (
    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
      {words.map((w) => (
        <div key={w.id} className={cn('rounded-2xl border-2 p-3 text-center transition', known[w.id] ? 'border-mint-300 bg-mint-50' : 'border-ink-100 bg-white')}>
          <button type="button" onClick={() => speakKids(w.en)} className="w-full" aria-label={`Listen to ${w.en}`}>
            <span className="text-3xl" aria-hidden>{w.emoji ?? '🔤'}</span>
            <span className="mt-1 block font-kids text-[15px] font-extrabold text-navy-950">{w.en}</span>
            <span className="block font-arabic text-[12px] font-bold text-ink-500" dir="rtl">{w.ar}</span>
          </button>
          <p className="mt-1 line-clamp-2 font-kids text-[9.5px] font-semibold text-ink-400" dir="ltr">{w.example}</p>
          <div className="mt-1.5 flex items-center justify-center gap-1">
            <button type="button" onClick={() => speakKids(w.en)} className="rounded-full bg-royal-50 p-1 text-royal-700 hover:bg-royal-100" aria-label={`Say ${w.en}`}>
              <Volume2 className="h-3 w-3" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => mark(w.id)}
              className={cn('rounded-full px-2 py-0.5 font-kids text-[9.5px] font-extrabold', known[w.id] ? 'bg-mint-500 text-white' : 'bg-sun-100 text-sun-900 hover:bg-sun-200')}
            >
              {known[w.id] ? <><Check className="me-0.5 inline h-2.5 w-2.5" aria-hidden />{locale === 'ar' ? 'عرفتها' : 'Got it'}</> : locale === 'ar' ? 'أعرفها' : 'I know it'}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
