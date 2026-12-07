import Link from 'next/link';
import { redirect } from 'next/navigation';
import { BarChart3, BookOpen, GraduationCap, Plus, Users } from 'lucide-react';
import { currentUser, getAllCourses, getStats, listUsers } from '@/lib/db/queries';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';
import { levelLabel } from '@/lib/utils';

export const metadata = pageMeta({ title: 'Instructor Studio', description: 'Instructor overview: your courses, learners and platform performance.', path: '/instructor', noIndex: true });

export default async function InstructorDashboard() {
  const user = await currentUser();
  if (!user) redirect('/login?next=/instructor');
  if (user.role !== 'instructor' && user.role !== 'admin') redirect('/dashboard');
  const locale = await serverLocale();

  const [all, users] = await Promise.all([getAllCourses(), listUsers()]);
  const mine = all.filter((c) => c.instructorId === user.id || c.id.startsWith('custom-'));
  const learners = users.filter((u) => u.role === 'student');
  const stats = await Promise.all(learners.slice(0, 30).map((l) => getStats(l.id)));
  const totalLessons = stats.reduce((a, s) => a + s.completedLessons, 0);
  const avgQuiz = stats.filter((s) => s.quizCount > 0);
  const avgQuizScore = avgQuiz.length ? Math.round(avgQuiz.reduce((a, s) => a + s.quizAverage, 0) / avgQuiz.length) : 0;
  const visible = all.filter((c) => c.published).slice(0, 6);

  return (
    <div className="min-h-screen bg-ink-50/50">
      <div className="container-x max-w-6xl py-8">
        <header className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-royal-600">{pick(locale, 'Instructor studio', 'استوديو المدرب')}</p>
            <h1 className="mt-1 font-display text-2xl font-extrabold text-navy-950 sm:text-3xl">{pick(locale, `Hello, ${user.name.split(' ')[0]}`, `أهلًا يا ${user.name.split(' ')[0]}`)}</h1>
            <p className="mt-1 text-[13px] text-ink-500">{pick(locale, 'Real learner activity across the platform. No invented statistics — every number below comes from saved records.', 'نشاط المتعلمين الحقيقي على المنصة. مفيش إحصائيات مخترعة — كل رقم تحت جاي من سجلات محفوظة.')}</p>
          </div>
          <Link href="/admin" className="btn-primary !py-2 !text-[12px]"><Plus className="h-3.5 w-3.5" aria-hidden /> {pick(locale, 'Course builder (admin)', 'بناء الدورات (أدمن)')}</Link>
        </header>

        <section className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4" aria-label="Instructor stats">
          {[
            { icon: BookOpen, v: mine.length, l: pick(locale, 'Your courses', 'دوراتك') },
            { icon: Users, v: learners.length, l: pick(locale, 'Learners', 'متعلمين') },
            { icon: GraduationCap, v: totalLessons, l: pick(locale, 'Lessons completed', 'دروس مكتملة') },
            { icon: BarChart3, v: `${avgQuizScore}%`, l: pick(locale, 'Average quiz score', 'متوسط الكويزات') },
          ].map((s) => (
            <div key={s.l} className="card p-4">
              <s.icon className="h-4 w-4 text-royal-600" aria-hidden />
              <p className="mt-1.5 font-display text-xl font-extrabold text-navy-950">{s.v}</p>
              <p className="text-[10.5px] font-semibold text-ink-400">{s.l}</p>
            </div>
          ))}
        </section>

        <div className="mt-6 grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
          <section className="card p-5">
            <h2 className="text-[13px] font-extrabold text-navy-950">{pick(locale, 'Course catalogue status', 'حالة كتالوج الدورات')}</h2>
            <p className="text-[11.5px] text-ink-400">{pick(locale, 'The built-in curriculum is owned by the curriculum team. Custom courses created in the admin console appear here.', 'المنهج المدمج ملك فريق المناهج. الدورات المخصصة اللي بتتعمل في لوحة الإدارة بتظهر هنا.')}</p>
            <ul className="mt-3 divide-y divide-ink-100">
              {visible.map((c) => (
                <li key={c.id} className="flex items-center justify-between gap-3 py-2.5">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="text-xl" aria-hidden>{c.emoji}</span>
                    <div className="min-w-0">
                      <p className="truncate text-[12.5px] font-bold text-navy-950">{pick(locale, c.title, c.titleAr)}</p>
                      <p className="text-[10px] text-ink-400">{levelLabel(c.level, locale)} · {c.modules.length} {pick(locale, 'modules', 'وحدات')} · {c.published ? pick(locale, 'Published', 'منشورة') : pick(locale, 'Draft', 'مسودة')}</p>
                    </div>
                  </div>
                  <Link href={`/courses/${c.slug}`} className="shrink-0 text-[10.5px] font-bold text-royal-700 hover:underline">{pick(locale, 'View', 'شوف')}</Link>
                </li>
              ))}
            </ul>
          </section>

          <aside className="space-y-4">
            <div className="card p-4">
              <h2 className="text-[11px] font-extrabold uppercase tracking-wider text-ink-400">{pick(locale, 'Newest learners', 'أحدث المتعلمين')}</h2>
              <ul className="mt-2 space-y-1.5">
                {learners.slice(0, 6).map((l) => (
                  <li key={l.id} className="flex items-center justify-between gap-2 text-[11.5px]">
                    <span className="truncate font-semibold text-navy-900">{l.name}</span>
                    <span className="shrink-0 rounded bg-ink-100 px-1.5 py-0.5 text-[9px] font-bold uppercase text-ink-500">{l.audience}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-navy-950 p-4 text-white">
              <h2 className="text-[11px] font-extrabold uppercase tracking-wider text-sky-300">{pick(locale, 'Standards', 'المعايير')}</h2>
              <ul className="mt-1.5 space-y-1 text-[11.5px] leading-5 text-white/70">
                <li>• {pick(locale, 'Every exercise has a verified answer key.', 'كل تمرين له مفتاح إجابة متحقق منه.')}</li>
                <li>• {pick(locale, 'Arabic explanations are written, not machine-translated.', 'الشرح العربي مكتوب مش مترجم آليًا.')}</li>
                <li>• {pick(locale, 'No lesson claims AI grading it cannot deliver.', 'مفيش درس بيدّعي تصحيح AI مش موجود.')}</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
