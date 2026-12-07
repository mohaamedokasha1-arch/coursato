'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import { useI18n } from '@/lib/locale-context';

export function ForgotForm() {
  const { locale, t } = useI18n();
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<{ message: string; link?: string } | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const res = await fetch('/api/auth/forgot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? 'Request failed.');
        return;
      }
      setResult({ message: data.message, link: data.link });
    } catch {
      setError(locale === 'ar' ? 'تعذر الاتصال. حاول تاني.' : 'Could not connect. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  if (result) {
    return (
      <div className="space-y-3">
        <p className="flex items-start gap-2 rounded-xl bg-mint-50 px-3 py-2.5 text-[12.5px] leading-5 text-mint-900">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          {locale === 'ar' ? 'لو الحساب موجود، تم إنشاء رابط استرجاع.' : 'If an account exists for that email, a reset link has been created.'}
        </p>
        {result.link ? (
          <div className="rounded-xl border border-royal-200 bg-royal-50/60 p-3">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-royal-700">{locale === 'ar' ? 'رابطك (وضع الديمو المحلي)' : 'Your link (local demo mode)'}</p>
            <p className="mt-1 text-[11px] leading-4 text-ink-500">
              {locale === 'ar' ? 'مفيش خدمة إيميل مربوطة، فبنعرض الرابط هنا بدل ما ندّعي إننا بعتناه.' : 'No email provider is connected, so the link is shown here instead of pretending an email was sent.'}
            </p>
            <Link href={result.link} className="mt-2 inline-flex items-center gap-1 break-all text-[12px] font-bold text-royal-700 hover:underline">
              {result.link} <ArrowRight className="h-3 w-3 shrink-0 rtl:rotate-180" aria-hidden />
            </Link>
          </div>
        ) : (
          <p className="text-[12px] text-ink-500">{result.message}</p>
        )}
        <Link href="/login" className="btn-secondary w-full !py-2.5 !text-[12.5px]">{t('auth.loginTitle')}</Link>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4" noValidate>
      <div>
        <label htmlFor="email" className="label">{t('auth.email')}</label>
        <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="input" dir="ltr" placeholder="you@example.com" />
      </div>
      {error && (
        <p role="alert" className="flex items-start gap-1.5 rounded-xl bg-coral-50 px-3 py-2 text-[12px] font-semibold text-coral-800">
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden /> {error}
        </p>
      )}
      <button type="submit" disabled={busy} className="btn-primary w-full !py-3">
        {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}
        {busy ? '…' : locale === 'ar' ? 'أنشئ رابط استرجاع' : 'Create reset link'}
      </button>
      <p className="text-[10.5px] leading-4 text-ink-400">
        {locale === 'ar' ? 'الرابط صالح لمدة ٣٠ دقيقة ومستخدم مرة واحدة.' : 'The link is valid for 30 minutes and can be used once.'}
      </p>
    </form>
  );
}
