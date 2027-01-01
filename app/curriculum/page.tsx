import Link from 'next/link';
import { ArrowRight, GraduationCap } from 'lucide-react';
import { STAGES, SUBJECTS, lessonCount } from '@/lib/curriculum';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'المناهج الدراسية — من الأول الابتدائي للثالث الثانوي',
  description:
    'مناهج كل المراحل الدراسية: عربي، رياضيات، علوم وإنجليزي، مع مدرس ذكي يشرح خطوة بخطوة. مجاني بالكامل.',
  path: '/curriculum',
});

export default async function CurriculumPage() {
  const locale = await serverLocale();
  return (
    <div className="container-x py-12">
      <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-royal-700">
        {pick(locale, 'School curriculum', 'المناهج الدراسية')}
      </p>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-navy-950 sm:text-4xl">
        {pick(locale, 'Every stage, every subject, one place', 'كل المراحل وكل المواد في مكان واحد')}
      </h1>
      <p className="mt-3 max-w-2xl text-[14px] leading-7 text-ink-600">
        {pick(
          locale,
          'Pick your stage, then your grade, then the subject. Every lesson opens with an explanation and an AI teacher that answers your questions one step at a time.',
          'اختار مرحلتك، بعدها صفك، بعدها المادة. كل درس فيه شرح، ومدرس ذكي يجاوب على أسئلتك خطوة بخطوة.',
        )}
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {SUBJECTS.map((s) => (
          <span key={s.id} className={`rounded-full px-3 py-1.5 text-[11.5px] font-bold ${s.tint}`}>
            {s.emoji} {pick(locale, s.name, s.nameAr)}
          </span>
        ))}
      </div>

      <div className="mt-9 grid gap-4 sm:grid-cols-3">
        {STAGES.map((stage) => {
          const lessons = stage.grades.reduce(
            (n, g) => n + SUBJECTS.reduce((m, sub) => m + lessonCount(g.id, sub.id), 0),
            0,
          );
          return (
            <Link
              key={stage.id}
              href={`/curriculum/${stage.id}`}
              className="card-hover group flex flex-col p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-royal-50 text-royal-700">
                  <GraduationCap className="h-5 w-5" aria-hidden />
                </span>
                <span className="badge bg-ink-100 text-ink-600">
                  {lessons} {pick(locale, 'lessons', 'درس')}
                </span>
              </div>
              <h2 className="mt-4 text-[16px] font-extrabold text-navy-950 group-hover:text-royal-700">
                {pick(locale, stage.name, stage.nameAr)}
              </h2>
              <p className="mt-1 text-[12px] text-ink-500">
                {stage.grades.length} {pick(locale, 'grades', 'صفوف')} · {SUBJECTS.length}{' '}
                {pick(locale, 'subjects', 'مواد')}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {stage.grades.map((g) => (
                  <span
                    key={g.id}
                    className="rounded-lg bg-ink-50 px-2 py-1 text-[11px] font-semibold text-ink-600"
                  >
                    {pick(locale, g.label, g.labelAr)}
                  </span>
                ))}
              </div>
              <span className="mt-auto inline-flex items-center gap-1 pt-4 text-[12px] font-bold text-royal-700">
                {pick(locale, 'Open', 'افتح')} <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden />
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
