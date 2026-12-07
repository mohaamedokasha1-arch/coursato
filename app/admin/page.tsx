import { redirect } from 'next/navigation';
import { Award, BookOpen, GraduationCap, MessageSquare, Users } from 'lucide-react';
import { AdminConsole } from '@/components/admin/AdminConsole';
import { currentUser, getAllActivity, getAllCertificates, getAllCourses, getContactMessages, getSettings, lastNDaysActivity, listUsers, weeklyActiveUsers } from '@/lib/db/queries';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';
import { storageMode } from '@/lib/db/local';

export const metadata = pageMeta({ title: 'Admin Console', description: 'COURSENO administration: people, courses, announcements, settings and messages.', path: '/admin', noIndex: true });

export default async function AdminPage() {
  const user = await currentUser();
  if (!user) redirect('/login?next=/admin');
  if (user.role !== 'admin') redirect('/dashboard');
  const locale = await serverLocale();

  const [users, allCourses, settings, messages, certificates, activity, wau, days] = await Promise.all([
    listUsers(),
    getAllCourses(),
    getSettings(),
    getContactMessages(),
    getAllCertificates(),
    getAllActivity(40),
    weeklyActiveUsers(),
    lastNDaysActivity(14),
  ]);
  const students = users.filter((u) => u.role === 'student');

  return (
    <div className="min-h-screen bg-ink-50/60">
      <div className="container-x py-8">
        <header className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="inline-flex items-center gap-1.5 rounded-full bg-coral-100 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-coral-800">Admin only</p>
            <h1 className="mt-2 font-display text-2xl font-extrabold text-navy-950 sm:text-3xl">{pick(locale, 'Administration console', 'لوحة الإدارة')}</h1>
            <p className="mt-1 text-[13px] text-ink-500">
              {pick(locale, 'Permissions are enforced in every API route on the server — the interface only hides what you cannot do.', 'الصلاحيات بتتطبق في كل مسار API على السيرفر — الواجهة بتخفي بس اللي مش مسموح لك.')}
            </p>
          </div>
          <span className="rounded-lg border border-ink-200 bg-white px-3 py-1.5 text-[10.5px] font-bold text-ink-500">
            {storageMode() === 'kv' ? pick(locale, 'Cloudflare KV database', 'قاعدة بيانات Cloudflare KV') : storageMode() === 'local' ? pick(locale, 'Local demo database', 'قاعدة بيانات ديمو محلية') : pick(locale, 'Supabase database', 'قاعدة بيانات Supabase')}
          </span>
        </header>

        <section className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-6" aria-label="Platform stats">
          {[
            { icon: Users, v: users.length, l: pick(locale, 'Accounts', 'حسابات') },
            { icon: GraduationCap, v: students.length, l: pick(locale, 'Students', 'طلاب') },
            { icon: Users, v: wau, l: pick(locale, 'Active this week', 'نشط الأسبوع') },
            { icon: BookOpen, v: allCourses.length, l: pick(locale, 'Courses', 'دورات') },
            { icon: Award, v: certificates.length, l: pick(locale, 'Certificates', 'شهادات') },
            { icon: MessageSquare, v: messages.filter((m) => !m.handled).length, l: pick(locale, 'Open messages', 'رسائل مفتوحة') },
          ].map((s) => (
            <div key={s.l} className="card p-3.5">
              <s.icon className="h-4 w-4 text-royal-600" aria-hidden />
              <p className="mt-1 font-display text-xl font-extrabold text-navy-950">{s.v}</p>
              <p className="text-[9.5px] font-bold uppercase tracking-wide text-ink-400">{s.l}</p>
            </div>
          ))}
        </section>

        <div className="mt-4 card p-4">
          <h2 className="text-[12px] font-extrabold uppercase tracking-wider text-ink-400">{pick(locale, 'Platform activity — last 14 days', 'نشاط المنصة — آخر ١٤ يوم')}</h2>
          <div className="mt-3 flex h-20 items-end gap-1" role="img" aria-label={days.map((d) => `${d.date}: ${d.minutes} min`).join(', ')}>
            {days.map((d) => {
              const max = Math.max(...days.map((x) => x.minutes), 1);
              return (
                <div key={d.date} className="flex flex-1 flex-col items-center gap-1">
                  <div className={d.minutes ? 'w-full rounded-t bg-royal-400' : 'w-full rounded-t bg-ink-100'} style={{ height: `${Math.max(3, (d.minutes / max) * 56)}px` }} />
                  <span className="text-[8px] font-bold text-ink-300">{d.date.slice(8)}</span>
                </div>
              );
            })}
          </div>
        </div>

        <AdminConsole
          users={users.map((u) => ({ id: u.id, name: u.name, email: u.email, role: u.role, level: u.level, audience: u.audience, demo: Boolean(u.demo), createdAt: u.createdAt }))}
          courses={allCourses.map((c) => ({ id: c.id, title: c.title, titleAr: c.titleAr, level: c.level, audience: c.audience, published: c.published, modules: c.modules.length }))}
          settings={{ siteName: settings.siteName, supportEmail: settings.supportEmail, maintenance: settings.maintenance, announcement: settings.announcement ?? '', pricingNote: settings.pricingNote ?? '' }}
          messages={messages.map((m) => ({ id: m.id, name: m.name, email: m.email, topic: m.topic, message: m.message, at: m.at, handled: m.handled }))}
          activity={activity.map((a) => ({ id: a.id, userId: a.userId, label: a.label, xp: a.xp, minutes: a.minutes, at: a.at }))}
          names={Object.fromEntries(users.map((u) => [u.id, u.name]))}
        />
      </div>
    </div>
  );
}
