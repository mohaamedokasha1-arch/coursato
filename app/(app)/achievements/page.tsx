import { Trophy, Lock } from 'lucide-react';
import { currentUser, getStats, getUserProgress } from '@/lib/db/queries';
import { achievements } from '@/data/achievements';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';
import { formatDate } from '@/lib/utils';

export const metadata = pageMeta({ title: 'Achievements', description: 'Badges you have earned and the ones still within reach.', path: '/achievements', noIndex: true });

export default async function AchievementsPage() {
  const locale = await serverLocale();
  const user = await currentUser();
  if (!user) return null;
  const [p, stats] = await Promise.all([getUserProgress(user.id), getStats(user.id)]);
  const earnedMap = new Map(p.achievements.map((a) => [a.achievementId, a.at]));
  const audience = user.audience;
  const relevant = achievements.filter((a) => a.audience === 'all' || a.audience === audience);
  const earnedCount = relevant.filter((a) => earnedMap.has(a.id)).length;
  const current: Record<string, number> = {
    lessons: stats.completedLessons,
    streak: stats.streak,
    words: stats.wordsLearned,
    units: stats.unitsDone,
    quizzes: stats.perfectQuizzes,
    course: p.certificates.length,
    xp: stats.xp,
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-navy-950">{pick(locale, 'Achievements', 'الإنجازات')}</h1>
          <p className="mt-1 text-[13px] text-ink-500">{pick(locale, 'Badges unlock from real saved activity only — no simulated awards.', 'الأوسمة بتتفتح من نشاط محفوظ حقيقي بس — مفيش جوائز وهمية.')}</p>
        </div>
        <span className="rounded-full bg-sun-50 px-3 py-1.5 text-[12px] font-extrabold text-sun-900">{earnedCount}/{relevant.length} {pick(locale, 'unlocked', 'مفتوح')}</span>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {relevant.map((a) => {
          const earnedAt = earnedMap.get(a.id);
          const prog = Math.min(100, Math.round(((current[a.criteria.kind] ?? 0) / a.criteria.value) * 100));
          return (
            <article key={a.id} className={`card p-5 ${earnedAt ? 'border-sun-200 bg-gradient-to-br from-sun-50/60 to-white' : ''}`}>
              <div className="flex items-start justify-between gap-2">
                <span className={`grid h-12 w-12 place-items-center rounded-2xl text-2xl ${earnedAt ? 'bg-sun-100' : 'bg-ink-50 opacity-50 grayscale'}`} aria-hidden>{a.icon}</span>
                {earnedAt ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-mint-100 px-2 py-0.5 text-[9.5px] font-extrabold uppercase tracking-wide text-mint-800">+{a.xp} XP</span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full bg-ink-100 px-2 py-0.5 text-[9.5px] font-extrabold uppercase tracking-wide text-ink-400"><Lock className="h-2.5 w-2.5" aria-hidden /> {pick(locale, 'Locked', 'مقفول')}</span>
                )}
              </div>
              <h2 className="mt-2.5 text-[14px] font-bold text-navy-950">{pick(locale, a.title, a.titleAr)}</h2>
              <p className="mt-0.5 text-[11.5px] leading-5 text-ink-500">{pick(locale, a.description, a.descriptionAr)}</p>
              {earnedAt ? (
                <p className="mt-2 text-[10.5px] font-bold text-mint-700">{pick(locale, 'Earned', 'اتحققت')} {formatDate(earnedAt, locale)}</p>
              ) : (
                <div className="mt-2.5">
                  <div className="flex justify-between text-[9.5px] font-bold text-ink-400"><span>{current[a.criteria.kind] ?? 0}/{a.criteria.value}</span><span>{prog}%</span></div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-ink-100"><div className="h-full rounded-full bg-royal-400" style={{ width: `${prog}%` }} /></div>
                </div>
              )}
            </article>
          );
        })}
      </div>

      <div className="rounded-2xl border border-ink-200 bg-white p-5">
        <h2 className="flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-wider text-ink-400"><Trophy className="h-4 w-4" aria-hidden /> {pick(locale, 'How XP works', 'النقاط بتتحسب إزاي')}</h2>
        <p className="mt-1.5 text-[12px] leading-6 text-ink-500">
          {pick(locale, 'Lessons award 15–30 XP, quizzes 10–25 XP, courses finish with a certificate. XP levels up every few hundred points — see the bar in your dashboard.', 'الدروس بتدي ١٥–٣٠ نقطة، والكويزات ١٠–٢٥، والدورة بتخلص بشهادة. النقاط بترفع مستواك كل كام مية نقطة — شوف الشريط في لوحة التحكم.')}
        </p>
      </div>
    </div>
  );
}
