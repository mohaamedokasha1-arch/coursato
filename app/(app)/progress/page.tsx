import Link from 'next/link';
import { Activity, BarChart3, Clock, Flame, Target, TrendingUp, Zap } from 'lucide-react';
import { EmptyState } from '@/components/ui';
import { currentUser, getUserProgress, getStats, lastNDaysActivity } from '@/lib/db/queries';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';
import { formatMinutes, levelLabel, pct, xpToLevel } from '@/lib/utils';
import { achievements } from '@/data/achievements';

export const metadata = pageMeta({ title: 'Progress Analytics', description: 'Your learning analytics: XP, streak, quiz accuracy, weekly minutes and skill coverage.', path: '/progress', noIndex: true });

export default async function ProgressPage() {
  const locale = await serverLocale();
  const user = await currentUser();
  if (!user) return null;
  const [p, stats, daily] = await Promise.all([getUserProgress(user.id), getStats(user.id), lastNDaysActivity(14)]);
  const xpInfo = xpToLevel(stats.xp);
  const maxMin = Math.max(...daily.map((d) => d.minutes), 1);
  const byType = p.activity.reduce<Record<string, { minutes: number; xp: number; count: number }>>((acc, a) => {
    const t = a.type.split(':')[0];
    acc[t] = acc[t] ?? { minutes: 0, xp: 0, count: 0 };
    acc[t].minutes += a.minutes;
    acc[t].xp += a.xp;
    acc[t].count += 1;
    return acc;
  }, {});
  const typeRows = Object.entries(byType).sort((a, b) => b[1].minutes - a[1].minutes);
  const knownWords = p.vocab.filter((v) => v.status === 'known').length;
  const learningWords = p.vocab.filter((v) => v.status === 'learning').length;
  const quizzesByKind = p.quizzes.reduce<Record<string, { score: number; total: number; n: number }>>((acc, q) => {
    acc[q.kind] = acc[q.kind] ?? { score: 0, total: 0, n: 0 };
    acc[q.kind].score += q.score;
    acc[q.kind].total += q.total;
    acc[q.kind].n += 1;
    return acc;
  }, {});
  const earned = new Set(p.achievements.map((a) => a.achievementId));
  const relevantAchievements = achievements.filter((a) => a.audience === 'all' || a.audience === 'adults');

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-navy-950">{pick(locale, 'Progress analytics', 'تحليل التقدم')}</h1>
          <p className="mt-1 text-[13px] text-ink-500">{pick(locale, 'Every number here comes from your saved activity — nothing is estimated or invented.', 'كل رقم هنا جاي من نشاطك المحفوظ — مفيش تخمين ولا أرقام مزيفة.')}</p>
        </div>
        <Link href="/history" className="btn-secondary !py-2 !text-[12px]">{pick(locale, 'Full activity log', 'سجل النشاط كامل')}</Link>
      </header>

      {p.activity.length === 0 ? (
        <EmptyState icon={<BarChart3 className="h-6 w-6" aria-hidden />} title={pick(locale, 'No activity to chart yet', 'لسه مفيش نشاط')} text={pick(locale, 'Finish one lesson or practice session and this page fills in.', 'خلص درس أو جلسة تدريب والصفحة دي هتمتلي.')} action={<Link href="/practice" className="btn-primary !py-2 !text-[12px]">{pick(locale, 'Start practising', 'ابدأ التدريب')}</Link>} />
      ) : (
        <>
          <section className="grid grid-cols-2 gap-3 lg:grid-cols-4" aria-label="Key metrics">
            {[
              { icon: Zap, v: stats.xp, l: pick(locale, 'Total XP', 'إجمالي النقاط'), sub: `${pick(locale, 'Level', 'مستوى')} ${xpInfo.level} · ${xpInfo.pct}%` },
              { icon: Flame, v: stats.streak, l: pick(locale, 'Day streak', 'سلسلة أيام'), sub: pick(locale, 'consecutive days', 'أيام متتالية') },
              { icon: Clock, v: formatMinutes(stats.totalMinutes, locale), l: pick(locale, 'Learning time', 'وقت التعلم'), sub: `${formatMinutes(stats.weeklyMinutes, locale)} ${pick(locale, 'this week', 'الأسبوع ده')}` },
              { icon: Target, v: `${stats.quizAverage}%`, l: pick(locale, 'Quiz average', 'متوسط الكويزات'), sub: `${stats.quizCount} ${pick(locale, 'quizzes taken', 'كويز')}` },
            ].map((s) => (
              <div key={s.l} className="card p-4">
                <s.icon className="h-4 w-4 text-royal-600" aria-hidden />
                <p className="mt-1.5 font-display text-xl font-extrabold text-navy-950">{s.v}</p>
                <p className="text-[11px] font-bold text-ink-500">{s.l}</p>
                <p className="text-[10px] text-ink-400">{s.sub}</p>
              </div>
            ))}
          </section>

          <section className="card p-5" aria-labelledby="activity-chart">
            <h2 id="activity-chart" className="flex items-center gap-2 text-[13px] font-extrabold text-navy-950"><Activity className="h-4 w-4 text-royal-600" aria-hidden /> {pick(locale, 'Last 14 days', 'آخر ١٤ يوم')}</h2>
            <div className="mt-4 flex h-32 items-end gap-1.5" role="img" aria-label={daily.map((d) => `${d.date}: ${d.minutes} min`).join(', ')}>
              {daily.map((d) => (
                <div key={d.date} className="group flex flex-1 flex-col items-center justify-end gap-1">
                  <span className="text-[8px] font-bold text-transparent group-hover:text-ink-500">{d.minutes}</span>
                  <div className={d.minutes > 0 ? 'w-full rounded-t bg-gradient-to-t from-royal-500 to-sky-400' : 'w-full rounded-t bg-ink-100'} style={{ height: `${Math.max(3, (d.minutes / maxMin) * 92)}px` }} />
                  <span className="text-[8px] font-bold text-ink-300">{d.date.slice(8)}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-ink-100 pt-2 text-[10.5px] text-ink-400">
              <span>{pick(locale, 'Daily minutes', 'دقايق يومية')}</span>
              <span className="inline-flex items-center gap-1"><TrendingUp className="h-3 w-3" aria-hidden /> {pick(locale, 'Best day', 'أفضل يوم')}: {maxMin} {pick(locale, 'min', 'دقيقة')}</span>
            </div>
          </section>

          <div className="grid gap-4 sm:grid-cols-2">
            <section className="card p-5">
              <h2 className="text-[12px] font-extrabold uppercase tracking-wider text-ink-400">{pick(locale, 'Where the time goes', 'وقتك بيروح فين')}</h2>
              {typeRows.length === 0 ? (
                <p className="mt-2 text-[12px] text-ink-400">—</p>
              ) : (
                <ul className="mt-3 space-y-2.5">
                  {typeRows.slice(0, 7).map(([type, t]) => {
                    const totalMin = typeRows.reduce((a, [, x]) => a + x.minutes, 0);
                    return (
                      <li key={type}>
                        <div className="flex items-center justify-between text-[11.5px] font-semibold">
                          <span className="capitalize text-navy-900">{type.replace(/-/g, ' ')}</span>
                          <span className="text-ink-400">{formatMinutes(t.minutes, locale)}</span>
                        </div>
                        <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-ink-100"><div className="h-full rounded-full bg-mint-500" style={{ width: `${pct(t.minutes, totalMin)}%` }} /></div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>

            <section className="card p-5">
              <h2 className="text-[12px] font-extrabold uppercase tracking-wider text-ink-400">{pick(locale, 'Quiz accuracy by area', 'دقة الكويزات حسب المجال')}</h2>
              {Object.keys(quizzesByKind).length === 0 ? (
                <p className="mt-2 text-[12px] text-ink-400">{pick(locale, 'No quizzes yet.', 'لسه مفيش كويزات.')}</p>
              ) : (
                <ul className="mt-3 space-y-2.5">
                  {Object.entries(quizzesByKind).map(([kind, q]) => {
                    const a = pct(q.score, q.total);
                    return (
                      <li key={kind}>
                        <div className="flex items-center justify-between text-[11.5px] font-semibold">
                          <span className="capitalize text-navy-900">{kind.replace(/-/g, ' ')}</span>
                          <span className={a >= 70 ? 'text-mint-700' : a >= 45 ? 'text-sun-700' : 'text-coral-700'}>{a}% <span className="text-ink-300">({q.n})</span></span>
                        </div>
                        <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-ink-100"><div className={`h-full rounded-full ${a >= 70 ? 'bg-mint-500' : a >= 45 ? 'bg-sun-400' : 'bg-coral-500'}`} style={{ width: `${a}%` }} /></div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <section className="card p-5">
              <h2 className="text-[12px] font-extrabold uppercase tracking-wider text-ink-400">{pick(locale, 'Vocabulary', 'المفردات')}</h2>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-mint-50 p-3">
                  <p className="font-display text-xl font-extrabold text-mint-800">{knownWords}</p>
                  <p className="text-[10.5px] font-bold text-mint-700">{pick(locale, 'known', 'معروفة')}</p>
                </div>
                <div className="rounded-xl bg-sun-50 p-3">
                  <p className="font-display text-xl font-extrabold text-sun-800">{learningWords}</p>
                  <p className="text-[10.5px] font-bold text-sun-700">{pick(locale, 'learning', 'قيد التعلم')}</p>
                </div>
              </div>
              <Link href="/my-vocabulary" className="mt-3 inline-flex text-[11.5px] font-bold text-royal-700 hover:underline">{pick(locale, 'Open my vocabulary', 'افتح مفرداتي')}</Link>
            </section>

            <section className="card p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-[12px] font-extrabold uppercase tracking-wider text-ink-400">{pick(locale, 'Badge progress', 'تقدم الأوسمة')}</h2>
                <span className="text-[11px] font-bold text-ink-500">{earned.size}/{relevantAchievements.length}</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-1">
                {relevantAchievements.map((a) => (
                  <span key={a.id} className={`grid h-7 w-7 place-items-center rounded-lg text-sm ${earned.has(a.id) ? 'bg-sun-50' : 'bg-ink-50 grayscale opacity-40'}`} title={pick(locale, a.title, a.titleAr)} aria-hidden>
                    {a.icon}
                  </span>
                ))}
              </div>
              <p className="mt-2 text-[10.5px] text-ink-400">{pick(locale, 'Grey badges are still locked.', 'الأوسمة الرمادية لسه مقفولة.')}</p>
            </section>
          </div>
        </>
      )}
    </div>
  );
}
