import { notFound } from 'next/navigation';
import { Breadcrumbs, LevelChip } from '@/components/ui';
import { WritingStudio } from '@/components/writing/WritingStudio';
import { writingBySlug, writingTasks } from '@/data/writing';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return writingTasks.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const w = writingBySlug[slug];
  if (!w) return pageMeta({ title: 'Writing', description: 'Writing task', path: `/practice/writing/${slug}`, noIndex: true });
  return pageMeta({ title: `${w.title} — English Writing Workshop`, description: w.prompt, path: `/practice/writing/${w.slug}` });
}

export default async function WritingTaskPage({ params }: Params) {
  const { slug } = await params;
  const w = writingBySlug[slug];
  if (!w) notFound();
  const locale = await serverLocale();
  return (
    <div className="container-x py-10">
      <Breadcrumbs items={[{ label: pick(locale, 'Writing', 'الكتابة'), href: '/practice/writing' }, { label: pick(locale, w.title, w.titleAr) }]} />
      <header className="max-w-3xl">
        <div className="flex flex-wrap items-center gap-2">
          <LevelChip level={w.level} locale={locale} />
          <span className="badge bg-ink-100 text-ink-500">{w.type.replace('-', ' ')}</span>
          <span className="badge bg-ink-100 text-ink-500">{w.minWords}–{w.maxWords} {pick(locale, 'words', 'كلمة')}</span>
        </div>
        <h1 className="mt-3 text-3xl font-extrabold">{pick(locale, w.title, w.titleAr)}</h1>
      </header>
      <div className="mt-6">
        <WritingStudio task={w} />
      </div>
    </div>
  );
}
