import Link from 'next/link';
import { ArrowRight, CheckCircle2, Circle, Lock, Sparkles } from 'lucide-react';
import { currentUser, getAllCourses, getUserProgress } from '@/lib/db/queries';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';
import { CEFR_ORDER, cn, levelLabel } from '@/lib/utils';

export const metadata = pageMeta({ title: 'Learning Path', description: 'Your CEFR roadmap from Pre-A1 to C2, with the next course unlocked.', path: '/learning-path', noIndex: true });

export default async function LearningPathPage() {
  const locale = await serverLocale();
  const user = await currentUser();
  if (!user) return null;
  const p = await getUserProgress(user.id);
  const all = await getAllCourses();
  const enrolledIds = new Set(p.enrollments.map((e) => e.courseId));
  const userIdx = user.level === 'unknown' ? -1 : CEFR_ORDER.indexOf(user.level as (typeof CEFR_ORDER)[number]);
  const placement = p.placement[0];

  return (
    <div className="space-y-8">
      <header>
        <h1 className="font-display text-2xl font-extrabold text-navy-950">{pick(locale, 'Your learning path', 'مسار تعلمك')}</h1>
        <p className="mt-1 max-w-2xl text-[13px] leading-6 text-ink-500">
          {user.level === 'unknown'
            ? pick(locale, 'Take the placement test to set your starting point. Until then, every level stays available to explore.', 'اعمل اختبار تحديد المستوى عشان نحدد نقطة البدء. لحد ساعتها كل المستويات متاحة تستكشفها.')
            : pick(locale, `You are estimated at ${levelLabel(user.level, locale)}. The path below shows what to finish and what comes next.`, `تقديرك الحالي ${levelLabel(user.level, locale)}. المسار تحت بيوضح اللي تخلصه واللي بعده.`)}
        </p>
        {user.level === 'unknown' && (
          <Link href="/placement-test" className="btn-primary mt-3 !py-2 !text-[12.5px]">{pick(locale, 'Take the placement test', 'اعمل اختبار المستوى')}</Link>
        )}
      </header>

      <ol className="relative space-y-3 ps-6">
        <span className="absolute inset-y-2 start-[9px] w-0.5 rounded bg-ink-200" aria-hidden />
        {CEFR_ORDER.map((level, idx) => {
          const course = all.find((c) => c.level === level && c.audience === 'adults' && c.slug.match(/^(pre-a1-starter|a1-beginner|a2-elementary|b1-intermediate|b2-upper-intermediate|c1-advanced|c2-proficiency)$/));
          const isEnrolled = course ? enrolledIds.has(course.id) : false;
          const done = course ? p.lessons.filter((l) => l.courseId === course.id && l.status === 'completed').length : 0;
          const total = course ? course.modules.reduce((a, m) => a + m.lessons.length, 0) : 0;
          const complete = total > 0 && done === total;
          const locked = course ? !isEnrolled && userIdx >= 0 && idx > userIdx + 1 : true;
          return (
            <li key={level} className="relative">
              <span
                className={cn(
                  'absolute -start-6 top-5 grid h-5 w-5 place-items-center rounded-full ring-4 ring-white',
                  complete ? 'bg-mint-500 text-white' : isEnrolled ? 'bg-royal-600 text-white' : locked ? 'bg-ink-200 text-ink-400' : 'bg-white border-2 border-royal-400',
                )}
                aria-hidden
              >
                {complete ? <CheckCircle2 className="h-3 w-3" /> : isEnrolled ? <Circle className="h-2 w-2 fill-current" /> : locked ? <Lock className="h-2.5 w-2.5" /> : null}
              </span>
              <div className={cn('card p-4', locked && 'opacity-60')}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-royal-600">{levelLabel(level, locale)}</p>
                      {idx === userIdx && <span className="rounded bg-sun-100 px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wide text-sun-900">{pick(locale, 'You are here', 'إنت هنا')}</span>}
                      {isEnrolled && <span className="rounded bg-royal-50 px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wide text-royal-700">{pick(locale, 'Enrolled', 'مسجل')}</span>}
                    </div>
                    <h2 className="mt-0.5 text-[14.5px] font-bold text-navy-950">{course ? pick(locale, course.title, course.titleAr) : '—'}</h2>
                  </div>
                  {course && (
                    <Link href={isEnrolled ? `/learn/${course.id}/${course.modules[0]?.lessons[0]?.id}` : `/courses/${course.slug}`} className={cn('inline-flex items-center gap-1 text-[11.5px] font-bold', locked ? 'pointer-events-none text-ink-400' : 'text-royal-700 hover:underline')}>
                      {complete ? pick(locale, 'Review', 'راجع') : isEnrolled ? pick(locale, 'Continue', 'كمّل') : pick(locale, 'Open course', 'افتح الدورة')}
                      <ArrowRight className="h-3 w-3 rtl:rotate-180" aria-hidden />
                    </Link>
                  )}
                </div>
                {course && (
                  <div className="mt-2.5 flex items-center gap-2">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink-100">
                      <div className={cn('h-full rounded-full', complete ? 'bg-mint-500' : 'bg-royal-400')} style={{ width: `${total ? Math.round((done / total) * 100) : 0}%` }} />
                    </div>
                    <span className="text-[10.5px] font-bold text-ink-400">{done}/{total}</span>
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      {placement && (
        <div className="rounded-2xl border border-ink-200 bg-white p-4">
          <h2 className="text-[12px] font-extrabold uppercase tracking-wider text-ink-400">{pick(locale, 'Last placement result', 'آخر نتيجة تحديد مستوى')}</h2>
          <p className="mt-1 text-[13px] text-ink-600">
            {levelLabel(placement.level, locale)} · {placement.score}/{placement.total} {pick(locale, 'points', 'نقطة')}
          </p>
          <Link href="/placement-test" className="mt-1 inline-flex items-center gap-1 text-[11.5px] font-bold text-royal-700 hover:underline">{pick(locale, 'Retake', 'أعِد')} <ArrowRight className="h-3 w-3 rtl:rotate-180" aria-hidden /></Link>
        </div>
      )}

      <div className="rounded-2xl bg-gradient-to-br from-royal-600 to-grape-600 p-5 text-white sm:flex sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-sun-300" aria-hidden />
          <div>
            <h2 className="font-display text-base font-extrabold">{pick(locale, 'Specialist courses alongside the levels', 'دورات متخصصة جانب المستويات')}</h2>
            <p className="mt-0.5 text-[12px] leading-5 text-white/70">{pick(locale, 'Interview, business, travel, programming and more — independent of your CEFR stage.', 'مقابلات وبيزنس وسفر وبرمجة وأكتر — مستقلة عن مرحلتك.')}</p>
          </div>
        </div>
        <Link href="/courses" className="mt-3 inline-flex shrink-0 rounded-lg bg-white/15 px-3 py-2 text-[11.5px] font-bold hover:bg-white/25 sm:mt-0">{pick(locale, 'See specialists', 'شوف المتخصصة')}</Link>
      </div>
    </div>
  );
}
