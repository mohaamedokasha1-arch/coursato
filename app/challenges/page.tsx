import Link from 'next/link';
import { ArrowRight, CheckCircle2, Circle, Flame, Sparkles, Target, Trophy } from 'lucide-react';
import { PageHeader, ProgressBar, Stat } from '@/components/ui';
import { currentUser, getStats, getUserProgress } from '@/lib/db/queries';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';
import { grammarTopics } from '@/data/grammar';

export const metadata = pageMeta({
  title: 'Weekly Challenges — COURSENO',
  description: 'Five concrete weekly challenges: a five-day streak, a perfect quiz, a new grammar topic, twenty saved words and a conversation out loud.',
  path: '/challenges',
});

const today = () => new Date().toISOString().slice(0, 10);
const startOfWeek = () => {
  const d = new Date();
  const day = d.getUTCDay(); // 0 Sun
  const diff = day === 0 ? 0 : day; // week starts Sunday
  d.setUTCDate(d.getUTCDate() - diff);
  return d.toISOString().slice(0, 10);
};

export default async function ChallengesPage() {
  const locale = await serverLocale();
  const user = await currentUser();
  const stats = user ? await getStats(user.id) : null;
  const progress = user ? await getUserProgress(user.id) : null;

  const weekStart = startOfWeek();
  const weekActivity = progress?.activity.filter((a) => a.at.slice(0, 10) >= weekStart) ?? [];
  const weekDays = new Set(weekActivity.map((a) => a.at.slice(0, 10)));
  const weekQuizzes = progress?.quizzes.filter((q) => q.at.slice(0, 10) >= weekStart) ?? [];
  const perfectQuiz = weekQuizzes.find((q) => q.score === q.total && q.total >= 5);
  const grammarThisWeek = weekActivity.filter((a) => a.type.startsWith('grammar')).length;
  const wordsThisWeek = progress?.vocab.filter((v) => v.status === 'known').length ?? 0;
  const spokeThisWeek = weekActivity.some((a) => a.type.includes('speak') || a.type.includes('conversation'));

  const challenges = [
    {
      id: 'streak',
      title: pick(locale, 'Five-day streak', 'سلسلة خمس أيام'),
      titleAr: 'سلسلة خمس أيام',
      desc: pick(locale, 'Study on five different days this week. Ten minutes counts.', 'ذاكر في خمس أيام مختلفة الأسبوع ده. عشر دقايق بتتحسب.'),
      target: 5,
      done: Math.min(weekDays.size, 5),
      unit: pick(locale, 'days', 'أيام'),
      href: '/dashboard',
      icon: Flame,
      tone: 'text-coral-600 bg-coral-50',
    },
    {
      id: 'perfect',
      title: pick(locale, 'Perfect quiz', 'كويز كامل'),
      titleAr: 'كويز كامل',
      desc: pick(locale, 'Get every question right in any quiz with five or more questions.', 'جيب كل الأسئلة صح في أي كويز فيه خمس أسئلة أو أكتر.'),
      target: 1,
      done: perfectQuiz ? 1 : 0,
      unit: pick(locale, 'quiz', 'كويز'),
      href: '/practice',
      icon: Target,
      tone: 'text-sun-700 bg-sun-100',
    },
    {
      id: 'grammar',
      title: pick(locale, 'New grammar topic', 'موضوع جرامر جديد'),
      titleAr: 'موضوع جرامر جديد',
      desc: pick(locale, 'Finish one full grammar exercise outside your comfort level.', 'خلّص تمرين جرامر كامل بره منطقة الراحة.'),
      target: 1,
      done: Math.min(grammarThisWeek, 1),
      unit: pick(locale, 'topic', 'موضوع'),
      href: '/practice/grammar',
      icon: Sparkles,
      tone: 'text-grape-700 bg-grape-50',
    },
    {
      id: 'words',
      title: pick(locale, 'Twenty known words', 'عشرين كلمة معروفة'),
      titleAr: 'عشرين كلمة معروفة',
      desc: pick(locale, 'Mark twenty words as known — from word cards, not guesswork.', 'علّم عشرين كلمة إنك عارفها — من كروت الكلمات، مش تخمين.'),
      target: 20,
      done: Math.min(wordsThisWeek, 20),
      unit: pick(locale, 'words', 'كلمة'),
      href: '/practice/vocabulary/my-words',
      icon: CheckCircle2,
      tone: 'text-mint-700 bg-mint-50',
    },
    {
      id: 'speak',
      title: pick(locale, 'Say it out loud', 'قولها بصوت عالي'),
      titleAr: 'قولها بصوت عالي',
      desc: pick(locale, 'Complete one conversation or speaking drill this week.', 'خلّص محادثة أو تدريب نطق واحد الأسبوع ده.'),
      target: 1,
      done: spokeThisWeek ? 1 : 0,
      unit: pick(locale, 'session', 'جلسة'),
      href: '/practice/conversation',
      icon: Trophy,
      tone: 'text-royal-700 bg-royal-50',
    },
  ];

  const complete = challenges.filter((c) => c.done >= c.target).length;
  const featured = grammarTopics[new Date().getUTCDate() % grammarTopics.length];

  return (
    <>
      <PageHeader
        eyebrow={pick(locale, 'Challenges', 'التحديات')}
        title={pick(locale, 'Five challenges. Seven days.', 'خمس تحديات. سبع أيام.')}
        text={pick(locale, 'Challenges are not a leaderboard. They are a short list of things that are worth doing this week — and a record of which ones you finished.', 'التحديات مش لوحة متصدرين. هي قائمة قصيرة بحاجات تستاهل تتعمل الأسبوع ده — وسجل باللي خلصته.')}
        tone="soft"
      />
      <div className="container-x py-10">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="card flex items-center gap-3 p-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-950 font-display text-lg font-extrabold text-white">{complete}<span className="text-[11px] text-white/50">/5</span></div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wide text-ink-400">{pick(locale, 'Completed', 'خلصت')}</p>
              <p className="text-[12.5px] font-semibold text-navy-950">{complete === 5 ? pick(locale, 'Full sweep this week.', 'الأسبوع كامل.') : pick(locale, `${5 - complete} left this week.`, `${5 - complete} فاضل الأسبوع ده.`)}</p>
            </div>
          </div>
          <Stat label={pick(locale, 'Active days this week', 'أيام نشاط الأسبوع')} value={weekDays.size} hint={`/ 7 ${pick(locale, 'days', 'أيام')}`} tone="royal" />
          <Stat label={pick(locale, 'Current streak', 'السلسلة الحالية')} value={stats?.streak ?? 0} hint={pick(locale, 'consecutive days', 'أيام متتالية')} tone="royal" />
        </div>

        {!user && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-sun-200 bg-sun-50 px-4 py-3">
            <p className="text-[12px] font-semibold text-sun-900">{pick(locale, 'Sign in to track which challenges you have finished.', 'سجّل دخول عشان تتتبع التحديات اللي خلصتها.')}</p>
            <Link href="/login" className="btn-sun !py-1.5 !text-[11.5px]">{pick(locale, 'Sign in', 'دخول')}</Link>
          </div>
        )}

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {challenges.map((c) => {
            const pct = Math.round((c.done / c.target) * 100);
            const done = c.done >= c.target;
            return (
              <article key={c.id} className={`card p-4 ${done ? 'border-mint-200 bg-mint-50/40' : ''}`}>
                <div className="flex items-start justify-between gap-2">
                  <span className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${c.tone}`}><c.icon className="h-4 w-4" aria-hidden /></span>
                  {done ? <CheckCircle2 className="h-4 w-4 text-mint-600" aria-hidden /> : <Circle className="h-4 w-4 text-ink-200" aria-hidden />}
                </div>
                <h2 className="mt-2 text-[14px] font-extrabold leading-snug text-navy-950">{c.title}</h2>
                <p className="mt-1 text-[11.5px] leading-5 text-ink-500">{c.desc}</p>
                <div className="mt-3">
                  <ProgressBar value={pct} tone={done ? 'mint' : 'royal'} />
                  <p className="mt-1 text-[10.5px] font-semibold text-ink-400">{c.done} / {c.target} {c.unit}</p>
                </div>
                <Link href={c.href} className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-royal-700 hover:underline">
                  {done ? pick(locale, 'Do it again', 'اعملها تاني') : pick(locale, 'Start', 'ابدأ')} <ArrowRight className="h-3 w-3 rtl:rotate-180" aria-hidden />
                </Link>
              </article>
            );
          })}

          <article className="rounded-2xl bg-navy-950 p-4 text-white">
            <p className="text-[10px] font-extrabold uppercase tracking-wider text-sky-300">{pick(locale, 'Bonus: topic of the day', 'بونص: موضوع اليوم')}</p>
            <h2 className="mt-1.5 font-display text-base font-extrabold leading-snug">{pick(locale, featured.title, featured.titleAr)}</h2>
            <p className="mt-1 line-clamp-3 text-[11px] leading-5 text-white/60">{pick(locale, featured.summary, featured.summaryAr)}</p>
            <Link href={`/practice/grammar/${featured.slug}`} className="mt-3 inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1.5 text-[11px] font-bold hover:bg-white/20">
              {pick(locale, 'Open topic', 'افتح الموضوع')} <ArrowRight className="h-3 w-3 rtl:rotate-180" aria-hidden />
            </Link>
          </article>
        </div>

        <div className="mt-8 rounded-2xl border border-ink-200 bg-white p-5">
          <h2 className="font-display text-base font-extrabold text-navy-950">{pick(locale, 'How scoring works', 'النقاط بتتحسب إزاي')}</h2>
          <p className="mt-1 text-[11.5px] leading-6 text-ink-500">
            {pick(
              locale,
              'Challenges read your real activity log — the same records that drive XP and streaks elsewhere. Nothing here is a separate score you can game. If you studied on five days, the day counter shows five; if you did not, it shows what you actually did.',
              'التحديات بتقرأ سجل نشاطك الحقيقي — نفس السجلات اللي بتدير النقاط والسلاسل في باقي الصفحات. مفيش هنا نقاط منفصلة تقدر تتلاعب بيها. لو ذاكرت خمس أيام، العداد هيبان خمسة؛ لو لأ، هيبان اللي عملته فعلًا.',
            )}
          </p>
          <p className="mt-2 text-[10.5px] text-ink-400">{pick(locale, 'Week resets Sunday 00:00 UTC.', 'الأسبوع بيبدأ يوم الحد ٠٠:٠٠ UTC.')} {today()}</p>
        </div>
      </div>
    </>
  );
}
