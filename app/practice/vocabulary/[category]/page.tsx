import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui';
import { Flashcards } from '@/components/vocab/Flashcards';
import { vocabCategories, wordsByCategory } from '@/data/vocabulary';
import { currentUser, getUserProgress } from '@/lib/db/queries';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';

type Params = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return vocabCategories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { category } = await params;
  const c = vocabCategories.find((x) => x.slug === category);
  if (!c) return pageMeta({ title: 'Vocabulary category', description: 'Vocabulary', path: `/practice/vocabulary/${category}`, noIndex: true });
  return pageMeta({
    title: `${c.en} Vocabulary — English & Arabic Flashcards`,
    description: `Learn ${(wordsByCategory[c.slug] ?? []).length} ${c.en.toLowerCase()} words in English with Arabic meanings, IPA pronunciation and example sentences.`,
    path: `/practice/vocabulary/${c.slug}`,
  });
}

export default async function CategoryPage({ params }: Params) {
  const { category } = await params;
  const c = vocabCategories.find((x) => x.slug === category);
  if (!c) notFound();
  const words = wordsByCategory[c.slug] ?? [];
  const locale = await serverLocale();
  const user = await currentUser();
  const progress = user ? await getUserProgress(user.id) : null;
  const known = progress?.vocab.filter((v) => v.status === 'known').map((v) => v.wordId) ?? [];

  return (
    <div className="container-x py-10">
      <Breadcrumbs items={[{ label: pick(locale, 'Home', 'الرئيسية'), href: '/' }, { label: pick(locale, 'Vocabulary', 'المفردات'), href: '/practice/vocabulary' }, { label: pick(locale, c.en, c.ar) }]} />
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold">
            <span aria-hidden className="me-2">{c.emoji}</span>
            {pick(locale, c.en, c.ar)}
          </h1>
          <p className="mt-2 text-[13.5px] text-ink-500">
            {words.length} {pick(locale, 'words', 'كلمة')} · {known.filter((id) => words.some((w) => w.id === id)).length} {pick(locale, 'known', 'معروفة')}
          </p>
        </div>
        <Link href="/practice/vocabulary" className="btn-secondary !py-2 !text-[12.5px]">
          <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden /> {pick(locale, 'All categories', 'كل الفئات')}
        </Link>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div>
          <Flashcards words={words} known={known} signedIn={Boolean(user)} />
        </div>
        <aside>
          <div className="card p-4">
            <h2 className="text-[12px] font-extrabold uppercase tracking-wider text-ink-400">{pick(locale, 'All words', 'كل الكلمات')}</h2>
            <ul className="mt-2 max-h-[420px] overflow-y-auto pe-1">
              {words.map((w) => (
                <li key={w.id} className="flex items-center justify-between gap-2 border-b border-ink-100 py-2 last:border-0">
                  <div className="min-w-0">
                    <p className="truncate text-[12.5px] font-bold text-navy-900">{w.en}</p>
                    <p dir="rtl" className="truncate font-arabic text-[11.5px] text-ink-500">{w.ar}</p>
                  </div>
                  <span className={`shrink-0 rounded px-1.5 py-0.5 text-[9.5px] font-bold ${known.includes(w.id) ? 'bg-mint-100 text-mint-800' : 'bg-ink-100 text-ink-500'}`}>
                    {w.level.toUpperCase()}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
