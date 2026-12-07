import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, BookOpen, Languages, ListChecks } from 'lucide-react';
import { Breadcrumbs, LevelChip } from '@/components/ui';
import { ExerciseEngine, SpeakButton } from '@/components/exercise/ExerciseEngine';
import { readingBySlug, readingMaterials } from '@/data/reading';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return readingMaterials.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const r = readingBySlug[slug];
  if (!r) return pageMeta({ title: 'Reading', description: 'Reading material', path: `/stories/${slug}`, noIndex: true });
  return pageMeta({ title: `${r.title} — English Reading with Arabic Translation`, description: r.summary, path: `/stories/${r.slug}`, type: 'article' });
}

export default async function StoryPage({ params }: Params) {
  const { slug } = await params;
  const r = readingBySlug[slug];
  if (!r) notFound();
  const locale = await serverLocale();
  const paragraphs = r.text.split('\n\n');
  const paragraphsAr = r.textAr.split('\n\n');

  return (
    <div className="container-x py-10">
      <Breadcrumbs items={[{ label: pick(locale, 'Reading', 'القراءة'), href: '/practice/reading' }, { label: pick(locale, r.title, r.titleAr) }]} />
      <header className="max-w-3xl">
        <div className="flex flex-wrap items-center gap-2">
          <LevelChip level={r.level} locale={locale} />
          <span className="badge bg-ink-100 text-ink-500">{r.minutes} {pick(locale, 'min', 'دقيقة')}</span>
          <span className="badge bg-ink-100 text-ink-500">{r.kind.replace('-', ' ')}</span>
        </div>
        <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">{pick(locale, r.title, r.titleAr)}</h1>
        <p className="mt-2 text-[14px] leading-7 text-ink-600">{pick(locale, r.summary, r.summaryAr)}</p>
        <div className="mt-3">
          <SpeakButton text={paragraphs[0]} label={pick(locale, 'Listen to the first paragraph', 'اسمع أول فقرة')} />
        </div>
      </header>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-6">
          <section className="card p-5 sm:p-7">
            <h2 className="flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-wider text-ink-400">
              <BookOpen className="h-4 w-4" aria-hidden /> English
            </h2>
            {paragraphs.map((p, i) => (
              <p key={i} className="prose-lesson">{p}</p>
            ))}
          </section>

          <section className="card border-mint-200 bg-mint-50/30 p-5 sm:p-7">
            <h2 className="flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-wider text-mint-800">
              <Languages className="h-4 w-4" aria-hidden /> {pick(locale, 'الترجمة العربية', 'Arabic translation')}
            </h2>
            <div dir="rtl" className="mt-2 space-y-3 font-arabic text-[14.5px] leading-8 text-ink-700">
              {paragraphsAr.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </section>

          <section aria-labelledby="comprehension">
            <h2 id="comprehension" className="flex items-center gap-2 text-lg font-extrabold text-navy-950">
              <ListChecks className="h-5 w-5 text-royal-600" aria-hidden /> {pick(locale, 'Comprehension questions', 'أسئلة الفهم')}
            </h2>
            <div className="mt-3">
              <ExerciseEngine questions={r.questions} title={pick(locale, 'Reading quiz', 'كويز القراءة')} quizKind="reading" quizRefId={r.slug} />
            </div>
          </section>
        </div>

        <aside className="space-y-5">
          <div className="card p-5">
            <h2 className="text-[12px] font-extrabold uppercase tracking-wider text-ink-400">{pick(locale, 'Vocabulary', 'المفردات')}</h2>
            <ul className="mt-3 space-y-2">
              {r.vocab.map((v) => (
                <li key={v.en} className="flex items-center justify-between gap-2 rounded-xl bg-ink-50 px-3 py-2">
                  <div className="min-w-0">
                    <p className="truncate text-[12.5px] font-bold text-navy-900">{v.en}</p>
                    <p dir="rtl" className="truncate font-arabic text-[11.5px] text-ink-500">{v.ar}</p>
                  </div>
                  <SpeakButton text={v.en} label="" className="!px-2" />
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-ink-200 bg-white p-5">
            <h2 className="text-[12px] font-extrabold uppercase tracking-wider text-ink-400">{pick(locale, 'More reading', 'قراءات تانية')}</h2>
            <ul className="mt-2">
              {readingMaterials.filter((x) => x.id !== r.id).slice(0, 5).map((x) => (
                <li key={x.id} className="border-b border-ink-100 py-2 last:border-0">
                  <Link href={`/stories/${x.slug}`} className="text-[12.5px] font-semibold text-ink-700 hover:text-royal-700">
                    {pick(locale, x.title, x.titleAr)}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/practice/reading" className="mt-3 inline-flex items-center gap-1 text-[11.5px] font-bold text-royal-600">
              <ArrowLeft className="h-3 w-3 rtl:rotate-180" aria-hidden /> {pick(locale, 'All reading', 'كل القراءات')}
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
