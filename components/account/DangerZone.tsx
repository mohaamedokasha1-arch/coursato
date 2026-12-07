'use client';

import { useState } from 'react';
import { AlertTriangle, Loader2 } from 'lucide-react';
import { useI18n } from '@/lib/locale-context';

export function DangerZone({ title, text, deleteLabel }: { title: string; text: string; deleteLabel: string }) {
  const { locale } = useI18n();
  const [confirming, setConfirming] = useState(false);
  const [reason, setReason] = useState('');
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const submit = async () => {
    setBusy(true);
    setError('');
    try {
      // A typed request that carries the *real* session identity, so the admin
      // console shows who asked rather than a placeholder address.
      const res = await fetch('/api/account', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'delete-request', reason: reason.trim() }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error ?? 'Could not submit the request.');
        return;
      }
      setSent(true);
    } catch {
      setError(locale === 'ar' ? 'تعذر الإرسال.' : 'Could not send the request.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="rounded-2xl border border-coral-200 bg-coral-50/40 p-5">
      <h2 className="flex items-center gap-1.5 text-[12px] font-extrabold uppercase tracking-wider text-coral-700"><AlertTriangle className="h-4 w-4" aria-hidden /> {title}</h2>
      <p className="mt-2 text-[12px] leading-5 text-coral-800">{text}</p>
      {sent ? (
        <p role="status" className="mt-3 rounded-xl bg-white px-3 py-2 text-[12px] font-semibold text-mint-700">{locale === 'ar' ? 'طلبك وصل. الأدمن هيتواصل معاك.' : 'Your request was received. The admin will follow up.'}</p>
      ) : confirming ? (
        <div className="mt-3 space-y-2">
          <label htmlFor="reason" className="text-[11px] font-bold text-coral-800">{locale === 'ar' ? 'سبب الحذف (اختياري)' : 'Reason (optional)'}</label>
          <input id="reason" value={reason} onChange={(e) => setReason(e.target.value)} maxLength={200} className="input !bg-white" />
          {error && <p role="alert" className="text-[11px] font-semibold text-coral-800">{error}</p>}
          <div className="flex gap-2">
            <button type="button" onClick={submit} disabled={busy} className="rounded-lg bg-coral-600 px-3 py-1.5 text-[11.5px] font-bold text-white hover:bg-coral-700">
              {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden /> : null} {locale === 'ar' ? 'أرسل الطلب' : 'Send request'}
            </button>
            <button type="button" onClick={() => setConfirming(false)} className="rounded-lg border border-coral-300 px-3 py-1.5 text-[11.5px] font-bold text-coral-800">{locale === 'ar' ? 'إلغاء' : 'Cancel'}</button>
          </div>
        </div>
      ) : (
        <button type="button" onClick={() => setConfirming(true)} className="mt-3 rounded-lg border border-coral-300 bg-white px-3 py-1.5 text-[11.5px] font-bold text-coral-700 hover:bg-coral-50">
          {deleteLabel}
        </button>
      )}
    </section>
  );
}
