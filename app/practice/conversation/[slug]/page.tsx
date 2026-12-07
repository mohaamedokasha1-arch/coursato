import { notFound } from 'next/navigation';
import { Breadcrumbs, LevelChip } from '@/components/ui';
import { ConversationSim } from '@/components/conversation/ConversationSim';
import { conversationBySlug, conversationScenarios } from '@/data/conversations';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return conversationScenarios.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const c = conversationBySlug[slug];
  if (!c) return pageMeta({ title: 'Conversation', description: 'Conversation practice', path: `/practice/conversation/${slug}`, noIndex: true });
  return pageMeta({ title: `${c.title} — English Conversation Practice`, description: `${c.setting}. ${c.goal} Branching dialogue with Arabic translation and coaching feedback.`, path: `/practice/conversation/${c.slug}` });
}

export default async function ScenarioPage({ params }: Params) {
  const { slug } = await params;
  const c = conversationBySlug[slug];
  if (!c) notFound();
  const locale = await serverLocale();
  return (
    <div className="container-x py-10">
      <Breadcrumbs items={[{ label: pick(locale, 'Conversations', 'المحادثات'), href: '/practice/conversation' }, { label: pick(locale, c.title, c.titleAr) }]} />
      <header className="max-w-3xl">
        <div className="flex flex-wrap items-center gap-2">
          <LevelChip level={c.level} locale={locale} />
          <span className="badge bg-ink-100 text-ink-500">{pick(locale, c.setting, c.settingAr)}</span>
        </div>
        <h1 className="mt-3 text-3xl font-extrabold">{pick(locale, c.title, c.titleAr)}</h1>
        <p className="mt-2 text-[13.5px] leading-6 text-ink-500">{pick(locale, c.goal, c.goalAr)}</p>
      </header>
      <div className="mt-6">
        <ConversationSim scenario={c} />
      </div>
    </div>
  );
}
