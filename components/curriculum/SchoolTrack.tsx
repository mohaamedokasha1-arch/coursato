import { STAGES, SUBJECTS, lessonCount } from '@/lib/curriculum';
import { serverLocale, pick } from '@/lib/server-locale';

/**
 * The school track on the catalogue page. The CEFR catalogue below it is the
 * English path; this block is the reason most visitors arrive.
 */
export async function SchoolTrack() {
  const locale = await serverLocale();
  const ar = locale === 'ar';
  const total = STAGES.reduce(
    (sum, s) => sum + s.grades.reduce((n, g) => n + SUBJECTS.reduce((m, sub) => m + lessonCount(g.id, sub.id), 0), 0),
    0,
  );

  return (
    <section className="mb-12 rounded-3xl border border-ink-200/60 bg-white p-6 shadow-card sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow">{ar ? 'المناهج الدراسية' : 'School curriculum'}</p>
          <h2 className="mt-1 font-display text-xl font-extrabold text-navy-950 sm:text-2xl">
            {ar ? 'من الأول الابتدائي للتالت الثانوي' : 'Grade 1 to Grade 12'}
          </h2>
          <p className="mt-1.5 text-[12.5px] leading-6 text-ink-600">
            {ar
              ? `عربي ورياضيات وعلوم وإنجليزي — ${total} درس مشروح خطوة بخطوة، ومدرس ذكي معاك في كل درس.`
              : `Arabic, maths, science and English — ${total} lessons explained step by step, with the AI teacher inside every lesson.`}
          </p>
        </div>
        <a href="/curriculum" className="btn-secondary shrink-0">
          {ar ? 'افتح المناهج' : 'Open the curriculum'}
        </a>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {STAGES.map((stage) => {
          const lessons = stage.grades.reduce(
            (n, g) => n + SUBJECTS.reduce((m, sub) => m + lessonCount(g.id, sub.id), 0),
            0,
          );
          return (
            <a
              key={stage.id}
              href={`/curriculum/${stage.id}`}
              className="group rounded-2xl border border-ink-200 bg-ink-50/50 p-4 transition hover:-translate-y-0.5 hover:border-royal-200 hover:bg-white"
            >
              <p className="text-[11px] font-bold uppercase tracking-wide text-royal-600">
                {ar ? stage.nameAr : stage.name}
              </p>
              <p className="mt-1 text-[12.5px] font-semibold text-navy-900">
                {stage.grades.map((g) => (ar ? g.labelAr : g.label)).join(' · ')}
              </p>
              <p className="mt-2 text-[11.5px] text-ink-500">
                {ar ? `${lessons} درس` : `${lessons} lessons`} · {SUBJECTS.map((s) => (ar ? s.nameAr : s.name)).join(' / ')}
              </p>
            </a>
          );
        })}
      </div>
    </section>
  );
}
