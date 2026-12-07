'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, CheckCircle2, Loader2, LogIn } from 'lucide-react';
import { useI18n } from '@/lib/locale-context';

export function EnrollButton({
  courseId,
  firstLessonId,
  enrolled,
  signedIn,
  kids,
}: {
  courseId: string;
  firstLessonId?: string;
  enrolled: boolean;
  signedIn: boolean;
  kids?: boolean;
}) {
  const { locale } = useI18n();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  if (!signedIn) {
    return (
      <div className="space-y-2">
        <a href={`/login?next=/courses`} className="btn-primary w-full !py-3">
          <LogIn className="h-4 w-4" aria-hidden /> {locale === 'ar' ? 'سجّل الدخول عشان تسجل' : 'Log in to enroll'}
        </a>
        <p className="text-center text-[11px] text-ink-400">
          {locale === 'ar' ? 'أو ' : 'Or '}
          <a href="/register" className="font-semibold text-royal-700 hover:underline">{locale === 'ar' ? 'اعمل حساب مجاني' : 'create a free account'}</a>
        </p>
      </div>
    );
  }

  const enroll = async () => {
    setBusy(true);
    setError('');
    try {
      const res = await fetch('/api/enroll', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courseId }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error === 'UNAUTHENTICATED' ? (locale === 'ar' ? 'سجّل الدخول الأول.' : 'Please log in first.') : data.error ?? 'Could not enroll.');
        return;
      }
      router.push(`/learn/${courseId}/${firstLessonId}`);
      router.refresh();
    } catch {
      setError(locale === 'ar' ? 'تعذر التسجيل. حاول تاني.' : 'Could not enroll. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  if (enrolled) {
    return (
      <a href={`/learn/${courseId}/${firstLessonId}`} className="btn-primary w-full !py-3">
        <CheckCircle2 className="h-4 w-4" aria-hidden /> {kids ? (locale === 'ar' ? 'كمّل اللعب' : 'Continue the adventure') : locale === 'ar' ? 'كمّل الدورة' : 'Continue course'}
        <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
      </a>
    );
  }

  return (
    <div>
      <button type="button" onClick={enroll} disabled={busy} className="btn-primary w-full !py-3">
        {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}
        {busy ? (locale === 'ar' ? 'بنسجلك…' : 'Enrolling…') : locale === 'ar' ? 'سجّل في الدورة مجانًا' : 'Enroll free'}
        {!busy && <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />}
      </button>
      {error && <p role="alert" className="mt-2 text-[11.5px] font-semibold text-coral-700">{error}</p>}
      <p className="mt-2 text-center text-[10.5px] text-ink-400">{locale === 'ar' ? 'التسجيل مجاني. تقدمك هيتحفظ على حسابك.' : 'Enrollment is free. Your progress is saved to your account.'}</p>
    </div>
  );
}
