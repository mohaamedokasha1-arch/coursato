import Link from 'next/link';
import { PageHeader } from '@/components/ui';
import { DictionarySearch } from '@/components/vocab/DictionarySearch';
import { allWords } from '@/data/vocabulary';
import { serverLocale } from '@/lib/server-locale';
import { pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'English–Arabic Dictionary — Pronunciation, Examples & Synonyms',
  description: `Search ${allWords.length} English words with Arabic meanings, IPA pronunciation, part of speech, example sentences and synonyms.`,
  path: '/practice/dictionary',
});

export default async function DictionaryPage() {
  const locale = await serverLocale();
  const data = allWords.map((w) => ({ id: w.id, en: w.en, ar: w.ar, ipa: w.ipa, pos: w.pos, level: w.level, category: w.category, example: w.example, exampleAr: w.exampleAr, emoji: w.emoji, synonyms: w.synonyms, antonyms: w.antonyms }));
  return (
    <>
      <PageHeader
        eyebrow="Dictionary"
        title={pick(locale, 'English–Arabic Dictionary', 'قاموس إنجليزي–عربي')}
        text={pick(locale, `Search ${allWords.length} curated words. Each entry includes the Arabic meaning, pronunciation, part of speech, an example sentence and its translation.`, `ابحث في ${allWords.length} كلمة مختارة. كل مدخل فيه المعنى العربي والنطق ونوع الكلمة وجملة مثال وترجمتها.`)}
        tone="soft"
      >
        <p className="text-[12px] font-semibold text-ink-500">
          {pick(locale, 'Looking up a word?', 'بتدور على كلمة؟')}{' '}
          <Link href="/practice/vocabulary" className="text-royal-700 underline">
            {pick(locale, 'Study it as a flashcard', 'ذاكرها كفلاش كارد')}
          </Link>
        </p>
      </PageHeader>
      <div className="container-x py-10">
        <DictionarySearch words={data} />
      </div>
    </>
  );
}
