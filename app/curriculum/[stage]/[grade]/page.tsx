import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, BookOpen } from 'lucide-react';
import { SUBJECTS, STAGES, findGrade, findStage, lessonCount, unitsFor, ENGLISH_COURSE_BY_GRADE } from '@/lib/curriculum';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';

type Params = { params: Promise<{ stage: string; grade: string }> };

export function generateStaticParams() {
  return STAGES.flatMap((s) => s.grades.map((g) => ({ stage: s.id, grade: g.id })));
}

export async function generateMetadata({ params }: Params) {
  const { stage: stageId, grade: gradeId } = await params;
  const grade = findGrade(stageId, gradeId);
  return pageMeta({
    title: grade ? `${grade.label} — ${grade.labelAr}` : 'Grade',
    description: grade ? `مواد ${grade.labelAr}: عربي، رياضيات، علوم وإنجليزي مع مدرس ذكي.` : 'Grade',
    path: `/curriculum/${stageId}/${gradeId}`,
  });
}

export default async function GradePage({ params }: Params) {
  const { stage: stageId, grade: gradeId } = await params;
  const stage = findStage(stageId);
  const grade = findGrade(stageId, gradeId);
  if (!stage || !grade) notFound();
  const locale = await serverLocale();

  return (
    <div className="container-x py-12">
      <nav className="text-[11.5px] font-semibold text-ink-400">
        <Link href="/curriculum" className="hover:text-royal-700">
          {pick(locale, 'Curriculum', 'المناهج')}
        </Link>{' '}
        /{' '}
        <Link href={`/curriculum/${stage.id}`} className="hover:text-royal-700">
          {pick(locale, stage.name, stage.nameAr)}
        </Link>{' '}
        / {pick(locale, grade.label, grade.labelAr)}
      </nav>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-navy-950">
        {pick(locale, grade.label, grade.labelAr)}
      </h1>
      <p className="mt-2 text-[13.5px] text-ink-500">
        {pick(locale, 'Choose a subject to see its units and lessons.', 'اختار مادة عشان تشوف وحداتها ودروسها.')}
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {SUBJECTS.map((subject) => {
          const englishSlug = ENGLISH_COURSE_BY_GRADE[grade.id];
          const units = unitsFor(grade.id, subject.id);
          const count = lessonCount(grade.id, subject.id);
          const href =
            subject.id === 'english' && englishSlug
              ? `/courses/${englishSlug}`
              : `/curriculum/${stage.id}/${grade.id}/${subject.id}`;
          return (
            <Link key={subject.id} href={href} className="card-hover group flex items-start gap-3 p-5">
              <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-lg ${subject.tint}`}>
                {subject.emoji}
              </span>
              <span className="min-w-0">
                <span className="block text-[15px] font-extrabold text-navy-950 group-hover:text-royal-700">
                  {pick(locale, subject.name, subject.nameAr)}
                </span>
                <span className="mt-1 block text-[12px] text-ink-500">
                  {subject.id === 'english'
                    ? pick(locale, 'Full English course with lessons and practice', 'كورس إنجليزي كامل بدروسه وتمارينه')
                    : count
                      ? `${units.length} ${pick(locale, 'units', 'وحدات')} · ${count} ${pick(locale, 'lessons', 'درس')}`
                      : pick(locale, 'Content is being written', 'المحتوى بيتكتب')}
                </span>
                <span className="mt-3 inline-flex items-center gap-1 text-[12px] font-bold text-royal-700">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden />
                  {pick(locale, 'Open', 'افتح')} <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden />
                </span>
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
