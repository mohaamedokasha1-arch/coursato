import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Clock, Sparkles } from 'lucide-react';
import { SUBJECTS, findGrade, findStage, unitsFor } from '@/lib/curriculum';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';

type Params = { params: Promise<{ stage: string; grade: string; subject: string }> };

export async function generateMetadata({ params }: Params) {
  const { stage: stageId, grade: gradeId, subject: subjectId } = await params;
  const grade = findGrade(stageId, gradeId);
  const subject = SUBJECTS.find((s) => s.id === subjectId);
  return pageMeta({
    title: grade && subject ? `${subject.nameAr} — ${grade.labelAr}` : 'Subject',
    description: grade && subject ? `دروس ${subject.nameAr} لـ${grade.labelAr} مع مدرس ذكي يشرح خطوة بخطوة.` : 'Subject',
    path: `/curriculum/${stageId}/${gradeId}/${subjectId}`,
  });
}

export default async function SubjectPage({ params }: Params) {
  const { stage: stageId, grade: gradeId, subject: subjectId } = await params;
  const stage = findStage(stageId);
  const grade = findGrade(stageId, gradeId);
  const subject = SUBJECTS.find((s) => s.id === subjectId);
  if (!stage || !grade || !subject) notFound();
  const locale = await serverLocale();
  const units = unitsFor(grade.id, subject.id);

  return (
    <div className="container-x py-12">
      <nav className="text-[11.5px] font-semibold text-ink-400">
        <Link href="/curriculum" className="hover:text-royal-700">{pick(locale, 'Curriculum', 'المناهج')}</Link> /{' '}
        <Link href={`/curriculum/${stage.id}`} className="hover:text-royal-700">{pick(locale, stage.name, stage.nameAr)}</Link> /{' '}
        <Link href={`/curriculum/${stage.id}/${grade.id}`} className="hover:text-royal-700">{pick(locale, grade.label, grade.labelAr)}</Link>
      </nav>

      <div className="mt-2 flex items-center gap-3">
        <span className={`grid h-11 w-11 place-items-center rounded-xl text-xl ${subject.tint}`}>{subject.emoji}</span>
        <div>
          <h1 className="font-display text-2xl font-extrabold text-navy-950">{pick(locale, subject.name, subject.nameAr)}</h1>
          <p className="text-[12px] text-ink-500">{pick(locale, grade.label, grade.labelAr)}</p>
        </div>
      </div>

      {units.length === 0 && (
        <div className="mt-8 rounded-2xl border border-ink-200 bg-ink-50/60 p-6 text-center">
          <p className="text-[13.5px] font-bold text-navy-900">
            {pick(locale, 'This grade is being written right now.', 'الصف ده بيتكتب دلوقتي.')}
          </p>
          <p className="mt-1 text-[12px] text-ink-500">
            {pick(locale, 'The AI teacher can still explain any topic you ask about.', 'المدرس الذكي يقدر يشرحلك أي موضوع تسأل عنه.')}
          </p>
        </div>
      )}

      <div className="mt-8 space-y-6">
        {units.map((unit, ui) => (
          <section key={unit.id}>
            <h2 className="font-display text-lg font-extrabold text-navy-950">
              <span className="me-2 text-ink-300">{ui + 1}.</span>
              {pick(locale, unit.title, unit.titleAr)}
            </h2>
            <ul className="mt-3 space-y-2">
              {unit.lessons.map((lesson) => (
                <li key={lesson.id}>
                  <Link
                    href={`/curriculum/${stage.id}/${grade.id}/${subject.id}/${lesson.id}`}
                    className="card-hover flex items-center justify-between gap-3 p-4"
                  >
                    <span className="min-w-0">
                      <span className="block text-[13.5px] font-bold text-navy-950">{pick(locale, lesson.title, lesson.titleAr)}</span>
                      <span className="mt-0.5 flex items-center gap-2 text-[11px] text-ink-400">
                        <Clock className="h-3 w-3" aria-hidden /> {lesson.minutes} {pick(locale, 'min', 'دقيقة')}
                        <Sparkles className="ms-1 h-3 w-3 text-royal-500" aria-hidden />
                        {pick(locale, 'AI teacher', 'مدرس ذكي')}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
