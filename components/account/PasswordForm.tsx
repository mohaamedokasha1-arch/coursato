'use client';

import { useState } from 'react';
import { CheckCircle2, Loader2, ShieldCheck } from 'lucide-react';
import { useI18n } from '@/lib/locale-context';

export function PasswordForm() {
  const { locale, t } = useI18n();
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg('');
    setError('');
    if (next !== confirm) {
      setError(locale === 'ar' ? 'كلمتا السر الجديدتان غير متطابقتين.' : 'The new passwords do not match.');
      return;
    }
    setBusy(true);
    try {
      const res = await fetch('/api/account', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'password', current, next }),
      });
      const data = await res.json();
      if (!res.ok) {
        // Localise from the API's stable code; fall back to its English text.
        const localised: Record<string, [string, string]> = {
          WRONG_CURRENT_PASSWORD: ['Your current password is incorrect.', 'كلمة السر الحالية مش صح.'],
          WEAK_PASSWORD: [
            `Password needs: ${(data.issues ?? []).join(', ')}`,
            `كلمة السر محتاجة: ${(data.issueCodes ?? [])
              .map((c: string) => ({ length: '٨ حروف على الأقل', letter: 'حرف واحد على الأقل', number: 'رقم واحد على الأقل' })[c] ?? c)
              .join('، ')}`,
          ],
          ACCOUNT_MISSING: ['Account not found.', 'الحساب مش موجود.'],
        };
        const pair = localised[data.code as string];
        setError(pair ? pair[locale === 'ar' ? 1 : 0] : (data.error ?? 'Could not change the password.'));
        return;
      }
      setMsg(locale === 'ar' ? 'تم تغيير كلمة السر.' : (data.message ?? 'Password changed.'));
      setCurrent('');
      setNext('');
      setConfirm('');
    } catch {
      setError(locale === 'ar' ? 'تعذر الاتصال. حاول تاني.' : 'Could not connect. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="card p-5">
      <h2 className="flex items-center gap-1.5 text-[12px] font-extrabold uppercase tracking-wider text-ink-400"><ShieldCheck className="h-4 w-4" aria-hidden /> {locale === 'ar' ? 'كلمة السر' : 'Password'}</h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <div>
          <label htmlFor="cur" className="label">{locale === 'ar' ? 'الحالية' : 'Current'}</label>
          <input id="cur" type="password" autoComplete="current-password" value={current} onChange={(e) => setCurrent(e.target.value)} className="input" dir="ltr" required />
        </div>
        <div>
          <label htmlFor="new" className="label">{locale === 'ar' ? 'الجديدة' : 'New'}</label>
          <input id="new" type="password" autoComplete="new-password" value={next} onChange={(e) => setNext(e.target.value)} className="input" dir="ltr" required minLength={8} />
        </div>
        <div>
          <label htmlFor="conf" className="label">{locale === 'ar' ? 'تأكيد' : 'Confirm'}</label>
          <input id="conf" type="password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} className="input" dir="ltr" required minLength={8} />
        </div>
      </div>
      {msg && <p role="status" className="mt-3 flex items-center gap-1.5 text-[11.5px] font-semibold text-mint-700"><CheckCircle2 className="h-3.5 w-3.5" aria-hidden /> {msg}</p>}
      {error && <p role="alert" className="mt-3 text-[11.5px] font-semibold text-coral-700">{error}</p>}
      <button type="submit" disabled={busy} className="btn-secondary mt-4 !py-2 !text-[12px]">
        {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden /> : null} {t('common.save')}
      </button>
      <p className="mt-2 text-[11px] text-ink-400">{locale === 'ar' ? 'كلمات السر بتتخزن مشفرة بـ scrypt — مفيش نص صريح.' : 'Passwords are stored as scrypt hashes — never plaintext.'}</p>
    </form>
  );
}
