'use client';

import { useEffect, useMemo, useState } from 'react';
import { Check, Star, Volume2 } from 'lucide-react';
import { kidsWords } from '@/data/vocabulary-kids';
import { kidsUnits } from '@/data/kids-units';
import { useI18n } from '@/lib/locale-context';
import { cn, shuffle } from '@/lib/utils';
import { GameShell, shuffleOptions, speakKids, type GameApi } from './GameShell';

const words = kidsWords;
const withEmoji = words.filter((w) => Boolean(w.emoji));
const colours = words.filter((w) => w.category === 'colors');
const animals = words.filter((w) => w.category === 'animals');
const fruits = words.filter((w) => w.category === 'fruits' || w.category === 'vegetables');

const pick = <T,>(arr: T[], n: number, seed: number): T[] => shuffle(arr, seed).slice(0, n);

function Prompt({ en, ar, onSay, kids }: { en: string; ar: string; onSay?: () => void; kids?: boolean }) {
  const { locale } = useI18n();
  return (
    <div className="text-center">
      <p className={cn('font-extrabold text-navy-950', kids ? 'font-kids text-2xl' : 'text-xl')}>{locale === 'ar' && ar ? ar : en}</p>
      {onSay && (
        <button type="button" onClick={onSay} className="mt-2 inline-flex items-center gap-1 rounded-full bg-royal-50 px-3 py-1.5 text-[11.5px] font-bold text-royal-700 hover:bg-royal-100">
          <Volume2 className="h-3.5 w-3.5" aria-hidden /> {locale === 'ar' ? 'اسمع' : 'Listen'}
        </button>
      )}
    </div>
  );
}

function ChoiceGrid({ options, onPick, disabled, cols = 2 }: { options: { key: string; label: string; sub?: string }[]; onPick: (key: string) => void; disabled?: boolean; cols?: number }) {
  return (
    <div className={cn('mt-4 grid gap-2.5', cols === 2 ? 'grid-cols-2' : cols === 3 ? 'grid-cols-3' : 'grid-cols-4')}>
      {options.map((o) => (
        <button
          key={o.key}
          type="button"
          disabled={disabled}
          onClick={() => onPick(o.key)}
          className="rounded-2xl border-2 border-ink-200 bg-white px-3 py-4 text-center font-kids text-lg font-extrabold text-navy-900 transition hover:border-grape-400 hover:bg-grape-50 active:scale-95 disabled:opacity-60"
        >
          {o.label}
          {o.sub && <span className="mt-0.5 block text-[11px] font-semibold text-ink-400">{o.sub}</span>}
        </button>
      ))}
    </div>
  );
}

/* 1 ── Alphabet order */
function AlphabetGame(api: GameApi) {
  const { locale } = useI18n();
  const rounds = useMemo(() => {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    return Array.from({ length: 8 }).map((_, i) => {
      const seed = i * 37 + 11;
      const start = (seed * 3) % 20;
      const seq = alphabet.slice(start, start + 4);
      const missingIdx = seed % 4;
      const answer = seq[missingIdx];
      const distractors = shuffle(alphabet.filter((l) => !seq.includes(l)), seed).slice(0, 3);
      return { seq, missingIdx, answer, options: shuffleOptions([answer, ...distractors], seed) };
    });
  }, []);
  const r = rounds[api.round % rounds.length];
  return (
    <>
      <Prompt en="Which letter is missing?" ar="أنهي حرف ناقص؟" kids />
      <p className="mt-4 text-center font-kids text-4xl font-extrabold tracking-[0.3em] text-grape-700" dir="ltr">
        {r.seq.map((l, i) => (i === r.missingIdx ? ' _ ' : l)).join('')}
      </p>
      <ChoiceGrid options={r.options.map((l) => ({ key: l, label: l }))} onPick={(k) => (k === r.answer ? api.correct() : api.wrong())} cols={4} />
      <p className="mt-3 text-center text-[11px] font-semibold text-ink-400">{locale === 'ar' ? 'فاتح دماغك للترتيب!' : 'Think about the order of the alphabet!'}</p>
    </>
  );
}

/* 2 ── Picture match */
function PictureMatchGame(api: GameApi) {
  const { locale } = useI18n();
  const rounds = useMemo(() => {
    return Array.from({ length: 8 }).map((_, i) => {
      const seed = i * 53 + 7;
      const pool = pick(withEmoji, 4, seed);
      const target = pool[0];
      return { target, options: shuffleOptions(pool, seed + 3) };
    });
  }, []);
  const r = rounds[api.round % rounds.length];
  return (
    <>
      <Prompt en={`Which picture is “${r.target.en}”?`} ar={`أنهي صورة لكلمة «${r.target.ar}»؟`} onSay={() => api.say(r.target.en)} kids />
      <div className="mt-4 grid grid-cols-2 gap-3">
        {r.options.map((w) => (
          <button
            key={w.id}
            type="button"
            onClick={() => (w.id === r.target.id ? api.correct() : api.wrong())}
            className="rounded-2xl border-2 border-ink-200 bg-white py-6 text-center hover:border-grape-400 hover:bg-grape-50 active:scale-95"
            aria-label={w.en}
          >
            <span className="text-5xl" aria-hidden>{w.emoji}</span>
          </button>
        ))}
      </div>
      <p className="mt-3 text-center text-[11px] font-semibold text-ink-400">{locale === 'ar' ? 'دوس على الصورة الصح' : 'Tap the matching picture'}</p>
    </>
  );
}

/* 3 ── Word match EN ↔ AR */
function WordMatchGame(api: GameApi) {
  const rounds = useMemo(() => {
    return Array.from({ length: 8 }).map((_, i) => {
      const seed = i * 29 + 5;
      const pool = pick(words, 4, seed);
      return { target: pool[0], options: shuffleOptions(pool, seed + 1) };
    });
  }, []);
  const r = rounds[api.round % rounds.length];
  return (
    <>
      <Prompt en={`What does “${r.target.en}” mean?`} ar={`معنى كلمة «${r.target.en}» إيه؟`} onSay={() => api.say(r.target.en)} kids />
      <div className="mt-4 grid grid-cols-2 gap-2.5">
        {r.options.map((w) => (
          <button
            key={w.id}
            type="button"
            onClick={() => (w.id === r.target.id ? api.correct() : api.wrong())}
            dir="rtl"
            className="rounded-2xl border-2 border-ink-200 bg-white px-3 py-4 font-arabic text-lg font-bold text-navy-900 hover:border-grape-400 hover:bg-grape-50 active:scale-95"
          >
            {w.ar}
          </button>
        ))}
      </div>
    </>
  );
}

/* 4 ── Memory cards */
function MemoryGame(api: GameApi) {
  const { locale } = useI18n();
  const pairs = useMemo(() => pick(withEmoji, 6, 13), []);
  const deck = useMemo(() => shuffle(pairs.flatMap((w) => [{ id: `${w.id}-e`, pid: w.id, label: w.emoji ?? '❓', type: 'emoji' as const }, { id: `${w.id}-w`, pid: w.id, label: locale === 'ar' ? w.ar : w.en, type: 'word' as const }]), 42), [pairs, locale]);
  const [open, setOpen] = useState<string[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [lock, setLock] = useState(false);

  useEffect(() => {
    if (open.length !== 2) return;
    const [a, b] = open.map((id) => deck.find((c) => c.id === id)!);
    if (a.pid === b.pid) {
      setMatched((m) => [...m, a.pid]);
      setOpen([]);
      api.correct();
    } else {
      setLock(true);
      const t = window.setTimeout(() => {
        setOpen([]);
        setLock(false);
        api.wrong();
      }, 800);
      return () => window.clearTimeout(t);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  return (
    <>
      <Prompt en="Find the pairs!" ar="لاقي الأزواج!" kids />
      <p className="mt-1 text-center text-[11.5px] font-bold text-ink-400">{matched.length}/6 {locale === 'ar' ? 'أزواج' : 'pairs'}</p>
      <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
        {deck.map((c) => {
          const isOpen = open.includes(c.id) || matched.includes(c.pid);
          return (
            <button
              key={c.id}
              type="button"
              disabled={lock || isOpen}
              onClick={() => setOpen((o) => (o.length < 2 ? [...o, c.id] : o))}
              className={cn('grid h-20 place-items-center rounded-2xl border-2 text-center transition', isOpen ? (matched.includes(c.pid) ? 'border-mint-300 bg-mint-50' : 'border-grape-300 bg-grape-50') : 'border-ink-200 bg-gradient-to-br from-grape-500 to-royal-600 text-white hover:scale-[1.03]')}
            >
              {isOpen ? <span className={cn('px-1 text-[12.5px] font-extrabold', c.type === 'emoji' ? 'text-3xl' : 'text-navy-900')}>{c.label}</span> : <Star className="h-5 w-5 opacity-70" aria-hidden />}
            </button>
          );
        })}
      </div>
    </>
  );
}

/* 5 ── Missing letters */
function MissingLettersGame(api: GameApi) {
  const pool = useMemo(() => words.filter((w) => w.en.length >= 3 && w.en.length <= 8 && /^[a-z]+$/i.test(w.en)), []);
  const rounds = useMemo(
    () =>
      Array.from({ length: 8 }).map((_, i) => {
        const seed = i * 41 + 3;
        const w = pool[seed % pool.length];
        const idx = 1 + (seed % Math.max(1, w.en.length - 1));
        const answer = w.en[idx];
        const distractors = shuffle('abcdefghijklmnopqrstuvwxyz'.split('').filter((c) => c !== answer), seed).slice(0, 3);
        return { w, idx, answer, options: shuffleOptions([answer, ...distractors], seed) };
      }),
    [pool],
  );
  const r = rounds[api.round % rounds.length];
  const shown = r.w.en.split('').map((c, i) => (i === r.idx ? '＿' : c));
  return (
    <>
      <Prompt en="Fill in the missing letter" ar="كمّل الحرف الناقص" onSay={() => api.say(r.w.en)} kids />
      <p className="mt-4 text-center font-kids text-3xl font-extrabold tracking-wider text-grape-700">
        <span className="text-4xl" aria-hidden>{r.w.emoji}</span>
        <span className="ms-2" dir="ltr">{shown.join('')}</span>
      </p>
      <ChoiceGrid options={r.options.map((l) => ({ key: l, label: l.toUpperCase() }))} onPick={(k) => (k === r.answer ? api.correct() : api.wrong())} cols={4} />
      <p className="mt-3 text-center text-[11.5px] font-semibold text-ink-400" dir="rtl">{r.w.ar}</p>
    </>
  );
}

/* 6 ── Listen & choose */
function ListenChooseGame(api: GameApi) {
  const rounds = useMemo(
    () =>
      Array.from({ length: 8 }).map((_, i) => {
        const seed = i * 61 + 2;
        const pool = pick(withEmoji, 4, seed);
        return { target: pool[0], options: shuffleOptions(pool, seed + 5) };
      }),
    [],
  );
  const r = rounds[api.round % rounds.length];
  return (
    <>
      <Prompt en="Listen and tap the right picture" ar="اسمع ودوس على الصورة الصح" kids />
      <div className="mt-3 text-center">
        <button type="button" onClick={() => api.say(r.target.en)} className="inline-flex items-center gap-2 rounded-full bg-royal-600 px-5 py-3 font-kids text-white shadow-pop active:scale-95">
          <Volume2 className="h-5 w-5" aria-hidden /> {useI18n().locale === 'ar' ? 'اسمع الكلمة' : 'Play the word'}
        </button>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        {r.options.map((w) => (
          <button key={w.id} type="button" onClick={() => (w.id === r.target.id ? api.correct() : api.wrong())} className="rounded-2xl border-2 border-ink-200 bg-white py-6 text-center hover:border-grape-400 hover:bg-grape-50 active:scale-95" aria-label={w.en}>
            <span className="text-5xl" aria-hidden>{w.emoji}</span>
          </button>
        ))}
      </div>
    </>
  );
}

/* 7 ── Word puzzle (unscramble) */
function WordPuzzleGame(api: GameApi) {
  const pool = useMemo(() => words.filter((w) => w.en.length >= 3 && w.en.length <= 7 && /^[a-z]+$/i.test(w.en)), []);
  const rounds = useMemo(
    () =>
      Array.from({ length: 6 }).map((_, i) => {
        const seed = i * 71 + 17;
        const w = pool[seed % pool.length];
        return { w, scrambled: shuffle(w.en.split(''), seed + 2) };
      }),
    [pool],
  );
  const r = rounds[api.round % rounds.length];
  const [built, setBuilt] = useState('');
  useEffect(() => setBuilt(''), [api.round]);

  return (
    <>
      <Prompt en="Tap the letters in the correct order" ar="دوس الحروف بالترتيب الصح" kids />
      <p className="mt-2 text-center text-4xl" aria-hidden>{r.w.emoji}</p>
      <p className="mt-1 text-center font-kids text-2xl font-extrabold tracking-[0.2em] text-grape-700" dir="ltr">{built || '· · ·'}</p>
      <div className="mt-3 flex flex-wrap justify-center gap-2">
        {r.scrambled.map((c, idx) => (
          <button
            key={`${c}-${idx}`}
            type="button"
            onClick={() => {
              const next = built + c;
              setBuilt(next);
              if (next.length === r.w.en.length) {
                if (next === r.w.en) api.correct();
                else api.wrong();
              }
            }}
            className="h-11 w-11 rounded-xl border-2 border-grape-300 bg-grape-50 font-kids text-lg font-extrabold uppercase text-grape-800 hover:bg-grape-100 active:scale-95"
          >
            {c}
          </button>
        ))}
      </div>
      <div className="mt-3 text-center">
        <button type="button" onClick={() => setBuilt('')} className="text-[11px] font-bold text-ink-400 underline">{useI18n().locale === 'ar' ? 'امسح' : 'Clear'}</button>
      </div>
      <p className="mt-1 text-center text-[11.5px] font-semibold text-ink-400" dir="rtl">{r.w.ar}</p>
    </>
  );
}

/* 8 ── Drag & drop sort (tap-to-sort keeps it usable on touch) */
function SortGame(api: GameApi) {
  const { locale } = useI18n();
  const groups = useMemo(() => {
    const f = pick(words.filter((w) => w.category === 'fruits'), 3, 5);
    const v = pick(words.filter((w) => w.category === 'vegetables'), 3, 9);
    const a = pick(words.filter((w) => w.category === 'animals'), 2, 4);
    const c = pick(words.filter((w) => w.category === 'colors'), 2, 6);
    return [
      { key: 'fruits', label: locale === 'ar' ? 'فواكه' : 'Fruits', emoji: '🍎', items: f },
      { key: 'vegetables', label: locale === 'ar' ? 'خضروات' : 'Vegetables', emoji: '🥕', items: v },
      { key: 'animals', label: locale === 'ar' ? 'حيوانات' : 'Animals', emoji: '🐘', items: a },
      { key: 'colors', label: locale === 'ar' ? 'ألوان' : 'Colours', emoji: '🎨', items: c },
    ];
  }, [locale]);
  const all = useMemo(() => shuffle(groups.flatMap((g) => g.items.map((w) => ({ w, group: g.key }))), 21), [groups]);
  const [placed, setPlaced] = useState<Record<string, string>>({});
  const [active, setActive] = useState<string | null>(null);

  return (
    <>
      <Prompt en="Which group does each word belong to?" ar="كل كلمة تنتمي لأنهي مجموعة؟" kids />
      <div className="mt-3 grid grid-cols-2 gap-2">
        {groups.map((g) => (
          <button
            key={g.key}
            type="button"
            onClick={() => {
              if (!active) return;
              const item = all.find((x) => x.w.id === active);
              if (!item) return;
              setPlaced((p) => ({ ...p, [active]: g.key }));
              setActive(null);
              if (item.group === g.key) api.correct();
              else api.wrong();
            }}
            className="rounded-2xl border-2 border-dashed border-grape-300 bg-grape-50/40 px-2 py-3 text-center"
          >
            <span className="text-2xl" aria-hidden>{g.emoji}</span>
            <span className="block font-kids text-[12px] font-extrabold text-grape-800">{g.label}</span>
            <span className="mt-1 flex flex-wrap justify-center gap-1">
              {Object.entries(placed).filter(([, v]) => v === g.key).map(([id]) => {
                const w = all.find((x) => x.w.id === id)?.w;
                return w ? <span key={id} className="rounded bg-white px-1 text-[11px] font-bold">{w.en}</span> : null;
              })}
            </span>
          </button>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap justify-center gap-2">
        {all.filter((x) => !placed[x.w.id]).map((x) => (
          <button
            key={x.w.id}
            type="button"
            onClick={() => setActive(x.w.id)}
            className={cn('rounded-xl border-2 px-3 py-2 font-kids text-[13px] font-extrabold', active === x.w.id ? 'border-grape-600 bg-grape-600 text-white' : 'border-ink-200 bg-white text-navy-900')}
          >
            {x.w.en}
          </button>
        ))}
      </div>
      <p className="mt-2 text-center text-[10.5px] text-ink-400">{locale === 'ar' ? 'اختار كلمة وبعدين اختار المجموعة.' : 'Pick a word, then pick its group.'}</p>
    </>
  );
}

/* 9 ── Sentence builder */
const SENTENCES = [
  ['I', 'like', 'red', 'apples'],
  ['The', 'cat', 'is', 'sleeping'],
  ['She', 'can', 'read', 'English'],
  ['We', 'play', 'football', 'together'],
  ['My', 'mother', 'cooks', 'dinner'],
  ['He', 'has', 'two', 'sisters'],
  ['They', 'are', 'very', 'happy'],
  ['I', 'want', 'some', 'water'],
];

function SentenceBuildGame(api: GameApi) {
  const { locale } = useI18n();
  const rounds = useMemo(() => SENTENCES.map((s, i) => ({ tokens: s, scrambled: shuffle(s, i * 13 + 3) })), []);
  const r = rounds[api.round % rounds.length];
  const [built, setBuilt] = useState<string[]>([]);
  useEffect(() => setBuilt([]), [api.round]);
  return (
    <>
      <Prompt en="Tap the words in the right order" ar="دوس الكلمات بالترتيب الصح" kids />
      <p className="mt-3 min-h-[52px] rounded-xl bg-ink-50 px-3 py-3 text-center font-kids text-lg font-bold text-navy-900" dir="ltr">
        {built.join(' ') || '…'}
      </p>
      <div className="mt-3 flex flex-wrap justify-center gap-2">
        {r.scrambled.map((t, idx) => (
          <button
            key={`${t}-${idx}`}
            type="button"
            onClick={() => {
              const next = [...built, t];
              setBuilt(next);
              if (next.length === r.tokens.length) {
                if (next.join(' ') === r.tokens.join(' ')) api.correct();
                else api.wrong();
              }
            }}
            className="rounded-xl border-2 border-sky-300 bg-sky-50 px-3 py-2 font-kids text-[14px] font-extrabold text-sky-900 hover:bg-sky-100 active:scale-95"
          >
            {t}
          </button>
        ))}
      </div>
      <div className="mt-3 text-center">
        <button type="button" onClick={() => setBuilt([])} className="text-[11px] font-bold text-ink-400 underline">{locale === 'ar' ? 'متع' : 'Undo all'}</button>
        <button type="button" onClick={() => api.say(r.tokens.join(' '))} className="ms-3 inline-flex items-center gap-1 text-[11px] font-bold text-royal-700"><Volume2 className="h-3 w-3" aria-hidden /> {locale === 'ar' ? 'اسمع الجملة' : 'Hear the sentence'}</button>
      </div>
    </>
  );
}

/* 10 ── Timed vocabulary challenge */
function VocabChallengeGame(api: GameApi) {
  const { locale } = useI18n();
  const rounds = useMemo(
    () =>
      Array.from({ length: 10 }).map((_, i) => {
        const seed = i * 83 + 12;
        const pool = pick(words, 4, seed);
        return { target: pool[0], options: shuffleOptions(pool, seed + 8) };
      }),
    [],
  );
  const r = rounds[api.round % rounds.length];
  const [time, setTime] = useState(12);
  useEffect(() => {
    setTime(12);
    const t = window.setInterval(() => setTime((s) => s - 1), 1000);
    return () => window.clearInterval(t);
  }, [api.round]);
  useEffect(() => {
    if (time <= 0) api.wrong();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [time]);

  return (
    <>
      <div className="flex items-center justify-between">
        <p className="font-kids text-[11px] font-extrabold uppercase tracking-wide text-ink-400">{locale === 'ar' ? 'وقت' : 'Time'}</p>
        <span className={cn('rounded-full px-3 py-0.5 font-kids text-sm font-extrabold', time > 5 ? 'bg-mint-100 text-mint-800' : 'bg-coral-100 text-coral-800')}>{Math.max(0, time)}s</span>
      </div>
      <Prompt en={`What does “${r.target.en}” mean?`} ar={`معنى «${r.target.en}» إيه؟`} kids />
      <div className="mt-3 grid grid-cols-2 gap-2">
        {r.options.map((w) => (
          <button key={w.id} type="button" onClick={() => (w.id === r.target.id ? api.correct() : api.wrong())} dir="rtl" className="rounded-xl border-2 border-ink-200 bg-white px-2 py-3 font-arabic text-[15px] font-bold text-navy-900 hover:border-sun-400 hover:bg-sun-50">
            {w.ar}
          </button>
        ))}
      </div>
    </>
  );
}

/* 11 ── Colour game */
function ColorGame(api: GameApi) {
  const { locale } = useI18n();
  const list = useMemo(() => (colours.length >= 4 ? colours : words.filter((w) => /colou?r/i.test(w.category))), [colours]);
  const rounds = useMemo(
    () =>
      Array.from({ length: 8 }).map((_, i) => {
        const seed = i * 19 + 4;
        const pool = pick(list, 4, seed);
        return { target: pool[0], options: shuffleOptions(pool, seed + 2) };
      }),
    [list],
  );
  const r = rounds[api.round % rounds.length];
  const bg: Record<string, string> = {
    red: 'bg-red-500', blue: 'bg-blue-500', green: 'bg-green-500', yellow: 'bg-yellow-400', orange: 'bg-orange-500', purple: 'bg-purple-500', pink: 'bg-pink-400', black: 'bg-black', white: 'bg-white border-2 border-ink-300', grey: 'bg-gray-400', gray: 'bg-gray-400', brown: 'bg-amber-700', gold: 'bg-yellow-500', silver: 'bg-slate-300',
  };
  return (
    <>
      <Prompt en={`Tap the colour: ${r.target.en}`} ar={`دوس على اللون: ${r.target.en}`} onSay={() => api.say(r.target.en)} kids />
      <div className="mt-4 grid grid-cols-2 gap-3">
        {r.options.map((w) => (
          <button key={w.id} type="button" onClick={() => (w.id === r.target.id ? api.correct() : api.wrong())} className="rounded-2xl border-2 border-ink-200 bg-white p-2 hover:border-grape-400 active:scale-95" aria-label={w.en}>
            <span className={cn('block h-16 w-full rounded-xl', bg[w.en.toLowerCase()] ?? 'bg-royal-300')} aria-hidden />
            <span className="mt-1 block font-kids text-[12px] font-extrabold text-navy-900">{w.en}</span>
          </button>
        ))}
      </div>
      <p className="mt-2 text-center text-[10.5px] text-ink-400">{locale === 'ar' ? 'اللون الحقيقي بيظهر فوق الاسم.' : 'The real colour appears above the name.'}</p>
    </>
  );
}

/* 12 ── Number counting */
function NumberGame(api: GameApi) {
  const { locale } = useI18n();
  const rounds = useMemo(
    () =>
      Array.from({ length: 8 }).map((_, i) => {
        const seed = i * 23 + 6;
        const n = 1 + (seed % 9);
        const emoji = ['🐟', '🍎', '⭐', '🐣', '🌸', '🚗'][seed % 6];
        const opts = shuffle([n, n + 1, Math.max(1, n - 1), n + 2].filter((v, idx, a) => a.indexOf(v) === idx), seed);
        return { n, emoji, options: opts };
      }),
    [],
  );
  const r = rounds[api.round % rounds.length];
  return (
    <>
      <Prompt en="How many do you see?" ar="شايف كام واحدة؟" kids />
      <p className="mt-4 break-all text-center text-3xl leading-relaxed" aria-label={`${r.n} items`}>
        {Array.from({ length: r.n }).map((_, i) => <span key={i} aria-hidden>{r.emoji}</span>)}
      </p>
      <p className="mt-1 text-center font-kids text-[12px] font-bold text-ink-400">{locale === 'ar' ? 'اعدّ وحدة وحدة' : 'Count one by one'}</p>
      <ChoiceGrid options={r.options.map((n) => ({ key: String(n), label: String(n) }))} onPick={(k) => (Number(k) === r.n ? api.correct() : api.wrong())} cols={4} />
    </>
  );
}

/* 13 ── Animal match */
const ANIMAL_SOUNDS: Record<string, string> = {
  cat: 'Meow!', dog: 'Woof woof!', cow: 'Moo!', sheep: 'Baa!', duck: 'Quack!', horse: 'Neigh!', lion: 'Roar!', bird: 'Tweet tweet!', frog: 'Ribbit!', pig: 'Oink!', elephant: 'Pawoo!', monkey: 'Ooh ooh ah ah!',
};

function AnimalGame(api: GameApi) {
  const { locale } = useI18n();
  const pool = useMemo(() => animals.filter((a) => ANIMAL_SOUNDS[a.en.toLowerCase()]), []);
  const rounds = useMemo(
    () =>
      Array.from({ length: 6 }).map((_, i) => {
        const seed = i * 31 + 9;
        const target = pool[seed % Math.max(1, pool.length)] ?? animals[0];
        const options = shuffleOptions(animals.filter((a) => a.id !== target?.id), seed).slice(0, 3);
        return { target, options: shuffleOptions([target, ...options].filter(Boolean), seed) };
      }),
    [pool],
  );
  const r = rounds[api.round % rounds.length];
  if (!r?.target) return <p className="text-center">Loading…</p>;
  const sound = ANIMAL_SOUNDS[r.target.en.toLowerCase()] ?? 'Hello!';
  return (
    <>
      <Prompt en={`“${sound}” — which animal is this?`} ar={`«${sound}» — مين الحيوان ده؟`} onSay={() => api.say(r.target.en)} kids />
      <p className="mt-2 text-center font-kids text-[12px] font-bold text-ink-400">{locale === 'ar' ? 'دوس على الحيوان الصح' : 'Tap the right animal'}</p>
      <div className="mt-3 grid grid-cols-2 gap-3">
        {r.options.map((a) => (
          <button key={a.id} type="button" onClick={() => (a.id === r.target.id ? api.correct() : api.wrong())} className="rounded-2xl border-2 border-ink-200 bg-white py-5 text-center hover:border-grape-400 hover:bg-grape-50 active:scale-95">
            <span className="text-5xl" aria-hidden>{a.emoji}</span>
            <span className="mt-1 block font-kids text-[11px] font-bold text-ink-500">{a.en}</span>
          </button>
        ))}
      </div>
    </>
  );
}

/* 14 ── Story comprehension */
const STORY = {
  title: 'Coco and the Lost Key',
  titleAr: 'كوكو والمفتاح الضايع',
  text: `Coco the owl found a small gold key near the school gate. She looked around, but nobody was there.
She flew to the library and asked Mrs. Nour. “Is this your key?” she asked.
Mrs. Nour smiled. “No, Coco, but I know who lost it. Ahmed lost his locker key this morning.”
Coco flew to Ahmed’s class. Ahmed was very happy. “Thank you, Coco! I looked everywhere!”
Coco felt proud. Helping a friend is a great way to start the day.`,
  questions: [
    { q: 'What did Coco find?', qAr: 'كوكو لقت إيه؟', o: ['A gold key', 'A book', 'A pencil', 'A ball'], a: 0 },
    { q: 'Who lost the key?', qAr: 'مين اللي ضيّع المفتاح؟', o: ['Ahmed', 'Mrs. Nour', 'Coco', 'The teacher'], a: 0 },
    { q: 'How did Ahmed feel at the end?', qAr: 'أحمد حس بإيه في الآخر؟', o: ['Happy', 'Angry', 'Sleepy', 'Scared'], a: 0 },
    { q: 'What is the lesson of the story?', qAr: 'إيه الدرس من القصة؟', o: ['Helping friends feels good', 'Keys are gold', 'Owls can read', 'Schools are big'], a: 0 },
  ],
};

function StoryGame(api: GameApi) {
  const { locale } = useI18n();
  const [read, setRead] = useState(false);
  const qs = useMemo(() => STORY.questions.map((q, i) => ({ ...q, options: shuffleOptions(q.o, i * 17 + 5) })), []);
  const q = qs[api.round % qs.length];
  if (!read) {
    return (
      <>
        <Prompt en={STORY.title} ar={STORY.titleAr} kids />
        <div className="mt-3 rounded-xl bg-ink-50 p-3 text-[13px] leading-7 text-ink-800">
          {STORY.text.split('\n').map((l, i) => <p key={i} className={i > 0 ? 'mt-1.5' : ''}>{l}</p>)}
        </div>
        <div className="mt-3 text-center">
          <button type="button" onClick={() => api.say(STORY.text.slice(0, 240))} className="inline-flex items-center gap-1.5 rounded-full bg-royal-50 px-3 py-1.5 text-[11.5px] font-bold text-royal-700"><Volume2 className="h-3.5 w-3.5" aria-hidden /> {locale === 'ar' ? 'اسمع البداية' : 'Hear the start'}</button>
          <button type="button" onClick={() => setRead(true)} className="btn-kids ms-2 !px-4 !py-2 !text-[13px]">{locale === 'ar' ? 'جاوب الأسئلة' : 'Answer questions'}</button>
        </div>
      </>
    );
  }
  return (
    <>
      <Prompt en={q.q} ar={q.qAr} kids />
      <div className="mt-4 grid gap-2">
        {q.options.map((o) => (
          <button key={o} type="button" onClick={() => (o === q.o[q.a] ? api.correct() : api.wrong())} className="rounded-xl border-2 border-ink-200 bg-white px-3 py-2.5 text-start font-kids text-[13.5px] font-bold text-navy-900 hover:border-mint-400 hover:bg-mint-50">
            {o}
          </button>
        ))}
      </div>
    </>
  );
}

/* 15 ── Spelling bee */
function SpellingGame(api: GameApi) {
  const { locale } = useI18n();
  const pool = useMemo(() => words.filter((w) => w.en.length >= 3 && w.en.length <= 8 && /^[a-z]+$/i.test(w.en)), []);
  const rounds = useMemo(() => Array.from({ length: 8 }).map((_, i) => pool[(i * 43 + 7) % pool.length]), [pool]);
  const target = rounds[api.round % rounds.length];
  const [value, setValue] = useState('');
  useEffect(() => setValue(''), [api.round]);
  const [showHint, setShowHint] = useState(false);
  useEffect(() => setShowHint(false), [api.round]);

  return (
    <>
      <Prompt en="Listen and spell the word" ar="اسمع واكتب الكلمة صح" kids />
      <p className="mt-2 text-center text-4xl" aria-hidden>{target.emoji}</p>
      <div className="mt-3 text-center">
        <button type="button" onClick={() => api.say(target.en)} className="inline-flex items-center gap-2 rounded-full bg-royal-600 px-5 py-2.5 font-kids text-white active:scale-95"><Volume2 className="h-4 w-4" aria-hidden /> {locale === 'ar' ? 'اسمع تاني' : 'Play again'}</button>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!value.trim()) return;
          if (value.trim().toLowerCase() === target.en.toLowerCase()) api.correct();
          else api.wrong();
        }}
        className="mt-3 flex gap-2"
      >
        <input value={value} onChange={(e) => setValue(e.target.value)} className="input text-center font-kids !text-lg" dir="ltr" autoComplete="off" aria-label={locale === 'ar' ? 'اكتب الكلمة' : 'Spell the word'} />
        <button type="submit" className="btn-kids shrink-0"><Check className="h-4 w-4" aria-hidden /></button>
      </form>
      <div className="mt-2 flex items-center justify-center gap-3">
        <button type="button" onClick={() => setShowHint((s) => !s)} className="text-[11px] font-bold text-ink-400 underline">{locale === 'ar' ? 'مساعدة' : 'Hint'}</button>
        <span className="text-[11px] font-semibold text-ink-400" dir="rtl">{target.ar}</span>
      </div>
      {showHint && <p className="mt-1 text-center font-mono text-sm tracking-widest text-ink-500" dir="ltr">{target.en[0]}{'_'.repeat(Math.max(0, target.en.length - 2))}{target.en[target.en.length - 1]}</p>}
    </>
  );
}

/* 16 ── Say It! (speaking practice without a microphone) */
/**
 * Deliberately honest: the browser cannot score a child's pronunciation, and we
 * do not pretend otherwise. The loop is hear → repeat aloud → recognise the
 * matching meaning. That still builds the hear-say-meaning link, and it works on
 * a school Chromebook with no mic, no permission prompt and no recording.
 */
const SAY_IT_SENTENCES = [
  { en: 'I have a red ball.', ar: 'عندي كورة حمرا.', emoji: '🔴' },
  { en: 'She is my sister.', ar: 'دي أختي.', emoji: '👧' },
  { en: 'I like apples.', ar: 'بحب التفاح.', emoji: '🍎' },
  { en: 'The cat is sleeping.', ar: 'القطة نايمة.', emoji: '🐱' },
  { en: 'We go to school by bus.', ar: 'بنروح المدرسة بالباص.', emoji: '🚌' },
  { en: 'He is eating breakfast.', ar: 'هو بيفطر.', emoji: '🍳' },
  { en: 'My dog is very happy.', ar: 'كلبي مبسوط جدًا.', emoji: '🐶' },
  { en: 'It is raining today.', ar: 'الدنيا بتمطر النهاردة.', emoji: '🌧️' },
];

function SayItGame(api: GameApi) {
  const { locale } = useI18n();
  const rounds = useMemo(
    () =>
      Array.from({ length: 6 }).map((_, i) => {
        const seed = i * 29 + 3;
        const target = SAY_IT_SENTENCES[seed % SAY_IT_SENTENCES.length];
        const others = SAY_IT_SENTENCES.filter((x) => x.en !== target.en);
        const options = shuffleOptions(others, seed).slice(0, 3);
        return { target, options: shuffleOptions([target, ...options], seed + 1) };
      }),
    [],
  );
  const r = rounds[api.round % rounds.length];
  const [said, setSaid] = useState(false);
  useEffect(() => setSaid(false), [api.round]);

  return (
    <>
      <Prompt en="Listen, say it out loud, then pick the picture" ar="اسمع، قولها بصوت عالي، وبعدين اختار الصورة" kids />
      <div className="mt-3 flex flex-col items-center gap-2">
        <button
          type="button"
          onClick={() => {
            api.say(r.target.en);
            setSaid(true);
          }}
          className="inline-flex items-center gap-2 rounded-full bg-grape-600 px-6 py-3 font-kids text-lg text-white active:scale-95"
        >
          <Volume2 className="h-5 w-5" aria-hidden /> {locale === 'ar' ? 'اسمع الجملة' : 'Hear the sentence'}
        </button>
        <p className="text-center font-kids text-xl font-extrabold text-navy-950" dir="ltr">“{r.target.en}”</p>
        <p className="text-center font-kids text-[13px] font-bold text-ink-400">{r.target.ar}</p>
        {!said && (
          <p className="mt-1 rounded-full bg-sun-100 px-3 py-1 text-center text-[11px] font-bold text-sun-900">
            {locale === 'ar' ? 'ابدأ بالسماع الأول 👂' : 'Start by listening 👂'}
          </p>
        )}
      </div>

      {said ? (
        <>
          <p className="mt-4 text-center font-kids text-[13px] font-bold text-ink-500">
            {locale === 'ar' ? 'قولها بصوت عالي ٣ مرات، وبعدين اختار الصورة الصح:' : 'Say it aloud three times, then pick the matching picture:'}
          </p>
          <ChoiceGrid
            options={r.options.map((o) => ({ key: o.emoji, label: o.emoji, sub: locale === 'ar' ? o.ar : undefined }))}
            onPick={(k) => (k === r.target.emoji ? api.correct() : api.wrong())}
            cols={2}
          />
        </>
      ) : (
        <p className="mt-4 text-center text-[11.5px] text-ink-400">{locale === 'ar' ? 'الاختيارات هتظهر بعد ما تسمع.' : 'The picture choices appear after you listen.'}</p>
      )}

      <p className="mt-3 text-center text-[10px] leading-4 text-ink-300">
        {locale === 'ar'
          ? 'التطبيق مايقيسش نطقك — إنت اللي تحكم. اسمع نفسك وقارن بالجملة.'
          : 'We do not score your pronunciation — you judge it. Listen to yourself and compare with the model.'}
      </p>
    </>
  );
}

const ENGINES: Record<string, (api: GameApi) => React.ReactNode> = {
  'alphabet-order': AlphabetGame,
  'picture-match': PictureMatchGame,
  'word-match': WordMatchGame,
  memory: MemoryGame,
  'missing-letters': MissingLettersGame,
  'listen-choose': ListenChooseGame,
  'word-puzzle': WordPuzzleGame,
  'drag-drop': SortGame,
  'sentence-build': SentenceBuildGame,
  'vocab-challenge': VocabChallengeGame,
  'color-match': ColorGame,
  'number-count': NumberGame,
  'animal-match': AnimalGame,
  'story-comprehension': StoryGame,
  spelling: SpellingGame,
  'say-it': SayItGame,
};

const ROUNDS: Record<string, number> = {
  memory: 6,
  'sentence-build': 8,
  'vocab-challenge': 10,
  'story-comprehension': STORY.questions.length,
  'word-puzzle': 6,
  'animal-match': 6,
  'say-it': 6,
};

export function GameEngine({
  engine,
  slug,
  title,
  titleAr,
  emoji,
  instructionEn,
  instructionAr,
}: {
  engine: string;
  slug: string;
  title: string;
  titleAr: string;
  emoji: string;
  instructionEn: string;
  instructionAr: string;
}) {
  const Comp = ENGINES[engine];
  if (!Comp) {
    return <p className="p-8 text-center font-kids text-lg text-coral-700">This game engine is not available.</p>;
  }
  return (
    <GameShell slug={slug} title={title} titleAr={titleAr} emoji={emoji} totalRounds={ROUNDS[engine] ?? 8} instructionEn={instructionEn} instructionAr={instructionAr}>
      {Comp}
    </GameShell>
  );
}

export { kidsUnits };
