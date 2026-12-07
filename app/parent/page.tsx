import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ArrowRight, Clock, Flame, Star, Users } from 'lucide-react';
import { AddChildForm } from '@/components/parent/AddChildForm';
import { GoalEditor } from '@/components/parent/GoalEditor';
import { currentUser, getChildGoals, getStats, getUserProgress, listChildren } from '@/lib/db/queries';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';
import { formatDate, initials, levelLabel, pct } from '@/lib/utils';

export const metadata = pageMeta({ title: 'Parent Dashboard', description: 'Monitor your children’s learning, set weekly goals and review real activity — private by design.', path: '/parent', noIndex: true });

export default async function ParentDashboard() {
  const user = await currentUser();
  if (!user) redirect('/login?next=/parent');
  if (user.role !== 'parent' && user.role !== 'admin') redirect('/dashboard');
  const locale = await serverLocale();

  const children = await listChildren(user.id);
  const goals = await getChildGoals(user.id);
  const rows = await Promise.all(
    children.map(async (child) => {
      const [stats, p] = await Promise.all([getStats(child.id), getUserProgress(child.id)]);
      return { child, stats, p, goal: goals.find((g) => g.childId === child.id)?.weeklyMinutes ?? 60 };
    }),
  );
  const totalMinutes = rows.reduce((a, r) => a + r.stats.weeklyMinutes, 0);
  const today = new Date().toISOString().slice(0, 10);
  const activeToday = rows.filter((r) => r.p.activity.some((a) => a.at.slice(0, 10) === today)).length;
  const unitsDone = rows.reduce((a, r) => a + r.stats.unitsDone, 0);

  return (
    <div className="min-h-screen bg-ink-50/50">
      <div className="container-x max-w-6xl py-8">
        <header className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-royal-600">{pick(locale, 'Parent dashboard', 'لوحة ولي الأمر')}</p>
            <h1 className="mt-1 font-display text-2xl font-extrabold text-navy-950 sm:text-3xl">{pick(locale, `Welcome, ${user.name.split(' ')[0]}`, `أهلًا يا ${user.name.split(' ')[0]}`)}</h1>
            <p className="mt-1 text-[13px] text-ink-500">{pick(locale, 'Private progress for each child. Nothing here is shared publicly or appears in leaderboards.', 'تقدم خاص لكل طفل. مفيش حاجة هنا بتتشارك علنًا أو بتظهر في لوحات المتصدرين.')}</p>
          </div>
          <div className="flex gap-2">
            <Link href="/kids" className="btn-secondary !py-2 !text-[12px]">{pick(locale, 'Open Kids world', 'افتح عالم الأطفال')}</Link>
            <Link href="/notifications" className="btn-primary !py-2 !text-[12px]">{pick(locale, 'Inbox', 'صندوق الوارد')}</Link>
          </div>
        </header>

        <section className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4" aria-label="Family stats">
          {[
            { icon: Users, v: children.length, l: pick(locale, 'Child profiles', 'ملفات أطفال') },
            { icon: Clock, v: `${totalMinutes}m`, l: pick(locale, 'Family minutes this week', 'دقايق الأسبوع') },
            { icon: Flame, v: activeToday, l: pick(locale, 'Active today', 'نشط النهارده') },
            { icon: Star, v: unitsDone, l: pick(locale, 'Units completed', 'وحدات مكتملة') },
          ].map((s) => (
            <div key={s.l} className="card p-4">
              <s.icon className="h-4 w-4 text-royal-600" aria-hidden />
              <p className="mt-1.5 font-display text-xl font-extrabold text-navy-950">{s.v}</p>
              <p className="text-[10.5px] font-semibold text-ink-400">{s.l}</p>
            </div>
          ))}
        </section>

        <div className="mt-6 grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="space-y-4">
            <h2 className="text-[13px] font-extrabold uppercase tracking-wider text-ink-400">{pick(locale, 'Children', 'الأطفال')}</h2>
            {rows.length === 0 && (
              <div className="rounded-2xl border border-dashed border-ink-300 bg-white p-8 text-center">
                <p className="text-[13px] font-semibold text-ink-600">{pick(locale, 'No child profiles yet. Add one to start tracking real progress.', 'لسه مفيش ملفات أطفال. ضيف ملف عشان تبدأ تتابع تقدم حقيقي.')}</p>
              </div>
            )}
            {rows.map(({ child, stats, p, goal }) => {
              const weekPct = pct(stats.weeklyMinutes, goal);
              return (
                <article key={child.id} className="card overflow-hidden">
                  <div className="flex flex-wrap items-center gap-3 border-b border-ink-100 p-4">
                    <span className={`grid h-12 w-12 place-items-center rounded-2xl text-sm font-extrabold text-white ${child.avatarColor === 'sun' ? 'bg-sun-400 text-navy-900' : child.avatarColor === 'grape' ? 'bg-grape-500' : 'bg-royal-600'}`}>{initials(child.name)}</span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[14px] font-extrabold text-navy-950">{child.name}</p>
                      <p className="text-[10.5px] font-semibold text-ink-400">{child.ageGroup ?? '4-12'} · {child.level === 'unknown' ? pick(locale, 'Level not set', 'مستوى غير محدد') : levelLabel(child.level, locale)} · {pick(locale, 'Joined', 'انضم')} {formatDate(child.createdAt, locale)}</p>
                    </div>
                    <Link href={`/kids/unit/alphabet`} className="btn-primary !py-1.5 !text-[11px]">{pick(locale, 'Open their lessons', 'افتح دروسه')} <ArrowRight className="h-3 w-3 rtl:rotate-180" aria-hidden /></Link>
                  </div>
                  <div className="grid gap-4 p-4 sm:grid-cols-[1fr_240px]">
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { v: stats.xp, l: pick(locale, 'Stars', 'نجوم') },
                        { v: stats.streak, l: pick(locale, 'Day streak', 'أيام متتالية') },
                        { v: `${stats.quizAverage}%`, l: pick(locale, 'Quiz avg', 'متوسط الكويزات') },
                      ].map((s) => (
                        <div key={s.l} className="rounded-xl bg-ink-50 p-2.5 text-center">
                          <p className="font-display text-lg font-extrabold text-navy-950">{s.v}</p>
                          <p className="text-[9px] font-bold uppercase tracking-wide text-ink-400">{s.l}</p>
                        </div>
                      ))}
                      <div className="col-span-3">
                        <div className="flex justify-between text-[10px] font-bold text-ink-500">
                          <span>{pick(locale, 'Weekly goal', 'هدف الأسبوع')}</span>
                          <span>{stats.weeklyMinutes}/{goal} {pick(locale, 'min', 'دقيقة')}</span>
                        </div>
                        <div className="mt-1 h-2 overflow-hidden rounded-full bg-ink-100">
                          <div className={`h-full rounded-full ${weekPct >= 100 ? 'bg-mint-500' : weekPct >= 50 ? 'bg-sun-400' : 'bg-coral-400'}`} style={{ width: `${Math.min(100, weekPct)}%` }} />
                        </div>
                      </div>
                    </div>
                    <div>
                      <p className="text-[10px] font-extrabold uppercase tracking-wider text-ink-400">{pick(locale, 'Set weekly goal', 'حدد هدف أسبوعي')}</p>
                      <GoalEditor childId={child.id} current={goal} />
                    </div>
                  </div>
                  {p.activity[0] && (
                    <p className="border-t border-ink-100 px-4 py-2 text-[10.5px] text-ink-400">
                      {pick(locale, 'Last activity:', 'آخر نشاط:')} <span className="font-semibold text-ink-600">{pick(locale, p.activity[0].label, p.activity[0].labelAr)}</span> · {formatDate(p.activity[0].at, locale)}
                    </p>
                  )}
                </article>
              );
            })}
          </div>

          <aside className="space-y-4">
            <AddChildForm />
            <div className="card p-4">
              <h2 className="text-[11px] font-extrabold uppercase tracking-wider text-ink-400">{pick(locale, 'Safety & privacy', 'الأمان والخصوصية')}</h2>
              <ul className="mt-2 space-y-1.5 text-[11.5px] leading-5 text-ink-500">
                <li>• {pick(locale, 'Accounts are created by you, the guardian.', 'الحسابات بتتعمل منك إنت ولي الأمر.')}</li>
                <li>• {pick(locale, 'No chat, no ads, no public profile.', 'مفيش شات أو إعلانات أو ملف عام.')}</li>
                <li>• {pick(locale, 'Progress reports are visible only to you.', 'تقارير التقدم بتظهر لك إنت بس.')}</li>
                <li>• {pick(locale, 'Microphone use in speaking activities always asks permission first.', 'الميكروفون في أنشطة الكلام بيطلب إذن دايمًا.')}</li>
              </ul>
            </div>
            <div className="rounded-2xl bg-royal-600 p-4 text-white">
              <h2 className="text-[11px] font-extrabold uppercase tracking-wider text-sky-100">{pick(locale, 'Tip for parents', 'نصيحة لولي الأمر')}</h2>
              <p className="mt-1.5 text-[11.5px] leading-5 text-white/80">{pick(locale, 'Fifteen focused minutes a day beats one long weekend session. Set the goal to something your child can actually finish.', '١٥ دقيقة مركزة كل يوم أفضل من جلسة طويلة في الويكند. حدد هدف طفلك يقدر يخلصه فعلًا.')}</p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
