'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AlertCircle, ArrowRight, Eye, EyeOff, Loader2 } from 'lucide-react';
import { useI18n } from '@/lib/locale-context';

type DemoRole = 'student' | 'parent' | 'instructor' | 'admin' | 'kid';

const DEMO: { role: DemoRole; labelEn: string; labelAr: string }[] = [
  { role: 'student', labelEn: 'Student', labelAr: 'طالب' },
  { role: 'kid', labelEn: 'Kid', labelAr: 'طفل' },
  { role: 'parent', labelEn: 'Parent', labelAr: 'ولي أمر' },
  { role: 'instructor', labelEn: 'Instructor', labelAr: 'مدرب' },
  { role: 'admin', labelEn: 'Admin', labelAr: 'أدمن' },
];

const SHOW_DEMO = process.env.NODE_ENV !== 'production';

export function LoginForm({ next }: { next?: string }) {
  const { locale, t } = useI18n();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [demoBusy, setDemoBusy] = useState<DemoRole | null>(null);

  const go = (to: string) => {
    router.push(to);
    router.refresh();
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? 'Login failed.');
        return;
      }
      go(next && next.startsWith('/') ? next : data.redirect);
    } catch {
      setError(locale === 'ar' ? 'تعذر الاتصال بالسيرفر. حاول تاني.' : 'Could not reach the server. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const demo = async (role: DemoRole) => {
    setError('');
    setDemoBusy(role);
    try {
      const res = await fetch('/api/auth/demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? 'Demo unavailable.');
        return;
      }
      go(data.redirect);
    } catch {
      setError(locale === 'ar' ? 'تعذر دخول الديمو. حاول تاني.' : 'Could not enter demo mode. Please try again.');
    } finally {
      setDemoBusy(null);
    }
  };

  return (
    <>
      <form onSubmit={submit} className="space-y-4" noValidate>
        <div>
          <label htmlFor="email" className="label">{t('auth.email')}</label>
          <input id="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="input" placeholder="you@example.com" dir="ltr" />
        </div>
        <div>
          <div className="flex items-center justify-between">
            <label htmlFor="password" className="label">{t('auth.password')}</label>
            <a href="/forgot-password" className="mb-3 text-[11.5px] font-bold text-royal-700 hover:underline">{t('auth.forgot')}</a>
          </div>
          <div className="relative">
            <input id="password" type={show ? 'text' : 'password'} autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} className="input pe-11" dir="ltr" />
            <button type="button" onClick={() => setShow((s) => !s)} className="absolute end-2 top-1/2 -translate-y-1/2 rounded-lg p-2 text-ink-400 hover:bg-ink-100 hover:text-ink-600" aria-label={show ? 'Hide password' : 'Show password'}>
              {show ? <EyeOff className="h-4 w-4" aria-hidden /> : <Eye className="h-4 w-4" aria-hidden />}
            </button>
          </div>
        </div>
        {error && (
          <p role="alert" className="flex items-start gap-1.5 rounded-xl bg-coral-50 px-3 py-2 text-[12px] font-semibold text-coral-800">
            <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden /> {error}
          </p>
        )}
        <button type="submit" disabled={busy} className="btn-primary w-full !py-3">
          {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}
          {busy ? (locale === 'ar' ? 'بنحاول ندخلك…' : 'Signing in…') : t('auth.loginNow')}
          {!busy && <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />}
        </button>
      </form>

      {SHOW_DEMO && (
        <>
      <div className="my-5 flex items-center gap-3">
        <span className="h-px flex-1 bg-ink-100" aria-hidden />
        <span className="text-[10.5px] font-extrabold uppercase tracking-wider text-ink-400">{t('auth.orDemo')}</span>
        <span className="h-px flex-1 bg-ink-100" aria-hidden />
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {DEMO.map((d) => (
          <button
            key={d.role}
            type="button"
            onClick={() => demo(d.role)}
            disabled={demoBusy !== null}
            className="rounded-xl border border-ink-200 bg-white px-2.5 py-2 text-[11.5px] font-bold text-navy-900 transition hover:border-royal-300 hover:bg-royal-50/40 disabled:opacity-50"
          >
            {demoBusy === d.role ? <Loader2 className="mx-auto h-3.5 w-3.5 animate-spin" aria-hidden /> : locale === 'ar' ? d.labelAr : d.labelEn}
          </button>
        ))}
      </div>
      <p className="mt-3 text-[10.5px] leading-4 text-ink-400">{t('auth.demoNote')}</p>
        </>
      )}
    </>
  );
}
