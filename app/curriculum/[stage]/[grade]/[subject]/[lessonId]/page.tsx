import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import { SUBJECTS, findGrade, findLesson, findStage } from '@/lib/curriculum';
import { TutorChat } from '@/components/tutor/TutorChat';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';

type Params = { params: Promise<{ stage: string; grade: string; subject: string; lessonId: string }> };

export async function generateMetadata({ params }: Params) {
  const { stage: stageId, grade: gradeId, subject: subjectId, lessonId } = await params;
  const grade = findGrade(stageId, gradeId);
  const subject = SUBJECTS.find((s) => s.id === subjectId);
  const found = findLesson(gradeId, subjectId as never, lessonId);
  const title = found ? `${found.lesson.titleAr} — ${found.lesson.title}` : 'Lesson';
  return pageMeta({
    title,
    description: found
      ? `${found.lesson.titleAr}: شرح مبسط مع مدرس ذكي يجيب على أسئلتك. ${grade?.labelAr ?? ''} ${subject?.nameAr ?? ''}`
      : 'Lesson',
    path: `/curriculum/${stageId}/${gradeId}/${subjectId}/${lessonId}`,
  });
}

export default async function CurriculumLessonPage({ params }: Params) {
  const { stage: stageId, grade: gradeId, subject: subjectId, lessonId } = await params;
  const stage = findStage(stageId);
  const grade = findGrade(stageId, gradeId);
  const subject = SUBJECTS.find((s) => s.id === subjectId);
  const found = findLesson(gradeId, subjectId as never, lessonId);
  if (!stage || !grade || !subject || !found) notFound();
  const locale = await serverLocale();
  const body = locale === 'ar' ? found.lesson.bodyAr : found.lesson.bodyEn ?? found.lesson.bodyAr;
  const title = pick(locale, found.lesson.title, found.lesson.titleAr);

  return (
    <div className="container-x py-10">
      <nav className="text-[11.5px] font-semibold text-ink-400">
        <Link href={`/curriculum/${stage.id}/${grade.id}`} className="hover:text-royal-700">
          {pick(locale, grade.label, grade.labelAr)}
        </Link>{' '}
        /{' '}
        <Link href={`/curriculum/${stage.id}/${grade.id}/${subject.id}`} className="hover:text-royal-700">
          {pick(locale, subject.name, subject.nameAr)}
        </Link>
      </nav>

      <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] font-bold">
        <span className={`rounded-full px-2.5 py-1 ${subject.tint}`}>
          {subject.emoji} {pick(locale, subject.name, subject.nameAr)}
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-ink-100 px-2.5 py-1 text-ink-600">
          <Clock className="h-3 w-3" aria-hidden /> {found.lesson.minutes} {pick(locale, 'min', 'دقيقة')}
        </span>
      </div>

      <h1 className="mt-4 font-display text-2xl font-extrabold text-navy-950 sm:text-3xl">{title}</h1>
      <p className="mt-1 text-[12px] font-semibold text-ink-400">
        {pick(locale, found.unit.title, found.unit.titleAr)}
      </p>

      <article className="mt-6 space-y-4 rounded-2xl border border-ink-200 bg-white p-5 text-[14px] leading-8 text-ink-700 shadow-card sm:p-6">
        {(body ?? []).map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </article>

      <TutorChat
        lesson={title}
        course={`${subject.nameAr} · ${grade.labelAr}`}
        context={(body ?? []).join('\n\n').slice(0, 3500)}
      />

      <div className="mt-8 flex items-center justify-between text-[12px] font-bold">
        <Link href={`/curriculum/${stage.id}/${grade.id}/${subject.id}`} className="inline-flex items-center gap-1 text-royal-700 hover:underline">
          <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden /> {pick(locale, 'All lessons', 'كل الدروس')}
        </Link>
        <Link href="/curriculum" className="inline-flex items-center gap-1 text-royal-700 hover:underline">
          {pick(locale, 'Curriculum', 'المناهج')} <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden />
        </Link>
      </div>
    </div>
  );
}
