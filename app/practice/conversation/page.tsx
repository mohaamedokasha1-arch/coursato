import Link from 'next/link';
import { ArrowRight, MessagesSquare } from 'lucide-react';
import { LevelChip, PageHeader } from '@/components/ui';
import { conversationScenarios } from '@/data/conversations';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Conversation Practice — Branching Simulations for Real Situations',
  description: 'Practise English conversations with branching simulations: introducing yourself, restaurants, hotels, airports, job interviews, business meetings and customer service. Immediate coaching feedback, no AI needed.',
  path: '/practice/conversation',
});

export default async function ConversationIndex() {
  const locale = await serverLocale();
  return (
    <>
      <PageHeader
        eyebrow="Conversation Practice"
        title={pick(locale, 'Conversation Practice', 'تدريب المحادثة')}
        text={pick(
          locale,
          'Choose your words, get coaching feedback, and hear how each reply sounds. Every scenario is a real branching dialogue built by curriculum designers — no AI, no fake “intelligent” chat.',
          'اختار كلامك واخد تغذية راجعة واسمع ردك بيمشي إزاي. كل سيناريو حوار متفرع حقيقي من فريق المنهج — بدون AI وبدون شات «ذكي» وهمي.',
        )}
        tone="soft"
      />
      <div className="container-x py-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {conversationScenarios.map((c) => (
            <Link key={c.id} href={`/practice/conversation/${c.slug}`} className="card-hover group flex flex-col p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-sky-50 text-sky-600"><MessagesSquare className="h-5 w-5" aria-hidden /></span>
                <LevelChip level={c.level} locale={locale} />
              </div>
              <h2 className="mt-3 text-[15px] font-bold text-navy-950 group-hover:text-royal-700">{pick(locale, c.title, c.titleAr)}</h2>
              <p className="mt-1 flex-1 text-[12.5px] leading-6 text-ink-500">{pick(locale, c.setting, c.settingAr)}</p>
              <div className="mt-3 flex items-center justify-between border-t border-ink-100 pt-2.5 text-[11px] font-semibold text-ink-400">
                <span>{c.turns.filter((t) => t.choices).length} {pick(locale, 'choices', 'اختيارات')}</span>
                <ArrowRight className="h-3.5 w-3.5 transition group-hover:text-royal-600 rtl:rotate-180" aria-hidden />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
