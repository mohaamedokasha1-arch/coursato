'use client';

import { useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { useI18n } from '@/lib/locale-context';
import { CONTACT_TOPICS, type ContactTopic } from '@/lib/types';

/** Labels for CONTACT_TOPICS — the ids come from lib/types so the API enum and
 *  this list can never drift apart. */
const TOPIC_LABELS: Record<ContactTopic, { en: string; ar: string }> = {
  general: { en: 'General question', ar: 'سؤال عام' },
  billing: { en: 'Pricing & plans', ar: 'الأسعار والباقات' },
  technical: { en: 'Technical problem', ar: 'مشكلة تقنية' },
  kids: { en: 'Kids & parents', ar: 'الأطفال وأولياء الأمور' },
  certificate: { en: 'Certificate verification', ar: 'التحقق من شهادة' },
  schools: { en: 'Schools & teams', ar: 'مدارس وفرق' },
  deletion: { en: 'Account deletion', ar: 'حذف حساب' },
};

export function ContactForm() {
  const { locale } = useI18n();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<ContactTopic>('general');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // honeypot
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, topic, message, website }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? 'Could not send the message.');
        return;
      }
      setDone(true);
    } catch {
      setError(locale === 'ar' ? 'تعذر الإرسال. حاول تاني.' : 'Could not send. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  if (done) {
    return (
      <div className="card p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-mint-600" aria-hidden />
        <h2 className="mt-3 font-display text-xl font-extrabold text-navy-950">{locale === 'ar' ? 'وصلت! شكرًا.' : 'Message received. Thank you.'}</h2>
        <p className="mt-1 text-[13px] leading-6 text-ink-500">{locale === 'ar' ? 'رسالتك وصلت لصندوق الإدارة. بنرد عادةً خلال يومين عمل.' : 'Your message landed in the admin inbox. We usually reply within two working days.'}</p>
        <button type="button" onClick={() => { setDone(false); setName(''); setEmail(''); setMessage(''); }} className="btn-secondary mt-4 !py-2 !text-[12px]">{locale === 'ar' ? 'ابعت رسالة تانية' : 'Send another message'}</button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="card space-y-4 p-6" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="label">{locale === 'ar' ? 'اسمك' : 'Your name'}</label>
          <input id="c-name" required minLength={2} maxLength={80} value={name} onChange={(e) => setName(e.target.value)} className="input" autoComplete="name" />
        </div>
        <div>
          <label htmlFor="c-email" className="label">{locale === 'ar' ? 'إيميلك' : 'Your email'}</label>
          <input id="c-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="input" autoComplete="email" dir="ltr" />
        </div>
      </div>
      <div>
        <label htmlFor="c-topic" className="label">{locale === 'ar' ? 'الموضوع' : 'Topic'}</label>
        <select id="c-topic" value={topic} onChange={(e) => setTopic(e.target.value as ContactTopic)} className="input">
          {CONTACT_TOPICS.filter((t) => t !== 'deletion').map((t) => (
            <option key={t} value={t}>{locale === 'ar' ? TOPIC_LABELS[t].ar : TOPIC_LABELS[t].en}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="c-message" className="label">{locale === 'ar' ? 'رسالتك' : 'Message'}</label>
        <textarea id="c-message" required minLength={10} maxLength={2000} rows={5} value={message} onChange={(e) => setMessage(e.target.value)} className="input" placeholder={locale === 'ar' ? 'اشرح سؤالك بتفصيل…' : 'Tell us what you need…'} />
        <p className="mt-0.5 text-end text-[10px] text-ink-400">{message.length}/2000</p>
      </div>
      {/* Honeypot: hidden from humans and screen readers, filled only by bots. */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
        <label htmlFor="c-website">Website</label>
        <input id="c-website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>
      {error && (
        <p role="alert" className="flex items-start gap-1.5 rounded-xl bg-coral-50 px-3 py-2 text-[12px] font-semibold text-coral-800">
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden /> {error}
        </p>
      )}
      <button type="submit" disabled={busy} className="btn-primary w-full !py-3">
        {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Send className="h-4 w-4" aria-hidden />}
        {busy ? (locale === 'ar' ? 'بنبعت…' : 'Sending…') : locale === 'ar' ? 'ابعت الرسالة' : 'Send message'}
      </button>
      <p className="text-[10.5px] leading-4 text-ink-400">
        {locale === 'ar' ? 'بنستخدم بياناتك للرد على رسالتك بس. اقرأ ' : 'We use your details only to reply. Read our '}
        <a href="/privacy" className="font-semibold text-royal-700 hover:underline">{locale === 'ar' ? 'سياسة الخصوصية' : 'privacy policy'}</a>.
      </p>
    </form>
  );
}
