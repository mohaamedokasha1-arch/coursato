'use client';

import { useEffect, useState } from 'react';
import { Eye, EyeOff, Pause, Play, RotateCcw, Volume2 } from 'lucide-react';
import type { ListeningTrack } from '@/lib/types';
import { useI18n } from '@/lib/locale-context';
import { cn } from '@/lib/utils';

type Props = {
  track: Pick<ListeningTrack, 'title' | 'titleAr' | 'lines' | 'transcriptNote' | 'kind'>;
  hideTranscript?: boolean;
};

export function ListeningPlayer({ track, hideTranscript = false }: Props) {
  const { locale } = useI18n();
  const [supported, setSupported] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [showTranscript, setShowTranscript] = useState(!hideTranscript);
  const [rate, setRate] = useState(0.9);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [voiceName, setVoiceName] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!('speechSynthesis' in window)) {
      setSupported(false);
      return;
    }
    const load = () => {
      const v = window.speechSynthesis.getVoices().filter((x) => /^en/i.test(x.lang));
      setVoices(v);
      if (v.length && !voiceName) setVoiceName(v[0].name);
    };
    load();
    window.speechSynthesis.addEventListener('voiceschanged', load);
    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', load);
      try {
        window.speechSynthesis.cancel();
      } catch {
        /* ignore */
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const play = () => {
    if (!('speechSynthesis' in window)) {
      setSupported(false);
      return;
    }
    try {
      window.speechSynthesis.cancel();
      setError('');
      const selected = voices.find((v) => v.name === voiceName);
      track.lines.forEach((line) => {
        const u = new SpeechSynthesisUtterance(`${line.speaker === 'Narrator' || line.speaker === 'Announcement' || line.speaker === 'Dictation' ? '' : line.speaker + ' says: '}${line.text}`);
        u.lang = selected?.lang ?? 'en-GB';
        if (selected) u.voice = selected;
        u.rate = rate;
        u.onerror = () => setError(locale === 'ar' ? 'تعذر تشغيل الصوت على الجهاز ده.' : 'Audio could not play on this device.');
        u.onend = () => {
          window.speechSynthesis.paused;
        };
        window.speechSynthesis.speak(u);
      });
      setPlaying(true);
      const total = track.lines.reduce((a, l) => a + l.text.split(' ').length, 0);
      const estimate = Math.max(4000, (total / 2.6 / rate) * 1000);
      window.setTimeout(() => setPlaying(false), estimate);
    } catch {
      setError(locale === 'ar' ? 'تعذر تشغيل الصوت.' : 'Audio playback failed.');
    }
  };

  const stop = () => {
    try {
      window.speechSynthesis.cancel();
    } catch {
      /* ignore */
    }
    setPlaying(false);
  };

  const speakLine = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-GB';
      u.rate = rate;
      const selected = voices.find((v) => v.name === voiceName);
      if (selected) u.voice = selected;
      window.speechSynthesis.speak(u);
    } catch {
      setError('Audio unavailable');
    }
  };

  return (
    <div className="rounded-2xl border border-ink-200 bg-white p-4 shadow-card sm:p-5">
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={playing ? stop : play} className="btn-primary !py-2.5 !text-[13px]" disabled={!supported}>
          {playing ? <Pause className="h-4 w-4" aria-hidden /> : <Play className="h-4 w-4" aria-hidden />}
          {playing ? (locale === 'ar' ? 'إيقاف' : 'Stop') : locale === 'ar' ? 'شغّل المقطع' : 'Play track'}
        </button>
        <button type="button" onClick={stop} className="btn-secondary !py-2.5 !text-[12.5px]" aria-label={locale === 'ar' ? 'إعادة' : 'Reset'}>
          <RotateCcw className="h-3.5 w-3.5" aria-hidden />
        </button>
        <label className="flex items-center gap-2 text-[11.5px] font-semibold text-ink-500">
          {locale === 'ar' ? 'السرعة' : 'Speed'}
          <select value={rate} onChange={(e) => setRate(Number(e.target.value))} className="rounded-lg border border-ink-200 bg-ink-50 px-2 py-1 text-[11.5px] font-semibold">
            <option value={0.7}>0.7×</option>
            <option value={0.9}>0.9×</option>
            <option value={1}>1×</option>
            <option value={1.2}>1.2×</option>
          </select>
        </label>
        {voices.length > 0 && (
          <label className="flex min-w-0 items-center gap-2 text-[11.5px] font-semibold text-ink-500">
            <span className="shrink-0">{locale === 'ar' ? 'الصوت' : 'Voice'}</span>
            <select value={voiceName} onChange={(e) => setVoiceName(e.target.value)} className="max-w-[180px] rounded-lg border border-ink-200 bg-ink-50 px-2 py-1 text-[11.5px] font-semibold">
              {voices.map((v) => (
                <option key={v.name} value={v.name}>{v.name} ({v.lang})</option>
              ))}
            </select>
          </label>
        )}
        <button type="button" onClick={() => setShowTranscript((s) => !s)} className="ms-auto inline-flex items-center gap-1.5 rounded-lg border border-ink-200 px-2.5 py-1.5 text-[11px] font-bold text-ink-600 hover:bg-ink-50">
          {showTranscript ? <EyeOff className="h-3.5 w-3.5" aria-hidden /> : <Eye className="h-3.5 w-3.5" aria-hidden />}
          {showTranscript ? (locale === 'ar' ? 'إخفاء النص' : 'Hide transcript') : locale === 'ar' ? 'إظهار النص' : 'Show transcript'}
        </button>
      </div>

      {!supported && (
        <p role="status" className="mt-3 rounded-xl bg-sun-50 px-3 py-2 text-[12px] font-medium text-sun-900">
          {locale === 'ar' ? 'المتصفح ده مابيدعمش تشغيل الصوت. النص الكامل متاح تحت.' : 'This browser does not support speech playback. The full transcript is available below.'}
        </p>
      )}
      {error && <p role="alert" className="mt-3 text-[12px] font-semibold text-coral-600">{error}</p>}
      {track.transcriptNote && <p className="mt-2 text-[11px] text-ink-400">{track.transcriptNote}</p>}

      {showTranscript && (
        <ol className="mt-4 space-y-2">
          {track.lines.map((l, i) => (
            <li key={i} className="flex items-start gap-2.5 rounded-xl bg-ink-50/70 px-3 py-2">
              <button type="button" onClick={() => speakLine(l.text)} className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white text-royal-600 ring-1 ring-ink-200 hover:bg-royal-50" aria-label={`${locale === 'ar' ? 'اسمع السطر' : 'Play line'} ${i + 1}`}>
                <Volume2 className="h-3.5 w-3.5" aria-hidden />
              </button>
              <div className="min-w-0">
                <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-ink-400">{l.speaker}</p>
                <p className={cn('text-[13px] font-medium text-navy-900')}>{l.text}</p>
                <p dir="rtl" className="font-arabic text-[11.5px] text-ink-500">{l.textAr}</p>
              </div>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
