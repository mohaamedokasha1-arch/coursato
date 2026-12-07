'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Check, RotateCcw, Volume2, X, ChevronLeft, ChevronRight, Save } from 'lucide-react';
import type { VocabWord } from '@/lib/types';
import { useI18n } from '@/lib/locale-context';
import { cn } from '@/lib/utils';

type Props = {
  words: VocabWord[];
  /** Known word ids already saved for this user */
  known?: string[];
  signedIn?: boolean;
  tone?: 'adult' | 'kids';
  title?: string;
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

export function Flashcards({ words, known = [], signedIn = false, tone = 'adult', title }: Props) {
  const { t, locale } = useI18n();
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [status, setStatus] = useState<Record<string, 'known' | 'learning'>>(() => Object.fromEntries(known.map((id) => [id, 'known' as const])));
  const [saved, setSaved] = useState<{ ok: number; fail: number }>({ ok: 0, fail: 0 });
  const [finished, setFinished] = useState(false);
  const [message, setMessage] = useState('');

  const word = words[i];
  if (!word) return <p className="text-sm text-ink-500">No words in this set yet.</p>;

  const mark = async (s: 'known' | 'learning') => {
    setStatus((prev) => ({ ...prev, [word.id]: s }));
    if (signedIn) {
      const res = await fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'word', wordId: word.id, status: s }),
      }).catch(() => null);
      if (res?.ok) setSaved((p) => ({ ...p, ok: p.ok + 1 }));
      else setSaved((p) => ({ ...p, fail: p.fail + 1 }));
    }
    setTimeout(goNext, 220);
  };

  const goNext = () => {
    setFlipped(false);
    if (i + 1 >= words.length) setFinished(true);
    else setI((x) => x + 1);
  };

  if (finished) {
    const knownCount = Object.values(status).filter((s) => s === 'known').length;
    return (
      <div className={cn('rounded-3xl border p-6 text-center', tone === 'kids' ? 'border-4 border-mint-200' : 'border-ink-200 bg-white shadow-card')}>
        <p className="text-3xl" aria-hidden>🎉</p>
        <h3 className="mt-2 font-display text-xl font-extrabold text-navy-950">{locale === 'ar' ? 'خلصت المجموعة!' : 'Set finished!'}</h3>
        <p className="mt-1 text-[13px] text-ink-500">
          {locale === 'ar' ? `عرفت ${knownCount} من ${words.length} كلمة.` : `You marked ${knownCount} of ${words.length} words as known.`}
        </p>
        {signedIn ? (
          <p className="mt-2 text-[11.5px] text-mint-700">{saved.ok} {locale === 'ar' ? 'كلمة اتفحصت للخادم' : 'words saved'}{saved.fail ? ` · ${saved.fail} failed` : ''}</p>
        ) : (
          <p className="mt-2 text-[11.5px] font-semibold text-sun-700">{locale === 'ar' ? 'سجّل الدخول عشان تتحفظ مفرداتك ومراجعاتك.' : 'Sign in to save vocabulary progress and spaced-repetition reviews.'}</p>
        )}
        <button
          type="button"
          onClick={() => {
            setI(0);
            setFinished(false);
            setFlipped(false);
          }}
          className={cn('mt-4', tone === 'kids' ? 'btn-kids bg-royal-600 text-white' : 'btn-secondary')}
        >
          <RotateCcw className="h-4 w-4" aria-hidden /> {t('common.retry')}
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <p className="text-[11.5px] font-extrabold uppercase tracking-wider text-ink-400">
          {title ?? (locale === 'ar' ? 'فلاش كاردز' : 'Flashcards')} · {i + 1}/{words.length}
        </p>
        {!signedIn && <Link href="/login" className="inline-flex items-center gap-1 text-[11px] font-bold text-sun-700 hover:underline"><Save className="h-3 w-3" aria-hidden />{locale === 'ar' ? 'سجل الدخول للحفظ' : 'Sign in to save'}</Link>}
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-ink-100">
        <div className="h-full rounded-full bg-royal-500 transition-all" style={{ width: `${((i + 1) / words.length) * 100}%` }} />
      </div>

      <div className={cn('mt-4 overflow-hidden rounded-3xl border-2', tone === 'kids' ? 'border-sun-200' : 'border-ink-200')}>
        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          className={cn(
            'relative block w-full p-6 text-center transition sm:p-10',
            flipped ? 'bg-royal-50' : 'bg-white',
            tone === 'kids' ? 'min-h-[260px]' : 'min-h-[220px]',
          )}
          aria-live="polite"
        >
          <span className="absolute start-3 top-3 badge bg-ink-100 text-ink-500">{word.pos}</span>
          <span className="absolute end-3 top-3 badge bg-white text-ink-500 ring-1 ring-ink-200">{word.level.toUpperCase()}</span>

          {!flipped ? (
            <span className="block pt-6">
              {word.emoji && <span className="block text-5xl" aria-hidden>{word.emoji}</span>}
              <span className={cn('mt-2 block font-display font-extrabold text-navy-950', tone === 'kids' ? 'text-4xl' : 'text-3xl')}>{word.en}</span>
              {word.ipa && <span className="mt-1 block font-mono text-[13px] text-ink-400">{word.ipa}</span>}
              <span className="mt-4 block text-[11.5px] font-semibold text-ink-400">{locale === 'ar' ? 'دوس تشوف المعنى' : 'Tap to reveal the meaning'}</span>
            </span>
          ) : (
            <span className="block pt-4" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
              <span className="block text-[15px] font-bold text-royal-700">{word.en} {word.ipa && <span className="font-mono text-[11px] text-ink-400">{word.ipa}</span>}</span>
              <span className="mt-1 block font-arabic text-3xl font-extrabold text-navy-950">{word.ar}</span>
              <span className="mt-4 block rounded-xl bg-white/80 p-3 text-[13px] leading-6 text-ink-700">{word.example}</span>
              <span dir="rtl" className="mt-1 block font-arabic text-[12.5px] text-ink-500">{word.exampleAr}</span>
              {(word.synonyms?.length || word.antonyms?.length) ? (
                <span className="mt-3 flex flex-wrap justify-center gap-2 text-[11px]">
                  {word.synonyms?.length ? <span className="rounded-full bg-mint-100 px-2 py-0.5 font-bold text-mint-800">syn: {word.synonyms.join(', ')}</span> : null}
                  {word.antonyms?.length ? <span className="rounded-full bg-coral-100 px-2 py-0.5 font-bold text-coral-800">ant: {word.antonyms.join(', ')}</span> : null}
                </span>
              ) : null}
            </span>
          )}
        </button>

        <div className="flex items-center justify-between gap-2 border-t border-ink-100 bg-ink-50/60 px-3 py-3">
          <button type="button" onClick={() => { setFlipped(false); setI((x) => Math.max(0, x - 1)); }} disabled={i === 0} className="rounded-full p-2 text-ink-500 hover:bg-white disabled:opacity-30" aria-label={locale === 'ar' ? 'السابق' : 'Previous'}>
            <ChevronLeft className="h-4 w-4 rtl:rotate-180" aria-hidden />
          </button>
          <button type="button" onClick={() => speak(word.example || word.en)} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11.5px] font-bold text-ink-600 ring-1 ring-ink-200 hover:text-royal-700">
            <Volume2 className="h-3.5 w-3.5" aria-hidden /> {locale === 'ar' ? 'اسمع' : 'Listen'}
          </button>
          <div className="flex items-center gap-1.5">
            <button type="button" onClick={() => mark('learning')} className="inline-flex items-center gap-1 rounded-full bg-sun-100 px-3 py-1.5 text-[11.5px] font-bold text-sun-900 hover:bg-sun-200">
              <X className="h-3.5 w-3.5" aria-hidden /> {locale === 'ar' ? 'لسه بتعلم' : 'Still learning'}
            </button>
            <button type="button" onClick={() => mark('known')} className="inline-flex items-center gap-1 rounded-full bg-mint-100 px-3 py-1.5 text-[11.5px] font-bold text-mint-800 hover:bg-mint-200">
              <Check className="h-3.5 w-3.5" aria-hidden /> {locale === 'ar' ? 'عرفتها' : 'I know it'}
            </button>
          </div>
          <button type="button" onClick={() => { setFlipped(false); setI((x) => Math.min(words.length - 1, x + 1)); }} className="rounded-full p-2 text-ink-500 hover:bg-white" aria-label={locale === 'ar' ? 'التالي' : 'Next'}>
            <ChevronRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
          </button>
        </div>
      </div>
      {saved.fail > 0 && <p role="status" className="mt-2 text-[11px] font-semibold text-coral-600">{locale === 'ar' ? `تعذر حفظ ${saved.fail} كلمة.` : `${saved.fail} word(s) could not be saved.`}</p>}
      {status[word.id] && <p className="mt-2 text-[11px] font-semibold text-mint-700">{locale === 'ar' ? 'اتسجلت ✓' : 'Marked ✓'}</p>}
    </div>
  );
}
