import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Clock, Headphones, Languages, Target } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui';
import { levelGuides } from '@/data/levels';
import { grammarTopics } from '@/data/grammar';
import { courses } from '@/data/courses';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';

type Params = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return levelGuides.map((l) => ({ id: l.id }));
}

export async function generateMetadata({ params }: Params) {
  const { id } = await params;
  const l = levelGuides.find((x) => x.id === id);
  if (!l) return pageMeta({ title: 'Level', description: 'CEFR level guide', path: `/levels/${id}`, noIndex: true });
  return pageMeta({ title: `مستوى ${l.title} في الإنجليزي — إيه اللي بتتعلمه وقواعد المستوى`, description: `${l.subtitle}. ${l.canDo.join('. ')}. قواعد المستوى: ${l.grammar.join(', ')}. ادرس المستوى ده بالعربي على كورسينو مجانًا.`, path: `/levels/${l.id}` });
}

export default async function LevelDetail({ params }: Params) {
  const { id } = await params;
  const level = levelGuides.find((l) => l.id === id);
  if (!level) notFound();
  const locale = await serverLocale();
  const course = courses.find((c) => c.slug === level.courseSlug);
  const topics = grammarTopics.filter((t) => t.level === level.id);
  const nextLevel = level.next ? levelGuides.find((l) => l.id === level.next) : null;

  return (
    <>
      <div className="border-b border-ink-100 bg-gradient-to-b from-royal-50/60 to-white">
        <div className="container-x py-10">
          <Breadcrumbs items={[{ label: pick(locale, 'Levels', 'المستويات'), href: '/levels' }, { label: pick(locale, level.title, level.titleAr) }]} />
          <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-royal-600">CEFR {level.id.toUpperCase()}</p>
              <h1 className="mt-1 font-display text-3xl font-extrabold text-navy-950 sm:text-4xl">{pick(locale, level.title, level.titleAr)}</h1>
              <p className="mt-1 text-[14px] text-ink-600">{pick(locale, level.subtitle, level.subtitleAr)}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {(['pre-a1', 'a1', 'a2', 'b1', 'b2', 'c1', 'c2'] as const).map((lv) => (
                <Link key={lv} href={`/levels/${lv}`} className={`rounded-lg px-2.5 py-1 text-[10.5px] font-extrabold uppercase ${lv === level.id ? 'bg-navy-900 text-white' : 'bg-white text-ink-400 ring-1 ring-ink-200 hover:text-navy-900'}`}>
                  {lv}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container-x grid gap-8 py-10 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-8">
          <section aria-labelledby="cando">
            <h2 id="cando" className="flex items-center gap-2 font-display text-xl font-extrabold text-navy-950"><Target className="h-5 w-5 text-royal-600" aria-hidden /> {pick(locale, 'What you can do at this level', 'تقدر تعمل إيه في المستوى ده')}</h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {(locale === 'ar' ? level.canDoAr : level.canDo).map((c) => (
                <li key={c} className="flex items-start gap-2 rounded-xl border border-mint-200 bg-mint-50/40 p-3 text-[12.5px] leading-5 text-ink-700">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-mint-600" aria-hidden /> {c}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="grammar">
            <h2 id="grammar" className="flex items-center gap-2 font-display text-xl font-extrabold text-navy-950"><Languages className="h-5 w-5 text-grape-600" aria-hidden /> {pick(locale, 'Grammar coverage', 'تغطية الجرامر')}</h2>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {level.grammar.map((g) => (
                <span key={g} className="rounded-full bg-ink-100 px-3 py-1 text-[11.5px] font-semibold text-ink-600">{g}</span>
              ))}
            </div>
            {topics.length > 0 && (
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {topics.map((t) => (
                  <Link key={t.slug} href={`/practice/grammar/${t.slug}`} className="group rounded-xl border border-ink-200 bg-white p-3 hover:border-royal-300 hover:bg-royal-50/30">
                    <p className="text-[12.5px] font-bold text-navy-900 group-hover:text-royal-700">{pick(locale, t.title, t.titleAr)}</p>
                    <p className="line-clamp-1 text-[10.5px] text-ink-400">{pick(locale, t.summary, t.summaryAr)}</p>
                  </Link>
                ))}
              </div>
            )}
          </section>

          <section aria-labelledby="vocab" className="grid gap-4 sm:grid-cols-2">
            <div className="card p-4">
              <h2 id="vocab" className="flex items-center gap-1.5 text-[12px] font-extrabold uppercase tracking-wider text-ink-400"><BookOpen className="h-3.5 w-3.5" aria-hidden /> {pick(locale, 'Vocabulary target', 'هدف المفردات')}</h2>
              <p className="mt-1.5 text-[12px] leading-6 text-ink-600">{locale === 'ar' ? level.vocabularyAr : level.vocabulary}</p>
            </div>
            <div className="card p-4">
              <h2 className="flex items-center gap-1.5 text-[12px] font-extrabold uppercase tracking-wider text-ink-400"><Clock className="h-3.5 w-3.5" aria-hidden /> {pick(locale, 'Typical study time', 'وقت الدراسة المعتاد')}</h2>
              <p className="mt-1.5 text-[12px] leading-6 text-ink-600">{locale === 'ar' ? level.hoursAr : level.hours}</p>
              <p className="mt-1 text-[10.5px] text-ink-400">{pick(locale, 'This is a range, not a promise. Consistent practice matters more than hours logged.', 'ده مدى مش وعد. الاستمرارية أهم من عدد الساعات.')}</p>
            </div>
          </section>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-ink-100 pt-5">
            <Link href="/levels" className="inline-flex items-center gap-1 text-[12px] font-bold text-ink-500 hover:text-navy-900"><ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden /> {pick(locale, 'All levels', 'كل المستويات')}</Link>
            {nextLevel && (
              <Link href={`/levels/${nextLevel.id}`} className="inline-flex items-center gap-1 text-[12px] font-bold text-royal-700 hover:underline">{pick(locale, `Next: ${nextLevel.title}`, `التالي: ${nextLevel.title}`)} <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden /></Link>
            )}
          </div>
        </div>

        <aside className="space-y-4">
          {course && (
            <div className="card p-5">
              <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-ink-400">{pick(locale, 'Matching course', 'الدورة المطابقة')}</p>
              <p className="mt-1 flex items-center gap-2 text-[14px] font-extrabold text-navy-950"><span aria-hidden>{course.emoji}</span> {pick(locale, course.title, course.titleAr)}</p>
              <p className="mt-1 text-[12px] leading-5 text-ink-500">{pick(locale, course.tagline, course.taglineAr)}</p>
              <p className="mt-2 text-[10.5px] font-bold text-ink-400">{course.modules.length} {pick(locale, 'modules', 'وحدات')} · {course.hours}h</p>
              <Link href={`/courses/${course.slug}`} className="btn-primary mt-3 w-full !py-2 !text-[12px]">{pick(locale, 'Open course', 'افتح الدورة')}</Link>
            </div>
          )}
          <div className="card p-5">
            <h2 className="flex items-center gap-1.5 text-[12px] font-extrabold uppercase tracking-wider text-ink-400"><Headphones className="h-3.5 w-3.5" aria-hidden /> {pick(locale, 'Practise this level', 'اتدرب على المستوى')}</h2>
            <ul className="mt-2 space-y-1.5 text-[12px] font-semibold">
              <li><Link href="/practice/grammar" className="text-royal-700 hover:underline">Grammar Academy →</Link></li>
              <li><Link href="/practice/listening" className="text-royal-700 hover:underline">Listening Lab →</Link></li>
              <li><Link href="/practice/reading" className="text-royal-700 hover:underline">Reading Library →</Link></li>
              <li><Link href="/practice/writing" className="text-royal-700 hover:underline">Writing Workshops →</Link></li>
              <li><Link href="/practice/conversation" className="text-royal-700 hover:underline">Conversation Practice →</Link></li>
            </ul>
          </div>
          <div className="rounded-2xl bg-navy-950 p-4 text-white">
            <h2 className="text-[11px] font-extrabold uppercase tracking-wider text-sky-300">{pick(locale, 'Not sure?', 'مش متأكد؟')}</h2>
            <p className="mt-1 text-[11.5px] leading-5 text-white/65">{pick(locale, 'The placement test takes about 15 minutes and gives an estimate with skill breakdown.', 'اختبار المستوى بياخد حوالي ١٥ دقيقة وبيدي تقدير مع تحليل مهارات.')}</p>
            <Link href="/placement-test" className="mt-2 inline-flex text-[11.5px] font-bold text-sun-300 hover:underline">{pick(locale, 'Start the test', 'ابدأ الاختبار')}</Link>
          </div>
        </aside>
      </div>
    </>
  );
}
