'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AlertCircle, Loader2, Plus, Users } from 'lucide-react';
import { useI18n } from '@/lib/locale-context';

export function AddChildForm() {
  const { locale } = useI18n();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [age, setAge] = useState('7');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const res = await fetch('/api/parent/child', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, age: Number(age), email, password, consent: true }),
      });
      const data = await res.json();
      if (!res.ok) {
        const fieldMsg = data.issues ? Object.values(data.issues).flat().filter(Boolean).join(' · ') : '';
        setError(fieldMsg || data.error || 'Could not add the child.');
        return;
      }
      setName('');
      setEmail('');
      setPassword('');
      setOpen(false);
      router.refresh();
    } catch {
      setError(locale === 'ar' ? 'تعذر الإضافة.' : 'Could not add the child.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="card p-4">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-ink-400"><Users className="h-3.5 w-3.5" aria-hidden /> {locale === 'ar' ? 'ضيف طفل' : 'Add a child'}</h2>
        <button type="button" onClick={() => setOpen((o) => !o)} className="rounded-lg bg-royal-50 p-1.5 text-royal-700 hover:bg-royal-100" aria-expanded={open} aria-label={locale === 'ar' ? 'ضيف طفل' : 'Add child'}>
          <Plus className="h-3.5 w-3.5" aria-hidden />
        </button>
      </div>
      {open && (
        <form onSubmit={submit} className="mt-3 space-y-2">
          <input required value={name} onChange={(e) => setName(e.target.value)} placeholder={locale === 'ar' ? 'اسم الطفل' : 'Child name'} className="input !py-2 !text-[12px]" aria-label={locale === 'ar' ? 'اسم الطفل' : 'Child name'} />
          <input required type="number" min={4} max={12} value={age} onChange={(e) => setAge(e.target.value)} className="input !py-2 !text-[12px]" aria-label={locale === 'ar' ? 'العمر' : 'Age'} />
          <p className="text-[10px] leading-4 text-ink-400">{locale === 'ar' ? 'الإيميل والباسورد بيستخدموا لدخول الطفل — خليهم في مكان آمن.' : 'The email and password sign the child in — keep them somewhere safe.'}</p>
          <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="child@example.com" className="input !py-2 !text-[12px]" dir="ltr" aria-label="Email" />
          <input required type="password" minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} placeholder={locale === 'ar' ? 'كلمة سر (٨ حروف+)' : 'Password (8+ chars)'} className="input !py-2 !text-[12px]" dir="ltr" aria-label="Password" />
          {error && <p role="alert" className="flex items-start gap-1 text-[10.5px] font-semibold text-coral-700"><AlertCircle className="mt-0.5 h-3 w-3 shrink-0" aria-hidden /> {error}</p>}
          <button type="submit" disabled={busy} className="btn-primary w-full !py-2 !text-[12px]">
            {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden /> : null} {locale === 'ar' ? 'أنشئ ملف الطفل' : 'Create profile'}
          </button>
          <p className="text-[9.5px] leading-4 text-ink-400">{locale === 'ar' ? 'بإنشاء الملف أنت توافق على سياسة الخصوصية الخاصة بالأطفال.' : 'Creating a profile means you consent under the children’s privacy policy.'}</p>
        </form>
      )}
    </div>
  );
}
