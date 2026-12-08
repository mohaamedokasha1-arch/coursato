import { PageHeader } from '@/components/ui';
import { SearchClient } from '@/components/search/SearchClient';
import { serverLocale, pick } from '@/lib/server-locale';
import { allWords } from '@/data/vocabulary';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Search — COURSENO',
  description: 'Search every course, grammar lesson, word, reading, listening track, conversation, game and article on COURSENO — in English or Arabic.',
  path: '/search',
  noIndex: true,
});

type Props = { searchParams: Promise<{ q?: string }> };

export default async function SearchPage({ searchParams }: Props) {
  const { q } = await searchParams;
  const locale = await serverLocale();
  return (
    <>
      <PageHeader
        eyebrow={pick(locale, 'Search', 'بحث')}
        title={pick(locale, 'Find anything in one box', 'لاقي أي حاجة في خانة واحدة')}
        text={pick(
          locale,
          `Courses, grammar topics, ${allWords.length} dictionary words, readings, listening, conversations, games and articles. Arabic queries work too.`,
          `دورات ومواضيع جرامر و${allWords.length} كلمة في القاموس وقراءات واستماع ومحادثات وألعاب ومقالات. البحث بالعربي شغال كمان.`,
        )}
        tone="soft"
      />
      <div className="container-x max-w-3xl py-10">
        <SearchClient initialQuery={q ?? ''} />
      </div>
    </>
  );
}
