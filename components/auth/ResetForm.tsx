'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { AlertCircle, ArrowRight, Loader2 } from 'lucide-react';
import { useI18n } from '@/lib/locale-context';

export function ResetForm({ token }: { token: string }) {
  const { locale, t } = useI18n();
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (!token) {
    return (
      <div className="space-y-3">
        <p className="rounded-xl bg-sun-50 px-3 py-2 text-[12.5px] text-sun-900">{locale === 'ar' ? 'الرابط مافيهوش توكن صالح. اطلب رابط جديد.' : 'This link has no valid token. Request a new one.'}</p>
        <Link href="/forgot-password" className="btn-primary w-full !py-2.5 !text-[12.5px]">{t('auth.forgotTitle')}</Link>
      </div>
    );
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (password !== confirm) {
      setError(locale === 'ar' ? 'كلمتا السر غير متطابقتين.' : 'The passwords do not match.');
      return;
    }
    setBusy(true);
    try {
      const res = await fetch('/api/auth/reset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? 'Reset failed.');
        return;
      }
      router.push('/login?reset=1');
      router.refresh();
    } catch {
      setError(locale === 'ar' ? 'تعذر الحفظ. حاول تاني.' : 'Could not save. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4" noValidate>
      <div>
        <label htmlFor="password" className="label">{locale === 'ar' ? 'كلمة السر الجديدة' : 'New password'}</label>
        <input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="input" autoComplete="new-password" dir="ltr" />
      </div>
      <div>
        <label htmlFor="confirm" className="label">{t('auth.confirmPassword')}</label>
        <input id="confirm" type="password" required value={confirm} onChange={(e) => setConfirm(e.target.value)} className="input" autoComplete="new-password" dir="ltr" />
      </div>
      {error && (
        <p role="alert" className="flex items-start gap-1.5 rounded-xl bg-coral-50 px-3 py-2 text-[12px] font-semibold text-coral-800">
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden /> {error}
        </p>
      )}
      <button type="submit" disabled={busy} className="btn-primary w-full !py-3">
        {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}
        {busy ? '…' : locale === 'ar' ? 'احفظ كلمة السر' : 'Save new password'}
        {!busy && <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />}
      </button>
    </form>
  );
}
