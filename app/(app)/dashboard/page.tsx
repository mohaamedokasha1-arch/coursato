import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ArrowRight, BookOpen, Clock, Flame, Star, Target, Trophy, Zap } from 'lucide-react';
import { EmptyState, ProgressBar } from '@/components/ui';
import { MissionsPanel } from '@/components/app/MissionsPanel';
import { currentUser, dashboardData } from '@/lib/db/queries';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';
import { formatDate, levelLabel, xpToLevel } from '@/lib/utils';
import { achievementById } from '@/data/achievements';

export const metadata = pageMeta({ title: 'Dashboard', description: 'Your COURSENO dashboard: streak, XP, courses, missions and recommended next lesson.', path: '/dashboard', noIndex: true });

export default async function DashboardPage() {
  const locale = await serverLocale();
  const user = await currentUser();
  if (!user) redirect('/login?next=/dashboard');
  const data = await dashboardData(user.id);
  const { stats, progress } = data;
  const next = data.nextLessons[0];
  const first = user.name.split(' ')[0];
  const xpInfo = xpToLevel(stats.xp);

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-royal-600">{formatDate(new Date().toISOString(), locale)}</p>
          <h1 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-navy-950 sm:text-3xl">
            {pick(locale, `Welcome back, ${first}`, `أهلًا بيك تاني يا ${first}`)}
          </h1>
          <p className="mt-1 text-[13px] text-ink-500">
            {stats.streak > 0
              ? pick(locale, `You’re on a ${stats.streak}-day streak. Keep it alive today.`, `سلسلتك ${stats.streak} يوم. خلّيها مستمرة النهارده.`)
              : pick(locale, 'Start a session today to begin a new streak.', 'ابدأ جلسة النهارده عشان تبدأ سلسلة جديدة.')}
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/practice" className="btn-secondary !py-2 !text-[12.5px]">{pick(locale, 'Practice hub', 'مركز التدريب')}</Link>
          <Link href={next ? `/learn/${next.courseId}/${next.lessonId}` : '/courses'} className="btn-primary !py-2 !text-[12.5px]">
            {next ? pick(locale, 'Resume learning', 'كمّل تعلمك') : pick(locale, 'Find a course', 'اختار دورة')}
            <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden />
          </Link>
        </div>
      </header>

      <section aria-label="Stats" className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { icon: Flame, label: pick(locale, 'Day streak', 'سلسلة أيام'), value: stats.streak, tone: 'text-coral-600 bg-coral-50' },
          { icon: Zap, label: pick(locale, 'Total XP', 'إجمالي النقاط'), value: stats.xp, tone: 'text-sun-600 bg-sun-50' },
          { icon: BookOpen, label: pick(locale, 'Lessons done', 'دروس مكتملة'), value: stats.completedLessons, tone: 'text-royal-600 bg-royal-50' },
          { icon: Clock, label: pick(locale, 'Minutes learned', 'دقايق تعلم'), value: stats.totalMinutes, tone: 'text-mint-600 bg-mint-50' },
        ].map((s) => (
          <div key={s.label} className="card p-4">
            <span className={`grid h-8 w-8 place-items-center rounded-lg ${s.tone}`}><s.icon className="h-4 w-4" aria-hidden /></span>
            <p className="mt-2 font-display text-2xl font-extrabold text-navy-950">{s.value}</p>
            <p className="text-[11px] font-semibold text-ink-400">{s.label}</p>
          </div>
        ))}
      </section>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-5">
          <section className="card overflow-hidden" aria-labelledby="next-lesson">
            <div className="flex items-center justify-between border-b border-ink-100 px-5 py-3">
              <h2 id="next-lesson" className="flex items-center gap-2 text-[13px] font-extrabold text-navy-950"><Target className="h-4 w-4 text-royal-600" aria-hidden /> {pick(locale, 'Recommended next', 'الخطوة الجاية')}</h2>
              <Link href="/learning-path" className="text-[11px] font-bold text-royal-700 hover:underline">{pick(locale, 'Full path', 'المسار كامل')}</Link>
            </div>
            {next ? (
              <div className="p-5">
                <p className="text-[11px] font-bold uppercase tracking-wide text-ink-400">{pick(locale, next.courseTitle, next.courseTitleAr)}</p>
                <h3 className="mt-1 text-[17px] font-extrabold text-navy-950">{pick(locale, next.lessonTitle, next.lessonTitleAr)}</h3>
                <p className="mt-1 text-[12px] text-ink-500">{next.minutes} {pick(locale, 'minutes', 'دقيقة')} · {pick(locale, 'interactive exercises included', 'معاه تمارين تفاعلية')}</p>
                <Link href={`/learn/${next.courseId}/${next.lessonId}`} className="btn-primary mt-4 !py-2.5 !text-[13px]">
                  {pick(locale, 'Start this lesson', 'ابدأ الدرس ده')} <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
                </Link>
              </div>
            ) : (
              <div className="p-5">
                <p className="text-[13px] text-ink-500">{pick(locale, 'You have no active course yet. Pick one and it will show up here.', 'لسه مفيش دورة نشطة. اختار دورة وهتظهر هنا.')}</p>
                <Link href="/courses" className="btn-primary mt-3 !py-2.5 !text-[12.5px]">{pick(locale, 'Browse courses', 'تصفح الدورات')}</Link>
              </div>
            )}
          </section>

          <section aria-labelledby="courses">
            <div className="flex items-center justify-between">
              <h2 id="courses" className="text-[13px] font-extrabold text-navy-950">{pick(locale, 'My courses', 'دوراتي')}</h2>
              <Link href="/my-courses" className="text-[11px] font-bold text-royal-700 hover:underline">{pick(locale, 'View all', 'شوف الكل')}</Link>
            </div>
            <div className="mt-2 space-y-2">
              {data.enrolledCourses.length === 0 && (
                <EmptyState title={pick(locale, 'No courses yet', 'لسه مفيش دورات')} text={pick(locale, 'Enrol in a course to track progress here.', 'سجّل في دورة عشان تتابع تقدمك هنا.')} action={<Link href="/courses" className="btn-primary !py-2 !text-[12px]">{pick(locale, 'Browse catalogue', 'تصفح الكتالوج')}</Link>} />
              )}
              {data.enrolledCourses.map(({ course, progress: cp }) => (
                <Link key={course.id} href={`/courses/${course.slug}`} className="card-hover flex items-center gap-3 p-3.5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ink-50 text-xl" aria-hidden>{course.emoji}</span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-[13px] font-bold text-navy-950">{pick(locale, course.title, course.titleAr)}</p>
                      <span className="shrink-0 text-[10.5px] font-bold text-ink-400">{cp.done}/{cp.total}</span>
                    </div>
                    <div className="mt-1.5"><ProgressBar value={cp.pct} /></div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          <section className="card p-5" aria-labelledby="recent">
            <h2 id="recent" className="text-[13px] font-extrabold text-navy-950">{pick(locale, 'Recent activity', 'النشاط الأخير')}</h2>
            {progress.activity.length === 0 ? (
              <p className="mt-2 text-[12.5px] text-ink-500">{pick(locale, 'Your practice activity will appear here.', 'نشاطك هيظهر هنا.')}</p>
            ) : (
              <ul className="mt-3 divide-y divide-ink-100">
                {progress.activity.slice(0, 6).map((a) => (
                  <li key={a.id} className="flex items-center justify-between gap-2 py-2.5">
                    <div className="min-w-0">
                      <p className="truncate text-[12.5px] font-semibold text-navy-900">{pick(locale, a.label, a.labelAr)}</p>
                      <p className="text-[10.5px] text-ink-400">{formatDate(a.at, locale)} · {a.minutes} {pick(locale, 'min', 'دقيقة')}</p>
                    </div>
                    <span className="shrink-0 rounded-full bg-sun-50 px-2 py-0.5 text-[10.5px] font-extrabold text-sun-800">+{a.xp} XP</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        <aside className="space-y-4">
          <div className="rounded-2xl bg-navy-950 p-5 text-white">
            <div className="flex items-center justify-between">
              <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-sky-300">{pick(locale, 'Level', 'المستوى')}</p>
              <span className="badge bg-white/10 text-white">{user.level === 'unknown' ? '—' : levelLabel(user.level, locale)}</span>
            </div>
            <p className="mt-2 font-display text-2xl font-extrabold">{pick(locale, `Learner level ${xpInfo.level}`, `مستوى المتعلم ${xpInfo.level}`)}</p>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/15">
              <div className="h-full rounded-full bg-sun-400" style={{ width: `${xpInfo.pct}%` }} />
            </div>
            <p className="mt-1.5 text-[10.5px] text-white/50">{xpInfo.next - stats.xp} XP {pick(locale, 'to the next level', 'للمستوى الجاي')}</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-white/5 p-2">
                <p className="text-[15px] font-extrabold">{stats.wordsLearned}</p>
                <p className="text-[9.5px] uppercase tracking-wide text-white/40">{pick(locale, 'words known', 'كلمة معروفة')}</p>
              </div>
              <div className="rounded-lg bg-white/5 p-2">
                <p className="text-[15px] font-extrabold">{stats.quizAverage}%</p>
                <p className="text-[9.5px] uppercase tracking-wide text-white/40">{pick(locale, 'quiz average', 'متوسط الكويزات')}</p>
              </div>
            </div>
          </div>

          <MissionsPanel missions={data.missions} />

          <div className="card p-4">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-1.5 text-[12px] font-extrabold text-navy-950"><Trophy className="h-4 w-4 text-sun-500" aria-hidden /> {pick(locale, 'Badges', 'الأوسمة')}</h2>
              <Link href="/achievements" className="text-[10.5px] font-bold text-royal-700 hover:underline">{pick(locale, 'All', 'الكل')}</Link>
            </div>
            {data.achievements.length === 0 ? (
              <p className="mt-2 text-[11.5px] text-ink-500">{pick(locale, 'Complete a lesson to unlock your first badge.', 'أكمل درس عشان تفتح أول وسام.')}</p>
            ) : (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {data.achievements.slice(0, 8).map((a) => (
                  <span key={a.achievementId} className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-sun-50 text-lg" title={pick(locale, a.def.title, a.def.titleAr)} aria-label={pick(locale, a.def.title, a.def.titleAr)}>
                    {a.def.icon}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="card p-4">
            <h2 className="flex items-center gap-1.5 text-[12px] font-extrabold text-navy-950"><Star className="h-4 w-4 text-grape-500" aria-hidden /> {pick(locale, 'Weekly goal', 'هدف الأسبوع')}</h2>
            <p className="mt-1 text-[11.5px] text-ink-500">{stats.weeklyMinutes} / {user.goalMinutes ? user.goalMinutes * 7 : 140} {pick(locale, 'minutes', 'دقيقة')}</p>
            <div className="mt-1.5"><ProgressBar value={Math.min(100, Math.round((stats.weeklyMinutes / ((user.goalMinutes ?? 20) * 7)) * 100))} tone="mint" /></div>
            <div className="mt-3 flex items-end justify-between gap-1" aria-hidden>
              {stats.weekly.map((d) => {
                const max = Math.max(...stats.weekly.map((x) => x.minutes), 1);
                return (
                  <div key={d.date} className="flex flex-1 flex-col items-center gap-1">
                    <div className="w-full rounded-t bg-royal-200" style={{ height: `${Math.max(4, (d.minutes / max) * 36)}px` }} />
                    <span className="text-[8.5px] font-bold uppercase text-ink-300">{new Date(d.date + 'T00:00:00Z').toLocaleDateString(locale === 'ar' ? 'ar-EG' : 'en-GB', { weekday: 'narrow', timeZone: 'UTC' })}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </aside>
      </div>

      {data.achievements.length > 0 && (
        <p className="text-center text-[10.5px] text-ink-400">
          {pick(locale, 'Latest badge:', 'آخر وسام:')} {achievementById[data.achievements[data.achievements.length - 1].achievementId]?.title}
        </p>
      )}
    </div>
  );
}
