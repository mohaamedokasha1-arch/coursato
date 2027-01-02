import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, AlertTriangle, BookOpen, CheckCircle2, Lightbulb } from 'lucide-react';
import { Breadcrumbs, LevelChip } from '@/components/ui';
import { ExerciseEngine } from '@/components/exercise/ExerciseEngine';
import { grammarBySlug, grammarTopics } from '@/data/grammar';
import { serverLocale } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';
import { pick } from '@/lib/server-locale';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return grammarTopics.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const topic = grammarBySlug[slug];
  if (!topic) return pageMeta({ title: 'Grammar topic not found', description: 'This grammar topic does not exist.', path: `/practice/grammar/${slug}`, noIndex: true });
  const arName = topic.titleAr || topic.title;
  return pageMeta({
    title: `${arName} — شرح ${topic.title} بالعربي مع تمارين | كورسينو`,
    description: `${topic.summaryAr || topic.summary} شرح ${topic.title} بالعربي خطوة بخطوة: القواعد والأمثلة والأخطاء الشائعة، مع تمارين تفاعلية مجانية على كورسينو — تعلّم الإنجليزي خطوة بخطوة.`,
    path: `/practice/grammar/${slug}`,
  });
}

export default async function GrammarTopicPage({ params }: Params) {
  const { slug } = await params;
  const topic = grammarBySlug[slug];
  if (!topic) notFound();
  const locale = await serverLocale();
  const related = (topic.related ?? [])
    .map((s) => grammarBySlug[s])
    .filter(Boolean);
  const siblings = grammarTopics.filter((t) => t.level === topic.level && t.slug !== topic.slug).slice(0, 3);

  return (
    <>
      <header className="border-b border-ink-200/70 bg-ink-50/50">
        <div className="container-x py-10">
          <Breadcrumbs
            items={[
              { label: locale === 'ar' ? 'الرئيسية' : 'Home', href: '/' },
              { label: locale === 'ar' ? 'الجرامر' : 'Grammar', href: '/practice/grammar' },
              { label: pick(locale, topic.title, topic.titleAr) },
            ]}
          />
          <div className="flex flex-wrap items-center gap-3">
            <LevelChip level={topic.level} locale={locale} />
            <span className="badge bg-white text-ink-500 ring-1 ring-ink-200">{topic.exercises.questions.length} exercises</span>
            <span className="badge bg-white text-ink-500 ring-1 ring-ink-200">~12 min</span>
          </div>
          <h1 className="mt-3 text-3xl font-extrabold sm:text-[40px]">{pick(locale, topic.title, topic.titleAr)}</h1>
          <p className="mt-3 max-w-3xl text-[15px] leading-7 text-ink-600">{pick(locale, topic.summary, topic.summaryAr)}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <a href="#practice" className="btn-primary !py-2.5 !text-[13px]">
              {locale === 'ar' ? 'اذهب للتمارين' : 'Go to exercises'}
            </a>
            <Link href="/practice/grammar" className="btn-secondary !py-2.5 !text-[13px]">
              <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden /> {locale === 'ar' ? 'كل المواضيع' : 'All topics'}
            </Link>
          </div>
        </div>
      </header>

      <div className="container-x grid gap-10 py-12 lg:grid-cols-[minmax(0,1fr)_320px]">
        <article className="min-w-0">
          <section aria-labelledby="explanation">
            <h2 id="explanation" className="flex items-center gap-2 text-lg font-extrabold text-navy-950">
              <BookOpen className="h-4.5 w-4.5 text-royal-600" aria-hidden /> {locale === 'ar' ? 'الشرح' : 'Explanation'}
            </h2>
            <div className="card mt-3 p-5 sm:p-6">
              <p className="mb-4 rounded-xl bg-royal-50 px-3 py-2 text-[12px] font-bold uppercase tracking-wider text-royal-700">
                {locale === 'ar' ? 'English' : 'English'}
              </p>
              <p className="prose-lesson">{topic.explanation}</p>
              <div className="my-5 h-px bg-ink-100" aria-hidden />
              <p className="mb-3 rounded-xl bg-mint-50 px-3 py-2 text-[12px] font-bold uppercase tracking-wider text-mint-800">
                {locale === 'ar' ? 'الشرح بالعربي' : 'Arabic explanation'}
              </p>
              <p dir="rtl" className="text-[15px] leading-8 text-ink-700 font-arabic">
                {topic.explanationAr}
              </p>
            </div>
          </section>

          <section className="mt-8" aria-labelledby="rules">
            <h2 id="rules" className="text-lg font-extrabold text-navy-950">{locale === 'ar' ? 'القواعد' : 'Rules'}</h2>
            <ul className="mt-3 space-y-2">
              {topic.rules.map((r, i) => (
                <li key={i} className="flex gap-3 rounded-xl border border-ink-200 bg-white p-3.5">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-royal-100 text-[11px] font-extrabold text-royal-700">{i + 1}</span>
                  <div>
                    <p className="text-[13.5px] font-semibold text-navy-900">{r.en}</p>
                    <p dir="rtl" className="mt-0.5 text-[12.5px] leading-6 text-ink-500 font-arabic">{r.ar}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-8" aria-labelledby="examples">
            <h2 id="examples" className="text-lg font-extrabold text-navy-950">{locale === 'ar' ? 'أمثلة' : 'Examples'}</h2>
            <div className="mt-3 overflow-hidden rounded-2xl border border-ink-200">
              <table className="w-full text-start text-[13px]">
                <thead className="bg-ink-50 text-[11px] uppercase tracking-wider text-ink-500">
                  <tr>
                    <th scope="col" className="px-4 py-2.5 text-start">English</th>
                    <th scope="col" className="px-4 py-2.5 text-start">{locale === 'ar' ? 'العربي' : 'Arabic'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink-100 bg-white">
                  {topic.examples.map((e, i) => (
                    <tr key={i}>
                      <td className="px-4 py-3 font-medium text-navy-900">{e.en}</td>
                      <td dir="rtl" className="px-4 py-3 text-ink-600 font-arabic">{e.ar}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-8" aria-labelledby="mistakes">
            <h2 id="mistakes" className="flex items-center gap-2 text-lg font-extrabold text-navy-950">
              <AlertTriangle className="h-4.5 w-4.5 text-coral-500" aria-hidden /> {locale === 'ar' ? 'أخطاء شائعة' : 'Common mistakes'}
            </h2>
            <div className="mt-3 space-y-3">
              {topic.mistakes.map((m, i) => (
                <div key={i} className="rounded-2xl border border-coral-100 bg-coral-50/40 p-4">
                  <p className="flex flex-wrap items-center gap-2 text-[13px]">
                    <span className="rounded bg-coral-100 px-2 py-0.5 font-semibold text-coral-800 line-through decoration-coral-400">{m.wrong}</span>
                    <span aria-hidden className="text-ink-400">→</span>
                    <span className="rounded bg-mint-100 px-2 py-0.5 font-bold text-mint-800">{m.right}</span>
                  </p>
                  <p className="mt-2 text-[12.5px] text-ink-600">{m.note}</p>
                  <p dir="rtl" className="text-[12px] text-ink-500 font-arabic">{m.noteAr}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="practice" className="mt-10 scroll-mt-24" aria-labelledby="practice-h">
            <h2 id="practice-h" className="flex items-center gap-2 text-lg font-extrabold text-navy-950">
              <CheckCircle2 className="h-4.5 w-4.5 text-mint-600" aria-hidden /> {locale === 'ar' ? 'تمرين' : 'Practice'}
            </h2>
            <div className="mt-3">
              <ExerciseEngine
                questions={topic.exercises.questions}
                title={locale === 'ar' ? topic.titleAr : topic.title}
                quizKind="grammar"
                quizRefId={topic.slug}
              />
            </div>
            <p className="mt-3 flex items-center gap-1.5 text-[11.5px] text-ink-400">
              <Lightbulb className="h-3.5 w-3.5" aria-hidden />
              {locale === 'ar' ? 'الإجابات محفوظة في حسابك لما تكون مسجل دخول.' : 'Your score is saved to your account when you are signed in.'}
            </p>
          </section>
        </article>

        <aside className="space-y-5">
          <nav className="card p-5" aria-label="Related grammar">
            <h2 className="text-[12px] font-extrabold uppercase tracking-wider text-ink-400">{locale === 'ar' ? 'نفس المستوى' : 'Same level'}</h2>
            <ul className="mt-3 space-y-2">
              {(related.length ? related : siblings).map((t) => (
                <li key={t.slug}>
                  <Link href={`/practice/grammar/${t.slug}`} className="block rounded-xl px-3 py-2 text-[13px] font-semibold text-ink-700 hover:bg-royal-50 hover:text-royal-700">
                    {pick(locale, t.title, t.titleAr)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="rounded-2xl bg-navy-950 p-5 text-white">
            <h2 className="text-[14px] font-extrabold">{locale === 'ar' ? 'طبق في محادثة' : 'Apply it in conversation'}</h2>
            <p className="mt-1.5 text-[12px] leading-6 text-white/60">
              {locale === 'ar' ? 'الجرامر بيتثبت لما تستخدمه في موقف حقيقي. جرّب محاكاة محادثة.' : 'Grammar sticks when you use it in a real situation. Try a branching conversation.'}
            </p>
            <Link href="/practice/conversation" className="mt-3 inline-block rounded-xl bg-white px-4 py-2 text-[12px] font-extrabold text-navy-950 hover:bg-sky-100">
              {locale === 'ar' ? 'افتح المحادثات' : 'Open conversations'}
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
