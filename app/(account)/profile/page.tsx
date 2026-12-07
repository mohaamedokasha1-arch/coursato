import Link from 'next/link';
import { Award, CalendarDays, Target, UserRound } from 'lucide-react';
import { ProfileForm } from '@/components/account/ProfileForm';
import { currentUser, getUserProgress, getStats } from '@/lib/db/queries';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';
import { formatDate, initials, levelLabel } from '@/lib/utils';

export const metadata = pageMeta({ title: 'Your Profile', description: 'Your COURSENO profile and learning identity.', path: '/profile', noIndex: true });

export default async function ProfilePage() {
  const locale = await serverLocale();
  const user = await currentUser();
  if (!user) return null;
  const [p, stats] = await Promise.all([getUserProgress(user.id), getStats(user.id)]);
  const placement = p.placement[0];

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
      <div className="space-y-5">
        <section className="card overflow-hidden">
          <div className="h-20 bg-gradient-to-r from-royal-600 via-grape-600 to-royal-500" aria-hidden />
          <div className="px-5 pb-5">
            <div className="-mt-8 flex items-end gap-3">
              <span className="grid h-16 w-16 place-items-center rounded-2xl border-4 border-white bg-royal-600 text-lg font-extrabold text-white shadow-card">{initials(user.name)}</span>
              <div className="pb-1">
                <h1 className="font-display text-xl font-extrabold text-navy-950">{user.name}</h1>
                <p className="text-[11.5px] font-semibold text-ink-400">
                  {user.level === 'unknown' ? pick(locale, 'Level not set', 'المستوى غير محدد') : levelLabel(user.level, locale)} · {user.audience === 'kids' ? pick(locale, 'Kids world', 'عالم الأطفال') : pick(locale, 'Adults path', 'مسار الكبار')}
                </p>
              </div>
            </div>
            <dl className="mt-4 grid gap-2 text-[12.5px] sm:grid-cols-2">
              <div className="flex items-center gap-2 text-ink-500"><UserRound className="h-3.5 w-3.5" aria-hidden /> {user.email}</div>
              <div className="flex items-center gap-2 text-ink-500"><CalendarDays className="h-3.5 w-3.5" aria-hidden /> {pick(locale, 'Joined', 'انضم')} {formatDate(user.createdAt, locale)}</div>
            </dl>
          </div>
        </section>

        <ProfileForm
          initial={{
            name: user.name,
            bio: user.bio ?? '',
            goalMinutes: user.goalMinutes ?? 20,
            locale: user.locale,
            avatarColor: user.avatarColor,
            email: user.email,
          }}
        />

        <section className="card p-5">
          <h2 className="text-[12px] font-extrabold uppercase tracking-wider text-ink-400">{pick(locale, 'Learning identity', 'هويتك في التعلم')}</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {[
              { v: stats.xp, l: pick(locale, 'XP earned', 'نقاط مكتسبة') },
              { v: stats.completedLessons, l: pick(locale, 'Lessons done', 'دروس') },
              { v: p.certificates.length, l: pick(locale, 'Certificates', 'شهادات') },
            ].map((s) => (
              <div key={s.l} className="rounded-xl bg-ink-50 p-3">
                <p className="font-display text-lg font-extrabold text-navy-950">{s.v}</p>
                <p className="text-[10.5px] font-semibold text-ink-400">{s.l}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <aside className="space-y-4">
        <div className="card p-4">
          <h2 className="flex items-center gap-1.5 text-[12px] font-extrabold text-navy-950"><Award className="h-4 w-4 text-sun-500" aria-hidden /> {pick(locale, 'Certificates', 'الشهادات')}</h2>
          {p.certificates.length === 0 ? (
            <p className="mt-1.5 text-[11.5px] text-ink-500">{pick(locale, 'Complete a course to earn one.', 'أكمل دورة عشان تكسب واحدة.')}</p>
          ) : (
            <ul className="mt-2 space-y-1.5">
              {p.certificates.map((c) => (
                <li key={c.id}><Link href="/certificates" className="text-[11.5px] font-semibold text-royal-700 hover:underline">{c.courseTitle}</Link></li>
              ))}
            </ul>
          )}
        </div>
        <div className="card p-4">
          <h2 className="flex items-center gap-1.5 text-[12px] font-extrabold text-navy-950"><Target className="h-4 w-4 text-royal-600" aria-hidden /> {pick(locale, 'Placement', 'تحديد المستوى')}</h2>
          {placement ? (
            <p className="mt-1.5 text-[11.5px] leading-5 text-ink-600">
              {levelLabel(placement.level, locale)} · {placement.score}/{placement.total} {pick(locale, 'on', 'في')} {formatDate(placement.at, locale)}
            </p>
          ) : (
            <p className="mt-1.5 text-[11.5px] text-ink-500">{pick(locale, 'No placement test taken yet.', 'لسه ماعملتش اختبار المستوى.')}</p>
          )}
          <Link href="/placement-test" className="mt-2 inline-flex text-[11px] font-bold text-royal-700 hover:underline">{pick(locale, 'Take it', 'اعمله')}</Link>
        </div>
        <div className="rounded-2xl border border-ink-200 bg-ink-50/60 p-4">
          <h2 className="text-[11px] font-extrabold uppercase tracking-wider text-ink-400">{pick(locale, 'Privacy', 'الخصوصية')}</h2>
          <p className="mt-1 text-[11px] leading-4 text-ink-500">
            {pick(locale, 'Your profile is private and never appears in public leaderboards. Kids profiles are always parent-managed.', 'ملفك خاص ومابيظهرش في لوحات المتصدرين العامة. ملفات الأطفال دايمًا تحت إدارة ولي الأمر.')}
          </p>
        </div>
      </aside>
    </div>
  );
}
