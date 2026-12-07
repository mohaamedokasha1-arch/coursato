import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Volume2 } from 'lucide-react';
import { Breadcrumbs, LevelChip } from '@/components/ui';
import { SpeakButton } from '@/components/exercise/ExerciseEngine';
import { allWords, wordById } from '@/data/vocabulary';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';

type Params = { params: Promise<{ word: string }> };

export async function generateMetadata({ params }: Params) {
  const { word } = await params;
  const decoded = decodeURIComponent(word);
  const w = allWords.find((x) => x.en.toLowerCase() === decoded.toLowerCase());
  if (!w) return pageMeta({ title: 'Word not found', description: 'This word is not in the COURSENO dictionary.', path: `/practice/dictionary/${word}`, noIndex: true });
  return pageMeta({
    title: `${w.en} — meaning in Arabic, pronunciation and examples`,
    description: `${w.en} (${w.pos}) means “${w.ar}” in Arabic. ${w.example}`,
    path: `/practice/dictionary/${encodeURIComponent(w.en)}`,
  });
}

export default async function WordPage({ params }: Params) {
  const { word } = await params;
  const decoded = decodeURIComponent(word);
  const w = allWords.find((x) => x.en.toLowerCase() === decoded.toLowerCase());
  if (!w) notFound();
  const locale = await serverLocale();
  const related = allWords.filter((x) => x.category === w.category && x.id !== w.id).slice(0, 6);

  return (
    <div className="container-x py-10">
      <Breadcrumbs items={[{ label: pick(locale, 'Dictionary', 'القاموس'), href: '/practice/dictionary' }, { label: w.en }]} />
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <article>
          <div className="flex flex-wrap items-center gap-3">
            {w.emoji && <span className="text-4xl" aria-hidden>{w.emoji}</span>}
            <h1 className="font-display text-4xl font-extrabold text-navy-950">{w.en}</h1>
            <LevelChip level={w.level} locale={locale} />
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-3 text-[13px] text-ink-500">
            {w.ipa && <span className="font-mono">{w.ipa}</span>}
            <span className="badge bg-ink-100 text-ink-500">{w.pos}</span>
            <SpeakButton text={w.en} />
            <SpeakButton text={w.example} label={pick(locale, 'Listen to example', 'اسمع المثال')} />
          </div>

          <div className="card mt-6 p-6">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-ink-400">{pick(locale, 'Arabic meaning', 'المعنى بالعربي')}</p>
            <p dir="rtl" className="mt-1 font-arabic text-2xl font-extrabold text-royal-700">{w.ar}</p>
            <div className="my-4 h-px bg-ink-100" aria-hidden />
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-ink-400">{pick(locale, 'Example', 'مثال')}</p>
            <p className="mt-1 text-[14px] leading-7 text-ink-700">{w.example}</p>
            <p dir="rtl" className="mt-1 font-arabic text-[13px] text-ink-500">{w.exampleAr}</p>
            {(w.synonyms?.length || w.antonyms?.length) ? (
              <div className="mt-4 flex flex-wrap gap-2 text-[11.5px]">
                {w.synonyms?.map((s) => (
                  <Link key={s} href={`/practice/dictionary/${encodeURIComponent(s)}`} className="rounded-full bg-mint-50 px-2.5 py-1 font-bold text-mint-800 hover:bg-mint-100">= {s}</Link>
                ))}
                {w.antonyms?.map((s) => (
                  <Link key={s} href={`/practice/dictionary/${encodeURIComponent(s)}`} className="rounded-full bg-coral-50 px-2.5 py-1 font-bold text-coral-800 hover:bg-coral-100">≠ {s}</Link>
                ))}
              </div>
            ) : null}
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link href={`/practice/vocabulary/${w.category}`} className="btn-primary !py-2.5 !text-[13px]">{pick(locale, 'Study this category', 'ذاكر الفئة دي')}</Link>
            <Link href="/practice/dictionary" className="btn-secondary !py-2.5 !text-[13px]"><ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden /> {pick(locale, 'Back to dictionary', 'رجوع للقاموس')}</Link>
          </div>
        </article>
        <aside className="card h-fit p-5">
          <h2 className="text-[12px] font-extrabold uppercase tracking-wider text-ink-400">{pick(locale, 'Same category', 'نفس الفئة')}</h2>
          <ul className="mt-2">
            {related.map((x) => (
              <li key={x.id} className="border-b border-ink-100 py-2 last:border-0">
                <Link href={`/practice/dictionary/${encodeURIComponent(x.en)}`} className="flex items-center justify-between gap-2 text-[12.5px] font-semibold text-ink-700 hover:text-royal-700">
                  <span>{x.en}</span>
                  <span dir="rtl" className="font-arabic text-[11px] text-ink-400">{x.ar}</span>
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
