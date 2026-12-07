'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, RotateCcw, Star, Volume2 } from 'lucide-react';
import type { ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { useI18n } from '@/lib/locale-context';
import { cn, shuffle } from '@/lib/utils';

export type GameApi = {
  round: number;
  total: number;
  score: number;
  correct: () => void;
  wrong: () => void;
  next: () => void;
  say: (text: string) => void;
  done: boolean;
};

export function speakKids(text: string, rate = 0.8) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-GB';
    u.rate = rate;
    u.pitch = 1.1;
    window.speechSynthesis.speak(u);
    return true;
  } catch {
    return false;
  }
}

export function shuffleOptions<T>(arr: T[], seed = Date.now()): T[] {
  return shuffle(arr, seed % 1000);
}

/**
 * Shared shell for all 15 kids games: star scoring, per-round feedback,
 * end screen and XP persistence through the progress API.
 */
export function GameShell({
  slug,
  title,
  titleAr,
  emoji,
  totalRounds,
  children,
  instructionEn,
  instructionAr,
  tone = 'grape',
}: {
  slug: string;
  title: string;
  titleAr: string;
  emoji: string;
  totalRounds: number;
  children: (api: GameApi) => ReactNode;
  instructionEn: string;
  instructionAr: string;
  tone?: string;
}) {
  const { locale } = useI18n();
  const router = useRouter();
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [celebrate, setCelebrate] = useState<null | 'yes' | 'no'>(null);
  const [finished, setFinished] = useState(false);
  const [saved, setSaved] = useState('');
  const [audioOk, setAudioOk] = useState(true);
  const starsRef = useRef(score);

  useEffect(() => {
    starsRef.current = score;
  }, [score]);

  const reset = () => {
    setRound(0);
    setScore(0);
    setFinished(false);
    setCelebrate(null);
    setSaved('');
  };

  const submit = useCallback(
    async (finalScore: number) => {
      try {
        const results = await Promise.all([
          fetch('/api/progress', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action: 'quiz', kind: 'game', refId: slug, score: finalScore, total: totalRounds }),
          }),
          fetch('/api/progress', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action: 'activity', type: 'kids-game', label: `Played ${title}`, labelAr: `لعب ${titleAr}`, xp: 10 + finalScore * 2, minutes: 4, href: `/kids/games/${slug}` }),
          }),
        ]);
        if (results.every((r) => r.ok)) setSaved(locale === 'ar' ? 'النجوم اتحفظت! ⭐' : 'Stars saved! ⭐');
        else setSaved(locale === 'ar' ? 'سجّل الدخول عشان النجوم تتحفظ.' : 'Sign in to save your stars.');
      } catch {
        setSaved(locale === 'ar' ? 'مش قادرين نحفظ النتيجة دلوقتي.' : 'Could not save the score right now.');
      }
    },
    [slug, title, titleAr, totalRounds, locale],
  );

  const api: GameApi = {
    round,
    total: totalRounds,
    score,
    done: finished,
    correct: () => {
      setScore((s) => s + 1);
      setCelebrate('yes');
      window.setTimeout(() => {
        setCelebrate(null);
        if (round + 1 >= totalRounds) {
          const finalScore = Math.min(totalRounds, starsRef.current + 1);
          setFinished(true);
          void submit(finalScore);
        } else setRound((r) => r + 1);
      }, 900);
    },
    wrong: () => {
      setCelebrate('no');
      window.setTimeout(() => {
        setCelebrate(null);
        if (round + 1 >= totalRounds) {
          setFinished(true);
          void submit(starsRef.current);
        } else setRound((r) => r + 1);
      }, 1100);
    },
    next: () => setRound((r) => r + 1),
    say: (text: string) => {
      const ok = speakKids(text);
      setAudioOk(ok);
    },
  };

  if (finished) {
    const pctScore = Math.round((score / totalRounds) * 100);
    return (
      <div className="mx-auto max-w-xl px-4 py-10 text-center">
        <div className="rounded-[2rem] border-4 border-grape-200 bg-white p-8 shadow-kids">
          <p className="text-5xl" aria-hidden>{pctScore >= 80 ? '🏆' : pctScore >= 50 ? '🎉' : '💪'}</p>
          <h1 className="mt-3 font-kids text-3xl font-extrabold text-grape-700">
            {pctScore >= 80 ? (locale === 'ar' ? 'ممتاز يا بطل!' : 'Amazing work!') : pctScore >= 50 ? (locale === 'ar' ? 'شغل حلو!' : 'Nice job!') : locale === 'ar' ? 'جرّب تاني!' : 'Try again!'}
          </h1>
          <div className="mt-4 flex justify-center gap-1.5" aria-label={`${score} of ${totalRounds} stars`}>
            {Array.from({ length: totalRounds }).map((_, i) => (
              <Star key={i} className={cn('h-7 w-7', i < score ? 'fill-sun-400 text-sun-400' : 'text-ink-200')} aria-hidden />
            ))}
          </div>
          <p className="mt-3 font-kids text-lg font-bold text-navy-900">{score}/{totalRounds}</p>
          <p role="status" className="mt-1 text-[12px] font-bold text-mint-700">{saved}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <button type="button" onClick={reset} className="btn-kids"><RotateCcw className="h-4 w-4" aria-hidden /> {locale === 'ar' ? 'العب تاني' : 'Play again'}</button>
            <button type="button" onClick={() => router.push('/kids/games')} className="inline-flex items-center gap-2 rounded-xl border-2 border-grape-300 px-4 py-2.5 font-kids font-bold text-grape-700">
              {locale === 'ar' ? 'كل الألعاب' : 'All games'} <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-5">
      <header className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-grape-200 bg-white px-4 py-2.5">
        <h1 className="flex items-center gap-2 font-kids text-base font-extrabold text-grape-700"><span aria-hidden>{emoji}</span> {locale === 'ar' ? titleAr : title}</h1>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 rounded-full bg-sun-100 px-2.5 py-1 font-kids text-sm font-extrabold text-sun-900">
            <Star className="h-4 w-4 fill-sun-500 text-sun-500" aria-hidden /> {score}
          </span>
          <span className="text-[11px] font-bold text-ink-400">{Math.min(round + 1, totalRounds)}/{totalRounds}</span>
        </div>
      </header>

      <p className="mt-3 rounded-xl bg-grape-50 px-3 py-2 text-center font-kids text-[13px] font-bold text-grape-800">
        <Volume2 className="me-1 inline h-3.5 w-3.5" aria-hidden />
        {locale === 'ar' ? instructionAr : instructionEn}
      </p>
      {!audioOk && <p className="mt-1 text-center text-[10.5px] font-semibold text-coral-600">{locale === 'ar' ? 'الصوت مش شغال هنا — الكلمات مكتوبة.' : 'Audio is not available here — the words are written out.'}</p>}

      <div className="relative mt-4 min-h-[320px] rounded-[2rem] border-4 border-grape-100 bg-white p-5 shadow-kids">
        {children(api)}
        {celebrate && (
          <div className={cn('pointer-events-none absolute inset-0 grid place-items-center rounded-[2rem]', celebrate === 'yes' ? 'bg-mint-400/20' : 'bg-coral-400/20')} aria-live="polite">
            <span className={cn('rounded-2xl px-5 py-2 font-kids text-2xl font-extrabold shadow-lift', celebrate === 'yes' ? 'bg-mint-500 text-white' : 'bg-coral-500 text-white')}>
              {celebrate === 'yes' ? (locale === 'ar' ? 'صح! ⭐' : 'Yes! ⭐') : locale === 'ar' ? 'قريب… جرّب تاني' : 'Almost… try again'}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
