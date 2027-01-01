import { notFound, redirect } from 'next/navigation';
import { LessonPlayer } from '@/components/lesson/LessonPlayer';
import { currentUser, getCourseById, getUserProgress } from '@/lib/db/queries';
import { courseLessons } from '@/data/courses';
import { grammarBySlug } from '@/data/grammar';
import { readingBySlug } from '@/data/reading';
import { listeningBySlug } from '@/data/listening';
import { writingBySlug } from '@/data/writing';
import { conversationBySlug } from '@/data/conversations';
import { pageMeta } from '@/lib/seo';
import { TutorChat } from '@/components/tutor/TutorChat';
import { serverLocale, pick } from '@/lib/server-locale';

type Params = { params: Promise<{ courseId: string; lessonId: string }> };

export async function generateMetadata({ params }: Params) {
  const { courseId, lessonId } = await params;
  const course = await getCourseById(courseId);
  const lesson = course ? courseLessons(course).find((x) => x.lesson.id === lessonId || x.lesson.slug === lessonId) : null;
  return pageMeta({
    title: lesson ? `${lesson.lesson.title} — ${course!.title}` : 'Lesson',
    description: lesson ? `${lesson.lesson.title}: interactive lesson from ${course!.title}.` : 'COURSENO lesson player.',
    path: `/learn/${courseId}/${lessonId}`,
    noIndex: false,
  });
}

export default async function LessonPage({ params }: Params) {
  const { courseId, lessonId } = await params;
  const user = await currentUser();
  const locale = await serverLocale();
  // Lessons are public samples: a visitor can read the whole lesson and ask the
  // AI teacher, but nothing is saved until they create an account.
  if (user && user.role !== 'student') redirect('/dashboard');

  const course = await getCourseById(courseId);
  if (!course) notFound();
  const flat = courseLessons(course);
  const at = flat.findIndex((x) => x.lesson.id === lessonId || x.lesson.slug === lessonId);
  if (at === -1) notFound();
  const entry = flat[at];
  const lesson = entry.lesson;

  const p = user ? await getUserProgress(user.id) : null;
  const doneIds = new Set(
    (p?.lessons ?? []).filter((l) => l.courseId === course.id && l.status === 'completed').map((l) => l.lessonId),
  );

  // Resolve the real content behind the lesson's `ref`.
  let grammar;
  let reading;
  let listening;
  let writing;
  let vocabulary;
  let conversation;
  if (lesson.ref) {
    const [kind, slug] = lesson.ref.split(':');
    if (kind === 'grammar') {
      const g = grammarBySlug[slug];
      if (g) grammar = { slug: g.slug, title: g.title, titleAr: g.titleAr, level: g.level, explanation: g.explanation, explanationAr: g.explanationAr, rules: g.rules, examples: g.examples, mistakes: g.mistakes, exercises: { questions: g.exercises.questions } };
    }
    if (kind === 'reading') {
      const r = readingBySlug[slug];
      if (r) reading = { slug: r.slug, title: r.title, titleAr: r.titleAr, text: r.text, textAr: r.textAr, minutes: r.minutes, vocab: r.vocab, questions: r.questions };
    }
    if (kind === 'listening') listening = listeningBySlug[slug];
    if (kind === 'writing') writing = writingBySlug[slug];
    if (kind === 'conversation') {
      const c = conversationBySlug[slug];
      if (c) conversation = { slug: c.slug, title: c.title, titleAr: c.titleAr };
    }
  }
  if (lesson.content?.wordlist?.length) vocabulary = lesson.content.wordlist;
  else if (lesson.kind === 'vocabulary' && lesson.content) {
    vocabulary = [];
  }

  return (
    <>
    {!user && (
      <div className="border-b border-sun-200 bg-sun-50 px-4 py-2 text-center text-[11.5px] font-semibold text-sun-900">
        {pick(locale, 'Free sample, open to everyone — ', 'عيّنة مجانية مفتوحة للجميع — ')}
        <a href={`/register?next=/learn/${course.id}/${lesson.id}`} className="underline">
          {pick(locale, 'create a free account', 'سجّل مجانًا')}
        </a>{' '}
        {pick(locale, 'to save your progress and unlock every lesson.', 'عشان تحفظ تقدمك وتفتح كل الدروس.')}
      </div>
    )}
    <LessonPlayer
      courseId={course.id}
      courseTitle={course.title}
      courseTitleAr={course.titleAr}
      moduleTitle={entry.module.title}
      moduleTitleAr={entry.module.titleAr}
      lesson={lesson}
      prevId={flat[at - 1]?.lesson.id}
      nextId={flat[at + 1]?.lesson.id}
      index={at}
      count={flat.length}
      alreadyDone={doneIds.has(lesson.id)}
      grammar={grammar}
      reading={reading}
      listening={listening}
      writing={writing}
      vocabulary={vocabulary}
      conversation={conversation}
      kidMode={course.audience === 'kids'}
    />
    <div className="container-x pb-12">
      <TutorChat
        lesson={lesson.title}
        course={course.title}
        level={course.level}
        context={
          grammar
            ? `${grammar.title}\n${Array.isArray(grammar.explanation) ? grammar.explanation.join('\n') : grammar.explanation}`.slice(0, 3500)
            : reading
              ? `${reading.title}\n${String((reading as unknown as { passage?: string }).passage ?? '')}`.slice(0, 3500)
              : undefined
        }
      />
    </div>
    </>
  );
}
