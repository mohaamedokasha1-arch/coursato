'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AlertTriangle, Check, Loader2, Megaphone, Search, Settings2, Trash2, UserCog, Users } from 'lucide-react';
import { useI18n } from '@/lib/locale-context';
import { cn, levelLabel } from '@/lib/utils';

type U = { id: string; name: string; email: string; role: string; level: string; audience: string; demo: boolean; createdAt: string };
type C = { id: string; title: string; titleAr: string; level: string; audience: string; published: boolean; modules: number };
type M = { id: string; name: string; email: string; topic: string; message: string; at: string; handled: boolean };
type A = { id: string; userId: string; label: string; xp: number; minutes: number; at: string };
type Settings = { siteName: string; supportEmail: string; maintenance: boolean; announcement: string; pricingNote: string };

const TABS = [
  { id: 'people', icon: Users },
  { id: 'courses', icon: UserCog },
  { id: 'messages', icon: Megaphone },
  { id: 'announce', icon: Megaphone },
  { id: 'settings', icon: Settings2 },
] as const;

export function AdminConsole({
  users,
  courses,
  settings,
  messages,
  activity,
  names,
}: {
  users: U[];
  courses: C[];
  settings: Settings;
  messages: M[];
  activity: A[];
  names: Record<string, string>;
}) {
  const { locale } = useI18n();
  const router = useRouter();
  const [tab, setTab] = useState<(typeof TABS)[number]['id']>('people');
  const [q, setQ] = useState('');
  const [busy, setBusy] = useState('');
  const [flash, setFlash] = useState<{ ok: boolean; msg: string } | null>(null);

  // announce form
  const [aTitle, setATitle] = useState('');
  const [aTitleAr, setATitleAr] = useState('');
  const [aBody, setABody] = useState('');
  const [aBodyAr, setABodyAr] = useState('');
  const [aAud, setAAud] = useState<'all' | 'kids' | 'adults'>('all');

  // settings form
  const [sName, setSName] = useState(settings.siteName);
  const [sEmail, setSEmail] = useState(settings.supportEmail);
  const [sAnn, setSAnn] = useState(settings.announcement);
  const [sPrice, setSPrice] = useState(settings.pricingNote);
  const [sMaint, setSMaint] = useState(settings.maintenance);

  const call = async (action: string, payload: Record<string, unknown>, key: string) => {
    setBusy(key);
    setFlash(null);
    try {
      const res = await fetch('/api/admin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, ...payload }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFlash({ ok: false, msg: data.error ?? 'Action failed.' });
        return false;
      }
      setFlash({ ok: true, msg: locale === 'ar' ? 'تم!' : 'Done.' });
      router.refresh();
      return true;
    } catch {
      setFlash({ ok: false, msg: locale === 'ar' ? 'تعذر الاتصال.' : 'Could not connect.' });
      return false;
    } finally {
      setBusy('');
    }
  };

  const filteredUsers = users.filter((u) => (!q ? true : `${u.name} ${u.email} ${u.role}`.toLowerCase().includes(q.toLowerCase())));
  const openMessages = messages.filter((m) => !m.handled).length;

  return (
    <div className="mt-6">
      <div className="flex flex-wrap gap-1 rounded-xl bg-white p-1 shadow-sm ring-1 ring-ink-100">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            aria-pressed={tab === t.id}
            className={cn('inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-[12px] font-bold capitalize transition', tab === t.id ? 'bg-navy-900 text-white' : 'text-ink-500 hover:bg-ink-50')}
          >
            <t.icon className="h-3.5 w-3.5" aria-hidden />
            {t.id === 'people' ? (locale === 'ar' ? 'الأشخاص' : 'People') : t.id === 'courses' ? (locale === 'ar' ? 'الدورات' : 'Courses') : t.id === 'messages' ? (locale === 'ar' ? `الرسائل${openMessages ? ` (${openMessages})` : ''}` : `Messages${openMessages ? ` (${openMessages})` : ''}`) : t.id === 'announce' ? (locale === 'ar' ? 'إعلان' : 'Announce') : locale === 'ar' ? 'الإعدادات' : 'Settings'}
          </button>
        ))}
      </div>

      {flash && (
        <p role="status" className={cn('mt-3 flex items-center gap-1.5 rounded-xl px-3 py-2 text-[12px] font-semibold', flash.ok ? 'bg-mint-50 text-mint-800' : 'bg-coral-50 text-coral-800')}>
          {flash.ok ? <Check className="h-3.5 w-3.5" aria-hidden /> : <AlertTriangle className="h-3.5 w-3.5" aria-hidden />} {flash.msg}
        </p>
      )}

      <div className="mt-3 rounded-2xl border border-ink-200 bg-white p-5">
        {tab === 'people' && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-[13px] font-extrabold text-navy-950">{locale === 'ar' ? 'إدارة الحسابات' : 'Manage accounts'}</h2>
              <div className="relative">
                <Search className="pointer-events-none absolute start-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-400" aria-hidden />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={locale === 'ar' ? 'بحث…' : 'Search…'} className="input !w-48 !py-1.5 !ps-8 !text-[12px]" aria-label="Search users" />
              </div>
            </div>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[620px]">
                <thead>
                  <tr className="border-b border-ink-100 text-[9.5px] font-extrabold uppercase tracking-wider text-ink-400">
                    <th className="px-2 py-2 text-start">{locale === 'ar' ? 'المستخدم' : 'User'}</th>
                    <th className="px-2 py-2 text-start">{locale === 'ar' ? 'الدور' : 'Role'}</th>
                    <th className="px-2 py-2 text-start">{locale === 'ar' ? 'المستوى' : 'Level'}</th>
                    <th className="px-2 py-2 text-end">{locale === 'ar' ? 'إجراء' : 'Action'}</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((u) => (
                    <tr key={u.id} className="border-b border-ink-50 last:border-0">
                      <td className="px-2 py-2">
                        <p className="text-[12px] font-bold text-navy-950">{u.name} {u.demo && <span className="rounded bg-ink-100 px-1 text-[8.5px] font-extrabold uppercase text-ink-500">demo</span>}</p>
                        <p className="text-[10px] text-ink-400">{u.email}</p>
                      </td>
                      <td className="px-2 py-2">
                        <select
                          value={u.role}
                          onChange={(e) => call('user.update', { userId: u.id, role: e.target.value }, `role-${u.id}`)}
                          disabled={busy === `role-${u.id}`}
                          className="rounded-lg border border-ink-200 bg-white px-1.5 py-1 text-[10.5px] font-semibold capitalize text-ink-700"
                          aria-label={`Role for ${u.name}`}
                        >
                          {['student', 'parent', 'instructor', 'admin'].map((r) => <option key={r} value={r}>{r}</option>)}
                        </select>
                      </td>
                      <td className="px-2 py-2 text-[10.5px] font-semibold text-ink-500">{u.level === 'unknown' ? '—' : levelLabel(u.level, locale)}</td>
                      <td className="px-2 py-2 text-end">
                        <button
                          type="button"
                          onClick={() => { if (window.confirm(locale === 'ar' ? `حذف ${u.name}؟` : `Delete ${u.name}?`)) void call('user.delete', { userId: u.id }, `del-${u.id}`); }}
                          disabled={busy === `del-${u.id}`}
                          className="rounded-lg p-1.5 text-coral-600 hover:bg-coral-50 disabled:opacity-40"
                          aria-label={`Delete ${u.name}`}
                        >
                          {busy === `del-${u.id}` ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden /> : <Trash2 className="h-3.5 w-3.5" aria-hidden />}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-[10px] leading-4 text-ink-400">{locale === 'ar' ? 'الحذف ممنوع للأدمن على نفسه أو لأي ولي أمر عنده أطفال. البيانات المرتبطة بتتحذف مع الحساب.' : 'Admins cannot delete themselves, and parents with child profiles are protected. Related records are removed with the account.'}</p>
          </>
        )}

        {tab === 'courses' && (
          <>
            <h2 className="text-[13px] font-extrabold text-navy-950">{locale === 'ar' ? 'حالة النشر' : 'Publishing status'}</h2>
            <ul className="mt-3 divide-y divide-ink-100">
              {courses.map((c) => (
                <li key={c.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                  <div className="min-w-0">
                    <p className="text-[12.5px] font-bold text-navy-950">{locale === 'ar' ? c.titleAr : c.title}</p>
                    <p className="text-[10px] text-ink-400">{c.level.toUpperCase()} · {c.audience} · {c.modules} {locale === 'ar' ? 'وحدات' : 'modules'}</p>
                  </div>
                  <span className={cn('rounded-full px-2 py-0.5 text-[9.5px] font-extrabold uppercase tracking-wide', c.published ? 'bg-mint-100 text-mint-800' : 'bg-ink-100 text-ink-500')}>
                    {c.published ? (locale === 'ar' ? 'منشورة' : 'Published') : locale === 'ar' ? 'مسودة' : 'Draft'}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-3 rounded-xl bg-sun-50 px-3 py-2 text-[10.5px] leading-4 text-sun-900">
              {locale === 'ar' ? 'دورات المنهج المدمج مابتتغيرش من هنا — بتتحكم فيها من الكود لضمان الجودة. الدورات المخصصة بتتقفل/تتفتح من الـ API.' : 'Built-in curriculum courses cannot be unpublished here — that is deliberate, to protect curriculum quality. Custom courses can be toggled through the API.'}
            </p>
          </>
        )}

        {tab === 'messages' && (
          <>
            <h2 className="text-[13px] font-extrabold text-navy-950">{locale === 'ar' ? 'رسائل التواصل' : 'Contact messages'}</h2>
            {messages.length === 0 ? (
              <p className="mt-2 text-[12px] text-ink-400">{locale === 'ar' ? 'مفيش رسائل.' : 'No messages yet.'}</p>
            ) : (
              <ul className="mt-3 space-y-2">
                {messages.map((m) => (
                  <li key={m.id} className={cn('rounded-xl border p-3', m.handled ? 'border-ink-100 bg-white' : 'border-sun-200 bg-sun-50/40')}>
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="text-[12.5px] font-bold text-navy-950">{m.topic} — {m.name}</p>
                        <p className="text-[10px] text-ink-400">{m.email} · {m.at.slice(0, 16).replace('T', ' ')}</p>
                      </div>
                      {!m.handled && (
                        <button type="button" onClick={() => call('message.handle', { messageId: m.id }, `msg-${m.id}`)} disabled={busy === `msg-${m.id}`} className="rounded-lg bg-mint-500 px-2 py-1 text-[10px] font-extrabold uppercase tracking-wide text-white hover:bg-mint-600 disabled:opacity-50">
                          {busy === `msg-${m.id}` ? '…' : locale === 'ar' ? 'تم الرد' : 'Mark handled'}
                        </button>
                      )}
                    </div>
                    <p className="mt-1.5 whitespace-pre-wrap text-[11.5px] leading-5 text-ink-600">{m.message}</p>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}

        {tab === 'announce' && (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const ok = await call('announce', { title: aTitle, titleAr: aTitleAr, body: aBody, bodyAr: aBodyAr, audience: aAud }, 'announce');
              if (ok) {
                setATitle('');
                setATitleAr('');
                setABody('');
                setABodyAr('');
              }
            }}
            className="space-y-3"
          >
            <h2 className="text-[13px] font-extrabold text-navy-950">{locale === 'ar' ? 'إعلان لكل المتعلمين' : 'Broadcast an announcement'}</h2>
            <div className="grid gap-2 sm:grid-cols-2">
              <input required minLength={2} maxLength={120} value={aTitle} onChange={(e) => setATitle(e.target.value)} placeholder="Title (English)" className="input !py-2 !text-[12px]" />
              <input required minLength={2} maxLength={120} value={aTitleAr} onChange={(e) => setATitleAr(e.target.value)} placeholder="العنوان (عربي)" className="input !py-2 !text-[12px]" dir="rtl" />
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              <textarea required minLength={2} maxLength={500} rows={2} value={aBody} onChange={(e) => setABody(e.target.value)} placeholder="Body (English)" className="input !py-2 !text-[12px]" />
              <textarea required minLength={2} maxLength={500} rows={2} value={aBodyAr} onChange={(e) => setABodyAr(e.target.value)} placeholder="النص (عربي)" className="input !py-2 !text-[12px]" dir="rtl" />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {(['all', 'kids', 'adults'] as const).map((a) => (
                <button key={a} type="button" onClick={() => setAAud(a)} aria-pressed={aAud === a} className={cn('rounded-lg border px-2.5 py-1 text-[10.5px] font-bold capitalize', aAud === a ? 'border-royal-500 bg-royal-50 text-royal-700' : 'border-ink-200 text-ink-500')}>{a}</button>
              ))}
              <button type="submit" disabled={busy === 'announce'} className="btn-primary ms-auto !py-2 !text-[12px]">
                {busy === 'announce' ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden /> : <Megaphone className="h-3.5 w-3.5" aria-hidden />} {locale === 'ar' ? 'ابعت' : 'Send'}
              </button>
            </div>
          </form>
        )}

        {tab === 'settings' && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void call('settings.update', { siteName: sName, supportEmail: sEmail, maintenance: sMaint, announcement: sAnn, pricingNote: sPrice }, 'settings');
            }}
            className="space-y-3"
          >
            <h2 className="text-[13px] font-extrabold text-navy-950">{locale === 'ar' ? 'إعدادات الموقع' : 'Site settings'}</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="s-name" className="label">{locale === 'ar' ? 'اسم الموقع' : 'Site name'}</label>
                <input id="s-name" value={sName} onChange={(e) => setSName(e.target.value)} className="input !py-2 !text-[12px]" />
              </div>
              <div>
                <label htmlFor="s-email" className="label">{locale === 'ar' ? 'إيميل الدعم' : 'Support email'}</label>
                <input id="s-email" type="email" value={sEmail} onChange={(e) => setSEmail(e.target.value)} className="input !py-2 !text-[12px]" dir="ltr" />
              </div>
            </div>
            <div>
              <label htmlFor="s-ann" className="label">{locale === 'ar' ? 'شريط إعلان' : 'Announcement banner'}</label>
              <input id="s-ann" value={sAnn} maxLength={300} onChange={(e) => setSAnn(e.target.value)} className="input !py-2 !text-[12px]" />
            </div>
            <div>
              <label htmlFor="s-price" className="label">{locale === 'ar' ? 'ملاحظة الأسعار' : 'Pricing note'}</label>
              <input id="s-price" value={sPrice} maxLength={300} onChange={(e) => setSPrice(e.target.value)} className="input !py-2 !text-[12px]" />
            </div>
            <label className="flex items-center gap-2 text-[11.5px] font-semibold text-ink-600">
              <input type="checkbox" checked={sMaint} onChange={(e) => setSMaint(e.target.checked)} className="h-3.5 w-3.5 rounded border-ink-300 text-coral-600" />
              {locale === 'ar' ? 'وضع الصيانة' : 'Maintenance mode'}
            </label>
            <button type="submit" disabled={busy === 'settings'} className="btn-primary !py-2 !text-[12px]">{busy === 'settings' ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden /> : null} {locale === 'ar' ? 'احفظ الإعدادات' : 'Save settings'}</button>
          </form>
        )}
      </div>

      <div className="mt-4 card p-4">
        <h2 className="text-[12px] font-extrabold uppercase tracking-wider text-ink-400">{locale === 'ar' ? 'آخر النشاطات' : 'Latest activity'}</h2>
        <ul className="mt-2 divide-y divide-ink-100">
          {activity.slice(0, 8).map((a) => (
            <li key={a.id} className="flex items-center justify-between gap-2 py-1.5 text-[11px]">
              <span className="min-w-0 truncate text-ink-600"><span className="font-bold text-navy-900">{names[a.userId] ?? 'User'}</span> · {a.label}</span>
              <span className="shrink-0 font-bold text-ink-400">+{a.xp} XP</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
