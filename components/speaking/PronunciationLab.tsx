'use client';

import { useState } from 'react';
import { Volume2, Info } from 'lucide-react';
import { useI18n } from '@/lib/locale-context';
import { cn } from '@/lib/utils';

type Sound = { sound: string; tip: string; tipAr: string; words: string[] };
type Word = { en: string; ipa?: string; ar: string };

function speak(text: string, rate = 0.8) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-GB';
    u.rate = rate;
    window.speechSynthesis.speak(u);
    return true;
  } catch {
    return false;
  }
}

function syllables(word: string) {
  const m = word.toLowerCase().replace(/e$/, '').match(/[aeiouy]+/g);
  return m ? Math.max(1, m.length) : 1;
}

export function PronunciationLab({ sounds, words }: { sounds: Sound[]; words: Word[] }) {
  const { locale } = useI18n();
  const [active, setActive] = useState(0);
  const [noAudio, setNoAudio] = useState(false);
  const s = sounds[active];

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
      <div className="rounded-3xl border border-ink-200 bg-white p-5 shadow-card">
        <div className="flex flex-wrap gap-1.5">
          {sounds.map((x, i) => (
            <button
              key={x.sound}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={active === i}
              className={cn('rounded-full border px-3 py-1.5 text-[11.5px] font-bold transition', active === i ? 'border-royal-500 bg-royal-600 text-white' : 'border-ink-200 bg-white text-ink-600 hover:border-royal-300 hover:text-royal-700')}
            >
              {x.sound}
            </button>
          ))}
        </div>

        <div className="mt-5 rounded-2xl bg-ink-50 p-4">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-ink-400">{locale === 'ar' ? 'الهدف' : 'Target'}</p>
          <p className="font-mono text-3xl font-extrabold text-navy-950">{s.sound}</p>
          <p className="mt-2 text-[12.5px] leading-6 text-ink-600">{locale === 'ar' ? s.tipAr : s.tip}</p>
        </div>

        <div className="mt-4">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-ink-400">{locale === 'ar' ? 'كلمات للتدريب' : 'Practice words'}</p>
          <ul className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {s.words.map((w) => (
              <li key={w}>
                <button
                  type="button"
                  onClick={() => { const ok = speak(w); if (!ok) setNoAudio(true); }}
                  className="flex w-full items-center justify-between gap-1 rounded-xl border border-ink-200 bg-white px-3 py-2 text-start text-[12.5px] font-semibold text-navy-900 hover:border-royal-300 hover:bg-royal-50/40"
                >
                  <span>{w}</span>
                  <span className="flex items-center gap-1 text-[9.5px] text-ink-400">{syllables(w)} syl <Volume2 className="h-3 w-3" aria-hidden /></span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {noAudio && (
          <p className="mt-3 flex items-start gap-1.5 rounded-xl bg-sun-50 px-3 py-2 text-[11.5px] leading-5 text-sun-900">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
            {locale === 'ar' ? 'متصفحك مابيدعمش النطق الصوتي — استخدم دليل IPA والنبرة.' : 'Your browser does not support speech playback — use the IPA and stress guide instead.'}
          </p>
        )}
      </div>

      <aside className="card h-fit p-5">
        <h2 className="text-[11px] font-extrabold uppercase tracking-wider text-ink-400">{locale === 'ar' ? 'كلمات بالمقاطع والنطق' : 'Words with syllables & IPA'}</h2>
        <ul className="mt-2 max-h-[440px] overflow-y-auto pe-1">
          {words.map((w) => (
            <li key={w.en} className="border-b border-ink-100 py-2 last:border-0">
              <button type="button" onClick={() => { const ok = speak(w.en); if (!ok) setNoAudio(true); }} className="group flex w-full items-center justify-between gap-2 text-start">
                <div className="min-w-0">
                  <p className="truncate text-[12.5px] font-bold text-navy-900 group-hover:text-royal-700">
                    {w.en}
                    <span className="ms-1.5 text-[9.5px] font-semibold uppercase text-ink-400">{syllables(w.en)} syl</span>
                  </p>
                  {w.ipa && <p className="font-mono text-[10.5px] text-ink-400">{w.ipa}</p>}
                </div>
                <span dir="rtl" className="shrink-0 truncate font-arabic text-[11px] text-ink-500">{w.ar}</span>
              </button>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
