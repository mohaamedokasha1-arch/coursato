'use client';

import { useEffect, useState } from 'react';
import { Search, ShieldCheck, ShieldX, Loader2 } from 'lucide-react';
import type { Certificate } from '@/lib/types';
import { useI18n } from '@/lib/locale-context';
import { formatDate, levelLabel } from '@/lib/utils';

export function VerifyPanel({ initialId, initialCert }: { initialId?: string; initialCert?: Certificate | null }) {
  const { locale } = useI18n();
  const [id, setId] = useState(initialId ?? '');
  const [busy, setBusy] = useState(false);
  const [checked, setChecked] = useState(Boolean(initialId));
  const [cert, setCert] = useState<Certificate | null>(initialCert ?? null);
  const [error, setError] = useState('');

  const run = async (value: string) => {
    const clean = value.trim().toUpperCase();
    if (!clean) return;
    setBusy(true);
    setError('');
    try {
      const res = await fetch(`/api/verify?verifyId=${encodeURIComponent(clean)}`);
      const data = await res.json();
      setCert(data.certificate ?? null);
    } catch {
      setError(locale === 'ar' ? 'تعذر الاتصال. حاول تاني.' : 'Could not connect. Try again.');
      setCert(null);
    } finally {
      setChecked(true);
      setBusy(false);
    }
  };

  useEffect(() => {
    if (initialId && !initialCert) void run(initialId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="mx-auto max-w-xl">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void run(id);
        }}
        className="flex gap-2"
        role="search"
      >
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" aria-hidden />
          <input
            value={id}
            onChange={(e) => setId(e.target.value)}
            placeholder={locale === 'ar' ? 'مثال: CRT-1234-AB12CD' : 'e.g. CRT-1234-AB12CD'}
            aria-label={locale === 'ar' ? 'رقم الشهادة' : 'Certificate ID'}
            className="input ps-9 font-mono !text-[13px] uppercase"
            dir="ltr"
          />
        </div>
        <button type="submit" disabled={busy || !id.trim()} className="btn-primary shrink-0 !py-2.5 !text-[12.5px]">
          {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}
          {locale === 'ar' ? 'تحقق' : 'Verify'}
        </button>
      </form>

      {error && <p className="mt-3 text-[12px] font-semibold text-coral-700" role="alert">{error}</p>}

      {checked && !busy && cert && (
        <div className="mt-5 rounded-2xl border-2 border-mint-300 bg-gradient-to-br from-mint-50 to-white p-5" role="status">
          <p className="flex items-center gap-2 text-[13px] font-extrabold text-mint-800"><ShieldCheck className="h-5 w-5" aria-hidden /> {locale === 'ar' ? 'شهادة صحيحة' : 'Valid certificate'}</p>
          <dl className="mt-3 grid gap-2 text-[12.5px]">
            <div className="flex justify-between gap-3 border-b border-mint-100 pb-1.5"><dt className="text-ink-500">{locale === 'ar' ? 'الاسم' : 'Holder'}</dt><dd className="font-bold text-navy-950">{cert.studentName}</dd></div>
            <div className="flex justify-between gap-3 border-b border-mint-100 pb-1.5"><dt className="text-ink-500">{locale === 'ar' ? 'الدورة' : 'Course'}</dt><dd className="text-end font-bold text-navy-950">{cert.courseTitle}</dd></div>
            <div className="flex justify-between gap-3 border-b border-mint-100 pb-1.5"><dt className="text-ink-500">{locale === 'ar' ? 'المستوى' : 'Level'}</dt><dd className="font-bold text-navy-950">{levelLabel(cert.level, locale)}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-ink-500">{locale === 'ar' ? 'تاريخ الإصدار' : 'Issued'}</dt><dd className="font-bold text-navy-950">{formatDate(cert.issuedAt, locale)}</dd></div>
          </dl>
        </div>
      )}

      {checked && !busy && !cert && (
        <div className="mt-5 rounded-2xl border border-coral-200 bg-coral-50/60 p-5" role="status">
          <p className="flex items-center gap-2 text-[13px] font-extrabold text-coral-800"><ShieldX className="h-5 w-5" aria-hidden /> {locale === 'ar' ? 'مفيش شهادة بالرقم ده' : 'No certificate found'}</p>
          <p className="mt-1 text-[11.5px] leading-5 text-coral-700">
            {locale === 'ar' ? 'اتأكد من كتابة الرقم بالحروف الكبيرة من غير مسافات. لو المشكلة مستمرة كلم الدعم.' : 'Check the ID for typos. IDs are uppercase without spaces. If the problem continues, contact support.'}
          </p>
        </div>
      )}
    </div>
  );
}
