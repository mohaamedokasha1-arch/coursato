import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';
import { EmptyState, ProgressBar } from '@/components/ui';
import { currentUser, courseProgressFor, getAllCourses, getUserProgress } from '@/lib/db/queries';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';
import { formatDate } from '@/lib/utils';

export const metadata = pageMeta({ title: 'My Courses', description: 'Your enrolled COURSENO courses and progress.', path: '/my-courses', noIndex: true });

export default async function MyCoursesPage() {
  const locale = await serverLocale();
  const user = await currentUser();
  if (!user) return null;
  const p = await getUserProgress(user.id);
  const all = await getAllCourses();
  const rows = await Promise.all(
    p.enrollments.map(async (e) => {
      const course = all.find((c) => c.id === e.courseId);
      if (!course) return null;
      const cp = await courseProgressFor(user.id, e.courseId);
      const flat = course.modules.flatMap((m) => m.lessons);
      const doneIds = new Set(p.lessons.filter((l) => l.courseId === e.courseId && l.status === 'completed').map((l) => l.lessonId));
      const next = flat.find((l) => !doneIds.has(l.id)) ?? flat[0];
      return { course, cp, next, at: e.at };
    }),
  );
  const enrolled = rows.filter(Boolean) as NonNullable<(typeof rows)[number]>[];
  const enrolledIds = new Set(enrolled.map((r) => r.course.id));
  const suggestions = all.filter((c) => c.published && !enrolledIds.has(c.id) && c.audience === 'adults').slice(0, 3);

  return (
    <div className="space-y-8">
      <header>
        <h1 className="font-display text-2xl font-extrabold text-navy-950">{pick(locale, 'My courses', 'دوراتي')}</h1>
        <p className="mt-1 text-[13px] text-ink-500">{pick(locale, 'Everything you are enrolled in, with the next lesson ready to open.', 'كل اللي مسجل فيه، والدرس الجاي جاهز تفتحه.')}</p>
      </header>

      {enrolled.length === 0 ? (
        <EmptyState
          icon={<BookOpen className="h-6 w-6" aria-hidden />}
          title={pick(locale, 'You have not enrolled yet', 'لسه ماسجلتش')}
          text={pick(locale, 'Pick a course from the catalogue — enrollment is free and progress starts saving instantly.', 'اختار دورة من الكتالوج — التسجيل مجاني والتقدم بيتحفظ فورًا.')}
          action={<Link href="/courses" className="btn-primary !py-2 !text-[12.5px]">{pick(locale, 'Browse courses', 'تصفح الدورات')}</Link>}
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {enrolled.map(({ course, cp, next, at }) => (
            <article key={course.id} className="card flex flex-col p-5">
              <div className="flex items-start gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ink-50 text-xl" aria-hidden>{course.emoji}</span>
                <div className="min-w-0">
                  <p className="text-[9.5px] font-extrabold uppercase tracking-wider text-ink-400">{course.level} · {formatDate(at, locale)}</p>
                  <h2 className="text-[14.5px] font-bold leading-snug text-navy-950">{pick(locale, course.title, course.titleAr)}</h2>
                </div>
              </div>
              <div className="mt-3">
                <div className="flex justify-between text-[10.5px] font-bold text-ink-500"><span>{cp.done}/{cp.total} {pick(locale, 'lessons', 'دروس')}</span><span>{cp.pct}%</span></div>
                <div className="mt-1"><ProgressBar value={cp.pct} tone={cp.pct === 100 ? 'mint' : 'royal'} /></div>
              </div>
              {cp.pct === 100 ? (
                <Link href="/certificates" className="btn-secondary mt-4 !py-2 !text-[12px]">{pick(locale, 'View certificate', 'شوف الشهادة')}</Link>
              ) : (
                <Link href={`/learn/${course.id}/${next?.id}`} className="btn-primary mt-4 !py-2 !text-[12px]">
                  {pick(locale, 'Continue', 'كمّل')} · {pick(locale, next?.title ?? '', next?.titleAr ?? '')} <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden />
                </Link>
              )}
            </article>
          ))}
        </div>
      )}

      {suggestions.length > 0 && (
        <section aria-labelledby="suggest">
          <h2 id="suggest" className="text-[13px] font-extrabold uppercase tracking-wider text-ink-400">{pick(locale, 'Add another path', 'ضيف مسار تاني')}</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {suggestions.map((c) => (
              <Link key={c.id} href={`/courses/${c.slug}`} className="card-hover p-4">
                <span className="text-xl" aria-hidden>{c.emoji}</span>
                <p className="mt-1 text-[12.5px] font-bold text-navy-950">{pick(locale, c.title, c.titleAr)}</p>
                <p className="text-[10.5px] text-ink-400">{c.level.toUpperCase()} · {c.hours}h</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
