import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BookOpen, CheckCircle2, Clock, GraduationCap, Layers, Target } from 'lucide-react';
import { Breadcrumbs, LevelChip } from '@/components/ui';
import { EnrollButton } from '@/components/courses/EnrollButton';
import { getAllCourses, currentUser, getUserProgress } from '@/lib/db/queries';
import { courses, courseLessons } from '@/data/courses';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const course = (await getAllCourses()).find((c) => c.slug === slug);
  if (!course) return pageMeta({ title: 'Course not found', description: 'Course not found', path: `/courses/${slug}`, noIndex: true });
  return pageMeta({
    title: `${course.title} — ${course.level.toUpperCase()} Course`,
    description: `${course.tagline} ${course.description}`,
    path: `/courses/${course.slug}`,
    type: 'article',
  });
}

const KIND_LABEL: Record<string, { en: string; ar: string }> = {
  grammar: { en: 'Grammar', ar: 'جرامر' },
  vocabulary: { en: 'Vocabulary', ar: 'مفردات' },
  reading: { en: 'Reading', ar: 'قراءة' },
  listening: { en: 'Listening', ar: 'استماع' },
  writing: { en: 'Writing', ar: 'كتابة' },
  speaking: { en: 'Speaking', ar: 'محادثة' },
  conversation: { en: 'Conversation', ar: 'حوار' },
  pronunciation: { en: 'Pronunciation', ar: 'نطق' },
  review: { en: 'Review', ar: 'مراجعة' },
  assessment: { en: 'Assessment', ar: 'تقييم' },
  custom: { en: 'Lesson', ar: 'درس' },
};

const LEVEL_ORDER = ['pre-a1', 'a1', 'a2', 'b1', 'b2', 'c1', 'c2'];

export default async function CourseDetail({ params }: Params) {
  const { slug } = await params;
  const all = await getAllCourses();
  const course = all.find((c) => c.slug === slug);
  if (!course) notFound();
  const locale = await serverLocale();
  const user = await currentUser();
  const progress = user ? await getUserProgress(user.id) : null;
  const enrolled = Boolean(progress?.enrollments.some((e) => e.courseId === course.id));
  const doneIds = new Set(progress?.lessons.filter((l) => l.courseId === course.id && l.status === 'completed').map((l) => l.lessonId));
  const flat = courseLessons(course);
  const completed = flat.filter((f) => doneIds.has(f.lesson.id)).length;
  const firstLessonId = flat[0]?.lesson.id;
  const nextLesson = flat.find((f) => !doneIds.has(f.lesson.id)) ?? flat[0];
  const totalMinutes = flat.reduce((a, f) => a + f.lesson.minutes, 0);

  return (
    <>
      <div className="border-b border-ink-100 bg-gradient-to-b from-royal-50/70 to-white">
        <div className="container-x py-10">
          <Breadcrumbs items={[{ label: pick(locale, 'Courses', 'الدورات'), href: '/courses' }, { label: pick(locale, course.title, course.titleAr) }]} />
          <div className="mt-4 grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
            <div>
              <div className="flex items-center gap-3">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-3xl shadow-card" aria-hidden>{course.emoji}</span>
                <div className="flex flex-wrap items-center gap-2">
                  <LevelChip level={course.level} locale={locale} />
                  <span className="badge bg-white text-ink-500">{course.audience === 'kids' ? 'COURSENO Kids' : pick(locale, 'Adults', 'كبار')}</span>
                  {course.featured && <span className="badge bg-sun-100 text-sun-900">{pick(locale, 'Popular', 'مميزة')}</span>}
                </div>
              </div>
              <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl">{pick(locale, course.title, course.titleAr)}</h1>
              <p className="mt-2 max-w-2xl text-[15px] leading-7 text-ink-600">{pick(locale, course.tagline, course.taglineAr)}</p>
              <p className="mt-3 max-w-2xl text-[13.5px] leading-7 text-ink-500">{pick(locale, course.description, course.descriptionAr)}</p>

              <dl className="mt-6 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { icon: Layers, v: `${course.modules.length}`, l: pick(locale, 'modules', 'وحدات') },
                  { icon: BookOpen, v: `${flat.length}`, l: pick(locale, 'lessons', 'دروس') },
                  { icon: Clock, v: `${Math.round(totalMinutes / 60)}h`, l: pick(locale, 'of content', 'محتوى') },
                  { icon: GraduationCap, v: course.certifies ? 'PDF' : '—', l: pick(locale, 'certificate', 'شهادة') },
                ].map((s) => (
                  <div key={s.l} className="rounded-xl border border-ink-200 bg-white px-3 py-2.5">
                    <s.icon className="h-4 w-4 text-royal-500" aria-hidden />
                    <dt className="mt-1 text-[9.5px] font-bold uppercase tracking-wide text-ink-400">{s.l}</dt>
                    <dd className="text-[15px] font-extrabold text-navy-950">{s.v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <aside>
              <div className="sticky top-24 rounded-2xl border border-ink-200 bg-white p-5 shadow-card">
                {enrolled ? (
                  <>
                    <div className="mb-3 flex items-center justify-between text-[11px] font-bold text-ink-500">
                      <span>{pick(locale, 'Your progress', 'تقدمك')}</span>
                      <span>{completed}/{flat.length}</span>
                    </div>
                    <div className="mb-4 h-2 overflow-hidden rounded-full bg-ink-100">
                      <div className="h-full rounded-full bg-mint-500" style={{ width: `${flat.length ? Math.round((completed / flat.length) * 100) : 0}%` }} />
                    </div>
                  </>
                ) : null}
                <EnrollButton courseId={course.id} firstLessonId={(enrolled ? nextLesson : flat[0])?.lesson.id ?? firstLessonId} enrolled={enrolled} signedIn={Boolean(user)} kids={course.audience === 'kids'} />
                <ul className="mt-4 space-y-1.5 border-t border-ink-100 pt-3 text-[11.5px] text-ink-500">
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-mint-600" aria-hidden /> {pick(locale, 'Bilingual explanations', 'شرح بالعربي والإنجليزي')}</li>
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-mint-600" aria-hidden /> {pick(locale, 'Interactive exercises with feedback', 'تمارين تفاعلية مع تصحيح')}</li>
                  <li className="flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-mint-600" aria-hidden /> {pick(locale, 'Works offline-friendly, no paid APIs', 'شغال بدون خدمات مدفوعة')}</li>
                </ul>
                {course.prerequisite && (
                  <p className="mt-3 rounded-xl bg-sun-50 px-3 py-2 text-[11px] leading-4 text-sun-900">
                    {pick(locale, 'Recommended before this course: ', 'يفضل قبل الدورة دي: ')}
                    {(() => {
                      const pre = all.find((c) => c.id === course.prerequisite);
                      return pre ? <Link href={`/courses/${pre.slug}`} className="font-bold underline">{pick(locale, pre.title, pre.titleAr)}</Link> : course.prerequisite;
                    })()}
                  </p>
                )}
              </div>
            </aside>
          </div>
        </div>
      </div>

      <div className="container-x grid gap-10 py-12 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div>
          <section aria-labelledby="curriculum">
            <h2 id="curriculum" className="font-display text-xl font-extrabold text-navy-950">{pick(locale, 'Curriculum', 'المنهج')}</h2>
            <p className="mt-1 text-[12.5px] text-ink-500">{pick(locale, 'Every lesson opens a real practice page — the same content used inside the course.', 'كل درس بيفتح صفحة تدريب حقيقية — نفس المحتوى المستخدم جوه الدورة.')}</p>
            <div className="mt-4 space-y-3">
              {course.modules.map((m, mi) => (
                <details key={m.id} className="group rounded-2xl border border-ink-200 bg-white" open={mi === 0}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-4 py-3.5">
                    <span className="flex items-center gap-2.5">
                      <span className="grid h-7 w-7 place-items-center rounded-lg bg-royal-50 text-[11px] font-extrabold text-royal-700">{mi + 1}</span>
                      <span>
                        <span className="block text-[13.5px] font-bold text-navy-950">{pick(locale, m.title, m.titleAr)}</span>
                        <span className="block text-[10.5px] text-ink-400">{m.lessons.length} {pick(locale, 'lessons', 'دروس')} · {m.lessons.reduce((a, l) => a + l.minutes, 0)} {pick(locale, 'min', 'دقيقة')}</span>
                      </span>
                    </span>
                    <span className="text-[10px] font-bold text-ink-400 group-open:hidden">{pick(locale, 'Open', 'افتح')}</span>
                  </summary>
                  <ul className="border-t border-ink-100 px-2 py-1.5">
                    {m.lessons.map((l) => {
                      const isDone = doneIds.has(l.id);
                      return (
                        <li key={l.id}>
                          <Link href={`/learn/${course.id}/${l.id}`} className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 hover:bg-ink-50">
                            <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full ${isDone ? 'bg-mint-100 text-mint-700' : 'bg-ink-100 text-ink-400'}`}>
                              {isDone ? <CheckCircle2 className="h-3 w-3" aria-hidden /> : <BookOpen className="h-2.5 w-2.5" aria-hidden />}
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-[12.5px] font-semibold text-navy-900">{pick(locale, l.title, l.titleAr)}</span>
                              <span className="block text-[10px] text-ink-400">{KIND_LABEL[l.kind]?.[locale] ?? l.kind} · {l.minutes} {pick(locale, 'min', 'دقيقة')} · +{l.xp} XP</span>
                            </span>
                            {isDone && <span className="text-[9px] font-extrabold uppercase tracking-wide text-mint-600">{pick(locale, 'done', 'خلص')}</span>}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </details>
              ))}
            </div>
          </section>

          <section aria-labelledby="related-courses" className="mt-12">
            <h2 id="related-courses" className="font-display text-xl font-extrabold text-navy-950">{pick(locale, 'Other courses', 'كورسات تانية')}</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {all
                .filter((c) => c.slug !== course.slug)
                .map((c) => ({ c, d: (c.audience === course.audience ? 0 : 10) + Math.abs(LEVEL_ORDER.indexOf(c.level) - LEVEL_ORDER.indexOf(course.level)) }))
                .sort((a, b) => a.d - b.d)
                .slice(0, 3)
                .map(({ c }) => (
                  <Link key={c.id} href={`/courses/${c.slug}`} className="card-hover group flex flex-col p-4">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-ink-400">{c.level}</span>
                    <span className="mt-1 text-[13.5px] font-bold leading-snug text-navy-950 group-hover:text-royal-700">{pick(locale, c.title, c.titleAr)}</span>
                    <span className="mt-1 line-clamp-2 text-[11.5px] leading-5 text-ink-500">{pick(locale, c.tagline, c.taglineAr)}</span>
                  </Link>
                ))}
            </div>
            <Link href="/courses" className="mt-4 inline-flex text-[12px] font-bold text-royal-700 hover:underline">
              {pick(locale, 'See all courses', 'شوف كل الكورسات')} →
            </Link>
          </section>
        </div>

        <aside className="space-y-4">
          <div className="card p-5">
            <h2 className="flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-wider text-ink-400"><Target className="h-4 w-4" aria-hidden /> {pick(locale, 'What you will be able to do', 'هتكون قادر تعمل إيه')}</h2>
            <ul className="mt-3 space-y-2">
              {(locale === 'ar' ? course.objectivesAr : course.objectives).map((o) => (
                <li key={o} className="flex items-start gap-2 text-[12.5px] leading-5 text-ink-600">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-mint-600" aria-hidden /> {o}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-navy-950 p-5 text-white">
            <h2 className="text-[11px] font-extrabold uppercase tracking-wider text-sky-300">{pick(locale, 'Honest pricing', 'سعر صريح')}</h2>
            <p className="mt-2 text-[12.5px] leading-6 text-white/70">
              {pick(locale, 'Core learning is free during public beta. Certificates cost nothing either.', 'التعلم الأساسي مجاني في مرحلة البيتا العامة، والشهادات كذلك بدون مقابل.')}
            </p>
            <Link href="/pricing" className="mt-3 inline-flex text-[11.5px] font-bold text-sky-300 hover:underline">{pick(locale, 'See the pricing page', 'شوف صفحة الأسعار')}</Link>
          </div>
        </aside>
      </div>
    </>
  );
}
