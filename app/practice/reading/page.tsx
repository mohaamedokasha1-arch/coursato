import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { LevelChip, PageHeader } from '@/components/ui';
import { readingMaterials } from '@/data/reading';
import { serverLocale } from '@/lib/server-locale';
import { pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Reading Academy — Stories & Articles with Arabic Translation',
  description: 'Read English stories and articles with full Arabic translations, vocabulary lists, comprehension questions and explained answers. Beginner to advanced.',
  path: '/practice/reading',
});

const kinds: { id: string; en: string; ar: string; emoji: string }[] = [
  { id: 'all', en: 'All texts', ar: 'كل النصوص', emoji: '📚' },
  { id: 'kids-story', en: 'Kids stories', ar: 'قصص أطفال', emoji: '🧒' },
  { id: 'conversation', en: 'Conversations', ar: 'محادثات', emoji: '💬' },
  { id: 'science', en: 'Science', ar: 'علوم', emoji: '🔬' },
  { id: 'technology', en: 'Technology', ar: 'تقنية', emoji: '💻' },
  { id: 'business', en: 'Business', ar: 'أعمال', emoji: '📈' },
  { id: 'travel', en: 'Travel', ar: 'سفر', emoji: '✈️' },
  { id: 'article', en: 'Articles', ar: 'مقالات', emoji: '📰' },
];

export default async function ReadingAcademy() {
  const locale = await serverLocale();
  return (
    <>
      <PageHeader
        eyebrow="Reading Academy"
        title={pick(locale, 'Reading Academy', 'أكاديمية القراءة')}
        text={pick(
          locale,
          'Every text has a full Arabic translation, a vocabulary list, comprehension questions and explained answers. Reading progress is saved to your account.',
          'كل نص فيه ترجمة عربية كاملة وقائمة مفردات وأسئلة فهم وإجابات مشروحة. تقدم القراءة بيتحفظ في حسابك.',
        )}
        tone="soft"
      />
      <div className="container-x py-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {readingMaterials.map((r) => (
            <Link key={r.id} href={`/stories/${r.slug}`} className="card-hover group flex flex-col p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="badge bg-ink-100 text-ink-500">{kinds.find((k) => k.id === r.kind)?.emoji} {r.kind.replace('-', ' ')}</span>
                <LevelChip level={r.level} locale={locale} />
              </div>
              <h2 className="mt-3 text-[15px] font-bold leading-snug text-navy-950 group-hover:text-royal-700">{pick(locale, r.title, r.titleAr)}</h2>
              <p className="mt-1.5 flex-1 text-[12.5px] leading-6 text-ink-500">{pick(locale, r.summary, r.summaryAr)}</p>
              <div className="mt-3 flex items-center justify-between border-t border-ink-100 pt-2.5 text-[11px] font-semibold text-ink-400">
                <span>{r.minutes} {pick(locale, 'min read', 'دقيقة قراءة')}</span>
                <span>{r.questions.length} {pick(locale, 'questions', 'سؤال')}</span>
                <ArrowRight className="h-3.5 w-3.5 text-ink-300 transition group-hover:text-royal-600 rtl:rotate-180" aria-hidden />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
