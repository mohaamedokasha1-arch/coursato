import Link from 'next/link';
import { Award, Bell, BookOpen, Megaphone, Timer } from 'lucide-react';
import { EmptyState } from '@/components/ui';
import { MarkReadButton } from '@/components/account/MarkReadButton';
import { currentUser, getUserProgress } from '@/lib/db/queries';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';
import { formatDate } from '@/lib/utils';

export const metadata = pageMeta({ title: 'Notifications', description: 'Your COURSENO announcements, achievement alerts and reminders.', path: '/notifications', noIndex: true });

const ICONS = {
  course: BookOpen,
  achievement: Award,
  reminder: Timer,
  announcement: Megaphone,
  certificate: Award,
} as const;

const TONE = {
  course: 'bg-royal-50 text-royal-700',
  achievement: 'bg-sun-50 text-sun-800',
  reminder: 'bg-coral-50 text-coral-700',
  announcement: 'bg-grape-50 text-grape-700',
  certificate: 'bg-mint-50 text-mint-700',
} as const;

export default async function NotificationsPage() {
  const locale = await serverLocale();
  const user = await currentUser();
  if (!user) return null;
  const p = await getUserProgress(user.id);
  const unread = p.notifications.filter((n) => !n.read).length;

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <header className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-navy-950">{pick(locale, 'Notifications', 'الإشعارات')}</h1>
          <p className="mt-1 text-[13px] text-ink-500">{unread > 0 ? (locale === 'ar' ? `${unread} إشعار غير مقروء` : `${unread} unread`) : pick(locale, 'You are all caught up.', 'كله مقروء.')}</p>
        </div>
        <MarkReadButton disabled={unread === 0} />
      </header>

      {p.notifications.length === 0 ? (
        <EmptyState icon={<Bell className="h-6 w-6" aria-hidden />} title={pick(locale, 'No notifications yet', 'لسه مفيش إشعارات')} text={pick(locale, 'Announcements, certificates reminders and achievement alerts appear here.', 'الإعلانات وتنبيهات الشهادات وإشعارات الإنجازات بتظهر هنا.')} />
      ) : (
        <ul className="space-y-2">
          {p.notifications.map((n) => {
            const Icon = ICONS[n.kind] ?? Bell;
            return (
              <li key={n.id} className={`rounded-2xl border p-4 ${n.read ? 'border-ink-100 bg-white' : 'border-royal-200 bg-royal-50/40'}`}>
                <div className="flex gap-3">
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${TONE[n.kind]}`}><Icon className="h-4 w-4" aria-hidden /></span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-[13px] font-bold text-navy-950">{pick(locale, n.title, n.titleAr)}</p>
                      {!n.read && <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-coral-500" aria-label={pick(locale, 'Unread', 'غير مقروء')} />}
                    </div>
                    <p className="mt-0.5 text-[12px] leading-5 text-ink-500">{pick(locale, n.body, n.bodyAr)}</p>
                    <div className="mt-1.5 flex items-center gap-3">
                      <span className="text-[10px] font-semibold text-ink-400">{formatDate(n.at, locale)}</span>
                      {n.href && <Link href={n.href} className="text-[10.5px] font-bold text-royal-700 hover:underline">{pick(locale, 'Open', 'افتح')} →</Link>}
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
