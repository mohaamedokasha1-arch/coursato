'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AlertCircle, ArrowRight, Check, Eye, EyeOff, Loader2 } from 'lucide-react';
import { useI18n } from '@/lib/locale-context';
import { cn } from '@/lib/utils';

type Role = 'student' | 'parent' | 'instructor';

export function RegisterForm() {
  const { locale, t } = useI18n();
  const router = useRouter();
  const [role, setRole] = useState<Role>('student');
  const [audience, setAudience] = useState<'adults' | 'kids'>('adults');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [childName, setChildName] = useState('');
  const [childAge, setChildAge] = useState('');
  const [consent, setConsent] = useState(false);
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const isKidAccount = role === 'student' && audience === 'kids';
  const needsChild = role === 'parent' || isKidAccount;

  const rules = [
    { ok: password.length >= 8, label: locale === 'ar' ? '٨ حروف على الأقل' : 'At least 8 characters' },
    { ok: /[A-Za-z]/.test(password) && /\d/.test(password), label: locale === 'ar' ? 'حروف وأرقام' : 'Letters and numbers' },
    { ok: password.length > 0 && password === confirm, label: locale === 'ar' ? 'التأكيد متطابق' : 'Passwords match' },
  ];

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (password !== confirm) {
      setError(locale === 'ar' ? 'كلمتا السر غير متطابقتين.' : 'The passwords do not match.');
      return;
    }
    if (needsChild && !consent) {
      setError(locale === 'ar' ? 'لازم تأكد أنك ولي الأمر وتوافق على الشروط.' : 'A parent or guardian must confirm consent for a child profile.');
      return;
    }
    setBusy(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          // Kids sign up without a separate adult name field: the child's name is
          // the account name.
          name: isKidAccount ? childName.trim() : name,
          email,
          password,
          role,
          audience,
          childName: needsChild && childName ? childName : undefined,
          childAge: needsChild && childAge ? Number(childAge) : undefined,
          consent: needsChild ? consent : undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        const fieldMsg = data.issues ? Object.values(data.issues).flat().filter(Boolean).join(' · ') : '';
        setError(fieldMsg || data.error || 'Registration failed.');
        return;
      }
      router.push('/dashboard');
      router.refresh();
    } catch {
      setError(locale === 'ar' ? 'تعذر إنشاء الحساب. حاول تاني.' : 'Could not create the account. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4" noValidate>
      <div>
        <span className="label">{t('auth.accountType')}</span>
        <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label={t('auth.accountType')}>
          {(
            [
              ['student', t('auth.student')],
              ['parent', t('auth.parent')],
              ['instructor', t('auth.instructor')],
            ] as const
          ).map(([r, label]) => (
            <button
              key={r}
              type="button"
              role="radio"
              aria-checked={role === r}
              onClick={() => setRole(r)}
              className={cn('rounded-xl border-2 px-2 py-2 text-[12px] font-bold transition', role === r ? 'border-royal-500 bg-royal-50 text-royal-800' : 'border-ink-200 bg-white text-ink-500 hover:border-ink-300')}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {role === 'student' && (
        <div>
          <span className="label">{locale === 'ar' ? 'عالم التعلم' : 'Learning world'}</span>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                ['adults', locale === 'ar' ? 'كبار (١٣+)' : 'Adults (13+)'],
                ['kids', locale === 'ar' ? 'أطفال (٤–١٢)' : 'Kids (4–12)'],
              ] as const
            ).map(([a, label]) => (
              <button
                key={a}
                type="button"
                onClick={() => setAudience(a)}
                aria-pressed={audience === a}
                className={cn('rounded-xl border-2 px-3 py-2 text-[12px] font-bold transition', audience === a ? 'border-royal-500 bg-royal-50 text-royal-800' : 'border-ink-200 bg-white text-ink-500 hover:border-ink-300')}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )}

      {!isKidAccount && (
        <div>
          <label htmlFor="name" className="label">{t('auth.name')}</label>
          <input id="name" required value={name} onChange={(e) => setName(e.target.value)} className="input" autoComplete="name" />
        </div>
      )}

      <div>
        <label htmlFor="email" className="label">{t('auth.email')}</label>
        <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="input" autoComplete="email" dir="ltr" placeholder="you@example.com" />
        {isKidAccount && <p className="mt-1 text-[10.5px] text-ink-400">{locale === 'ar' ? 'الإيميل بيستخدم للدخول فقط — بيتظهرش لأي حد.' : 'The email is used to sign in only — it is never shown publicly.'}</p>}
      </div>

      {needsChild && (
        <div className="rounded-xl border border-sun-200 bg-sun-50/50 p-3">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-sun-800">{isKidAccount ? locale === 'ar' ? 'بيانات الطفل' : 'Child details' : locale === 'ar' ? 'أول ملف طفل' : 'First child profile'}</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <div>
              <label htmlFor="childName" className="label !text-[10.5px]">{t('auth.childName')}</label>
              <input id="childName" required value={childName} onChange={(e) => setChildName(e.target.value)} className="input !py-2 !text-[12.5px]" />
            </div>
            <div>
              <label htmlFor="childAge" className="label !text-[10.5px]">{t('auth.childAge')}</label>
              <input id="childAge" type="number" min={4} max={12} required value={childAge} onChange={(e) => setChildAge(e.target.value)} className="input !py-2 !text-[12.5px]" />
            </div>
          </div>
          <label className="mt-2 flex cursor-pointer items-start gap-2 text-[11px] leading-4 text-ink-600">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 h-3.5 w-3.5 rounded border-ink-300 text-royal-600" />
            {t('auth.consent')}
          </label>
          <p className="mt-1.5 text-[10.5px] leading-4 text-ink-400">{t('auth.childNote')}</p>
        </div>
      )}

      <div>
        <div className="flex items-center justify-between">
          <label htmlFor="password" className="label">{t('auth.password')}</label>
          <button type="button" onClick={() => setShow((s) => !s)} className="mb-3 inline-flex items-center gap-1 text-[11px] font-bold text-ink-500 hover:text-ink-700">
            {show ? <EyeOff className="h-3 w-3" aria-hidden /> : <Eye className="h-3 w-3" aria-hidden />} {show ? (locale === 'ar' ? 'إخفاء' : 'Hide') : locale === 'ar' ? 'إظهار' : 'Show'}
          </button>
        </div>
        <input id="password" type={show ? 'text' : 'password'} required value={password} onChange={(e) => setPassword(e.target.value)} className="input" autoComplete="new-password" dir="ltr" />
        <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
          {rules.map((r) => (
            <li key={r.label} className={cn('flex items-center gap-1 text-[10.5px] font-semibold', r.ok ? 'text-mint-700' : 'text-ink-400')}>
              <Check className={cn('h-3 w-3', r.ok ? 'opacity-100' : 'opacity-30')} aria-hidden /> {r.label}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <label htmlFor="confirm" className="label">{t('auth.confirmPassword')}</label>
        <input id="confirm" type={show ? 'text' : 'password'} required value={confirm} onChange={(e) => setConfirm(e.target.value)} className="input" autoComplete="new-password" dir="ltr" />
      </div>

      {error && (
        <p role="alert" className="flex items-start gap-1.5 rounded-xl bg-coral-50 px-3 py-2 text-[12px] font-semibold text-coral-800">
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden /> {error}
        </p>
      )}

      <button type="submit" disabled={busy} className="btn-primary w-full !py-3">
        {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}
        {busy ? (locale === 'ar' ? 'بنعمل الحساب…' : 'Creating account…') : t('auth.registerNow')}
        {!busy && <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />}
      </button>
      <p className="text-[10.5px] leading-4 text-ink-400">
        {locale === 'ar' ? 'بإنشاء حساب أنت موافق على ' : 'By creating an account you agree to our '}
        <a href="/terms" className="font-semibold text-royal-700 hover:underline">{t('footer.terms')}</a>
        {locale === 'ar' ? ' و' : ' and '}
        <a href="/privacy" className="font-semibold text-royal-700 hover:underline">{t('footer.privacy')}</a>.
      </p>
    </form>
  );
}
