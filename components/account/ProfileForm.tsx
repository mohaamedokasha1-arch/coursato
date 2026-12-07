'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { useI18n } from '@/lib/locale-context';
import { cn } from '@/lib/utils';

const COLORS = ['royal', 'sun', 'grape', 'mint', 'sky', 'coral'] as const;

export function ProfileForm({
  initial,
}: {
  initial: { name: string; bio: string; goalMinutes: number; locale: 'en' | 'ar'; avatarColor: string; email: string };
}) {
  const { locale, t, setLocale } = useI18n();
  const router = useRouter();
  const [name, setName] = useState(initial.name);
  const [bio, setBio] = useState(initial.bio);
  const [goal, setGoal] = useState(initial.goalMinutes);
  const [prefLocale, setPrefLocale] = useState<'en' | 'ar'>(initial.locale);
  const [color, setColor] = useState(initial.avatarColor);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setMsg('');
    setError('');
    try {
      const res = await fetch('/api/account', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'profile', name, bio, goalMinutes: goal, locale: prefLocale, avatarColor: color }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? 'Could not save.');
        return;
      }
      if (prefLocale !== locale) setLocale(prefLocale);
      setMsg(data.message ?? t('common.saved'));
      router.refresh();
    } catch {
      setError(locale === 'ar' ? 'تعذر الحفظ. حاول تاني.' : 'Could not save. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={save} className="card p-5">
      <h2 className="text-[12px] font-extrabold uppercase tracking-wider text-ink-400">{locale === 'ar' ? 'بياناتك' : 'Your details'}</h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="p-name" className="label">{t('auth.name')}</label>
          <input id="p-name" value={name} onChange={(e) => setName(e.target.value)} className="input" required minLength={2} maxLength={80} />
        </div>
        <div>
          <label htmlFor="p-email" className="label">{t('auth.email')}</label>
          <input id="p-email" value={initial.email} readOnly disabled className="input bg-ink-50 text-ink-500" dir="ltr" />
          <p className="mt-0.5 text-[10px] text-ink-400">{locale === 'ar' ? 'الإيميل مابيتغيرش من هنا لحماية الحساب.' : 'Email changes are disabled here to protect the account.'}</p>
        </div>
      </div>

      <div className="mt-3">
        <label htmlFor="p-bio" className="label">{locale === 'ar' ? 'نبذة قصيرة (اختياري)' : 'Short bio (optional)'}</label>
        <textarea id="p-bio" value={bio} onChange={(e) => setBio(e.target.value)} maxLength={280} rows={2} className="input" placeholder={locale === 'ar' ? 'مثال: مهندسة بتتعلم إنجليزي للشغل.' : 'e.g. Engineer learning English for work.'} />
        <p className="mt-0.5 text-end text-[10px] text-ink-400">{bio.length}/280</p>
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="p-goal" className="label">{locale === 'ar' ? 'هدف يومي (دقايق)' : 'Daily goal (minutes)'}</label>
          <select id="p-goal" value={goal} onChange={(e) => setGoal(Number(e.target.value))} className="input">
            {[10, 15, 20, 30, 45, 60].map((m) => (
              <option key={m} value={m}>{m} {locale === 'ar' ? 'دقيقة' : 'minutes'}</option>
            ))}
          </select>
        </div>
        <div>
          <span className="label">{locale === 'ar' ? 'لغة الواجهة' : 'Interface language'}</span>
          <div className="flex gap-1.5">
            {(['en', 'ar'] as const).map((l) => (
              <button key={l} type="button" onClick={() => setPrefLocale(l)} aria-pressed={prefLocale === l} className={cn('flex-1 rounded-xl border-2 py-2 text-[12px] font-bold', prefLocale === l ? 'border-royal-500 bg-royal-50 text-royal-800' : 'border-ink-200 text-ink-500')}>
                {l === 'en' ? 'English' : 'العربية'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-3">
        <span className="label">{locale === 'ar' ? 'لون الأفاتار' : 'Avatar colour'}</span>
        <div className="flex gap-2">
          {COLORS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setColor(c)}
              aria-label={c}
              aria-pressed={color === c}
              className={cn(
                'h-7 w-7 rounded-full ring-offset-2',
                c === 'royal' ? 'bg-royal-600' : c === 'sun' ? 'bg-sun-400' : c === 'grape' ? 'bg-grape-500' : c === 'mint' ? 'bg-mint-500' : c === 'sky' ? 'bg-sky-500' : 'bg-coral-500',
                color === c ? 'ring-2 ring-navy-900' : '',
              )}
            />
          ))}
        </div>
      </div>

      {msg && <p role="status" className="mt-3 flex items-center gap-1.5 text-[11.5px] font-semibold text-mint-700"><CheckCircle2 className="h-3.5 w-3.5" aria-hidden /> {msg}</p>}
      {error && <p role="alert" className="mt-3 text-[11.5px] font-semibold text-coral-700">{error}</p>}
      <button type="submit" disabled={busy} className="btn-primary mt-4 !py-2.5 !text-[12.5px]">
        {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null} {t('common.save')}
      </button>
    </form>
  );
}
