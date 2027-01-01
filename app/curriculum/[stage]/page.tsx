import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { STAGES, SUBJECTS, findStage, lessonCount, ENGLISH_COURSE_BY_GRADE } from '@/lib/curriculum';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';

type Params = { params: Promise<{ stage: string }> };

export function generateStaticParams() {
  return STAGES.map((s) => ({ stage: s.id }));
}

export async function generateMetadata({ params }: Params) {
  const { stage: stageId } = await params;
  const stage = findStage(stageId);
  const name = stage ? `${stage.name} — ${stage.nameAr}` : 'Curriculum';
  return pageMeta({
    title: name,
    description: `${name}: كل الصفوف والمواد مع مدرس ذكي يشرح خطوة بخطوة.`,
    path: `/curriculum/${stageId}`,
  });
}

export default async function StagePage({ params }: Params) {
  const { stage: stageId } = await params;
  const stage = findStage(stageId);
  if (!stage) notFound();
  const locale = await serverLocale();

  return (
    <div className="container-x py-12">
      <nav className="text-[11.5px] font-semibold text-ink-400">
        <Link href="/curriculum" className="hover:text-royal-700">
          {pick(locale, 'Curriculum', 'المناهج')}
        </Link>{' '}
        / {pick(locale, stage.name, stage.nameAr)}
      </nav>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-navy-950">
        {pick(locale, stage.name, stage.nameAr)}
      </h1>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stage.grades.map((g) => {
          const counts = SUBJECTS.map((s) => ({
            subject: s,
            count: s.id === 'english' ? null : lessonCount(g.id, s.id),
          }));
          return (
            <Link key={g.id} href={`/curriculum/${stage.id}/${g.id}`} className="card-hover group p-5">
              <h2 className="text-[15px] font-extrabold text-navy-950 group-hover:text-royal-700">
                {pick(locale, g.label, g.labelAr)}
              </h2>
              <ul className="mt-3 space-y-1.5">
                {counts.map(({ subject, count }) => (
                  <li key={subject.id} className="flex items-center justify-between text-[12px] text-ink-500">
                    <span>
                      {subject.emoji} {pick(locale, subject.name, subject.nameAr)}
                    </span>
                    <span className="font-bold text-ink-400">
                      {subject.id === 'english'
                        ? ENGLISH_COURSE_BY_GRADE[g.id]
                          ? pick(locale, 'course', 'كورس')
                          : '—'
                        : count
                          ? `${count} ${pick(locale, 'lessons', 'درس')}`
                          : pick(locale, 'soon', 'قريبًا')}
                    </span>
                  </li>
                ))}
              </ul>
              <span className="mt-4 inline-flex items-center gap-1 text-[12px] font-bold text-royal-700">
                {pick(locale, 'Open grade', 'افتح الصف')} <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden />
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
