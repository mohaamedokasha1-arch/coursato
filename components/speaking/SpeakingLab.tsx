'use client';

import { useEffect, useRef, useState } from 'react';
import { Circle, Download, Mic, MicOff, Play, Square, Volume2 } from 'lucide-react';
import { useI18n } from '@/lib/locale-context';
import { cn } from '@/lib/utils';

type RecState = 'idle' | 'requesting' | 'recording' | 'recorded' | 'denied' | 'unsupported';

function speak(text: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-GB';
    u.rate = 0.9;
    window.speechSynthesis.speak(u);
  } catch {
    /* ignore */
  }
}

const RUBRIC = [
  { en: 'All words are clear and easy to understand.', ar: 'كل الكلمات واضحة وسهل تفهمها.', },
  { en: 'I finished the sentence without stopping to translate.', ar: 'خلصت الجملة من غير ما أوقف أترجم.', },
  { en: 'My intonation went up/down naturally (question vs statement).', ar: 'نبرتي طلعت/نزلت طبيعي (سؤال مقابل جملة خبرية).', },
  { en: 'I stressed the important words, not every word equally.', ar: 'شدّدت على الكلمات المهمة مش كل كلمة بنفس القوة.', },
  { en: 'I linked words smoothly instead of saying them one by one.', ar: 'وصلت الكلمات بسلاسة بدل ما أقولهم واحد واحد.', },
];

export function SpeakingLab({ drills }: { drills: string[] }) {
  const { locale } = useI18n();
  const [current, setCurrent] = useState(0);
  const [state, setState] = useState<RecState>('idle');
  const [url, setUrl] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [seconds, setSeconds] = useState(0);
  const [checked, setChecked] = useState<boolean[]>(Array(RUBRIC.length).fill(false));
  const mediaRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      streamRef.current?.getTracks().forEach((t) => t.stop());
      if (url) URL.revokeObjectURL(url);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const start = async () => {
    setError('');
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setState('unsupported');
      return;
    }
    setState('requesting');
    try {
      // Explicit permission request — the browser shows its own prompt.
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      chunksRef.current = [];
      const rec = new MediaRecorder(stream);
      rec.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      rec.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: chunksRef.current[0]?.type || 'audio/webm' });
        if (url) URL.revokeObjectURL(url);
        setUrl(URL.createObjectURL(blob));
        setState('recorded');
        stream.getTracks().forEach((t) => t.stop());
      };
      rec.start();
      mediaRef.current = rec;
      setState('recording');
      setSeconds(0);
      timerRef.current = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    } catch {
      setState('denied');
      setError(locale === 'ar' ? 'تم رفض إذن الميكروفون أو الجهاز غير متاح. تقدر تكمل بالسماع والتكرار من غير تسجيل.' : 'Microphone permission was denied or no device is available. You can continue with listening and shadowing without recording.');
    }
  };

  const stop = () => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    try {
      mediaRef.current?.stop();
    } catch {
      /* ignore */
    }
    if (state === 'recording') setState('recorded');
  };

  const sentence = drills[current];
  const checkedCount = checked.filter(Boolean).length;

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="rounded-3xl border border-ink-200 bg-white p-5 shadow-card">
        <div className="flex items-center justify-between">
          <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-ink-400">
            {locale === 'ar' ? 'جملة' : 'Sentence'} {current + 1}/{drills.length}
          </p>
          <button type="button" onClick={() => speak(sentence)} className="inline-flex items-center gap-1.5 rounded-full bg-royal-50 px-3 py-1.5 text-[11.5px] font-bold text-royal-700 hover:bg-royal-100">
            <Volume2 className="h-3.5 w-3.5" aria-hidden /> {locale === 'ar' ? 'اسمع النموذج' : 'Hear the model'}
          </button>
        </div>
        <p className="mt-3 rounded-2xl bg-ink-50 p-4 text-[17px] font-semibold leading-8 text-navy-950">{sentence}</p>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {state === 'recording' ? (
            <button type="button" onClick={stop} className="btn-primary !bg-coral-600 !py-2.5 !text-[13px] hover:!bg-coral-700">
              <Square className="h-4 w-4" aria-hidden /> {locale === 'ar' ? 'إيقاف التسجيل' : 'Stop recording'} · {String(Math.floor(seconds / 60)).padStart(2, '0')}:{String(seconds % 60).padStart(2, '0')}
            </button>
          ) : (
            <button type="button" onClick={start} className="btn-primary !py-2.5 !text-[13px]" disabled={state === 'requesting'}>
              <Mic className="h-4 w-4" aria-hidden /> {state === 'requesting' ? (locale === 'ar' ? 'بنطلب الإذن…' : 'Requesting permission…') : locale === 'ar' ? 'سجّل صوتك' : 'Record my voice'}
            </button>
          )}
          {state === 'recording' && (
            <span className="inline-flex items-center gap-1.5 text-[11.5px] font-bold text-coral-600">
              <Circle className="h-2.5 w-2.5 animate-pulse fill-current" aria-hidden /> {locale === 'ar' ? 'بنسجل' : 'Recording'}
            </span>
          )}
          <button type="button" onClick={() => { setCurrent((c) => (c + 1) % drills.length); setChecked(Array(RUBRIC.length).fill(false)); }} className="btn-secondary !py-2.5 !text-[12.5px]">
            {locale === 'ar' ? 'الجملة التالية' : 'Next sentence'}
          </button>
        </div>

        {(state === 'denied' || state === 'unsupported') && (
          <p role="alert" className="mt-3 flex items-start gap-1.5 rounded-xl bg-sun-50 px-3 py-2 text-[11.5px] leading-5 text-sun-900">
            <MicOff className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
            {state === 'unsupported'
              ? locale === 'ar'
                ? 'المتصفح ده مابيدعمش التسجيل. استخدم زر «اسمع النموذج» وكرر بصوت عالي.'
                : 'This browser does not support recording. Use “Hear the model” and repeat aloud.'
              : error}
          </p>
        )}

        {url && (
          <div className="mt-4 rounded-2xl border border-mint-200 bg-mint-50/40 p-3">
            <p className="mb-2 flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-mint-800">
              <Play className="h-3.5 w-3.5" aria-hidden /> {locale === 'ar' ? 'تسجيلك' : 'Your recording'}
            </p>
            <audio controls src={url} className="w-full" />
            <a href={url} download={`courseno-speaking-${current + 1}.webm`} className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-mint-800 hover:underline">
              <Download className="h-3 w-3" aria-hidden /> {locale === 'ar' ? 'حمّل التسجيل' : 'Download recording'}
            </a>
            <p className="mt-1 text-[10.5px] text-ink-500">{locale === 'ar' ? 'التسجيل ده محلي على جهازك ومابيترفعش لأي سيرفر.' : 'This recording stays on your device and is never uploaded.'}</p>
          </div>
        )}
      </div>

      <aside className="space-y-4">
        <div className="card p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-[11px] font-extrabold uppercase tracking-wider text-ink-400">{locale === 'ar' ? 'قيّم نفسك' : 'Self-assess'}</h2>
            <span className="badge bg-ink-100 text-ink-600">{checkedCount}/{RUBRIC.length}</span>
          </div>
          <ul className="mt-3 space-y-2">
            {RUBRIC.map((r, i) => (
              <li key={i}>
                <label className="flex cursor-pointer items-start gap-2 text-[12px] leading-5 text-ink-700">
                  <input type="checkbox" checked={checked[i]} onChange={(e) => setChecked((prev) => prev.map((v, j) => (j === i ? e.target.checked : v)))} className="mt-0.5 h-3.5 w-3.5 rounded border-ink-300 text-mint-600" />
                  <span className={checked[i] ? 'line-through decoration-ink-300' : ''}>{locale === 'ar' ? r.ar : r.en}</span>
                </label>
              </li>
            ))}
          </ul>
          {checkedCount === RUBRIC.length && (
            <p className={cn('mt-3 rounded-xl px-3 py-2 text-[11.5px] font-semibold', 'bg-mint-50 text-mint-800')}>
              {locale === 'ar' ? 'ممتاز! جرّب الجملة الجاية.' : 'Excellent — try the next sentence.'}
            </p>
          )}
        </div>
        <div className="rounded-2xl border border-ink-200 bg-ink-50/60 p-4">
          <h2 className="text-[11px] font-extrabold uppercase tracking-wider text-ink-400">{locale === 'ar' ? 'ملاحظة الخصوصية' : 'Privacy'}</h2>
          <p className="mt-1.5 text-[11.5px] leading-5 text-ink-500">
            {locale === 'ar'
              ? 'إحنا بنطلب إذن الميكروفون صراحةً ومابنستخدمش الصوت للمراقبة. الصوت بيفضل جوه المتصفح.'
              : 'We ask for microphone permission explicitly and do not use audio for monitoring. Audio stays inside your browser.'}
          </p>
        </div>
      </aside>
    </div>
  );
}
