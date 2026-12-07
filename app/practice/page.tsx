import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageHeader, SectionHeading } from '@/components/ui';
import { serverLocale } from '@/lib/server-locale';
import { translate } from '@/lib/i18n';
import { grammarTopics } from '@/data/grammar';
import { allWords, vocabCategories } from '@/data/vocabulary';
import { readingMaterials } from '@/data/reading';
import { listeningTracks } from '@/data/listening';
import { writingTasks } from '@/data/writing';
import { conversationScenarios } from '@/data/conversations';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Practice Hub — Grammar, Vocabulary, Listening, Reading, Writing & Speaking',
  description: 'Targeted English practice: 32 grammar topics, 22 vocabulary categories, listening labs, reading library, writing workshops and branching conversation simulations. Free and bilingual.',
  path: '/practice',
});

const areas = [
  { key: 'practice.grammar', href: '/practice/grammar', emoji: '📐', count: (l: 'en' | 'ar') => `${grammarTopics.length} ${l === 'ar' ? 'درس' : 'topics'}`, text: 'Rules, examples, common mistakes and verified exercises.', textAr: 'قواعد وأمثلة وأخطاء شائعة وتمارين متحققة.' },
  { key: 'practice.vocabulary', href: '/practice/vocabulary', emoji: '🔤', count: (l: 'en' | 'ar') => `${allWords.length} ${l === 'ar' ? 'كلمة' : 'words'}`, text: 'Flashcards, spaced repetition and 22 categories.', textAr: 'فلاش كاردز وتكرار متباعد و٢٢ فئة.' },
  { key: 'practice.listening', href: '/practice/listening', emoji: '🎧', count: (l: 'en' | 'ar') => `${listeningTracks.length} ${l === 'ar' ? 'مقطع' : 'tracks'}`, text: 'Dialogues, announcements and dictation with transcripts.', textAr: 'حوارات وإعلانات وإملاء مع النصوص.' },
  { key: 'practice.reading', href: '/practice/reading', emoji: '📖', count: (l: 'en' | 'ar') => `${readingMaterials.length} ${l === 'ar' ? 'نص' : 'texts'}`, text: 'Stories and articles with bilingual vocabulary and quizzes.', textAr: 'قصص ومقالات بمفردات ثنائية وكويزات.' },
  { key: 'practice.writing', href: '/practice/writing', emoji: '✍️', count: (l: 'en' | 'ar') => `${writingTasks.length} ${l === 'ar' ? 'مهمة' : 'tasks'}`, text: 'Emails, essays and reports with rule-based feedback.', textAr: 'إيميلات ومقالات وتقارير بتغذية راجعة بالقواعد.' },
  { key: 'practice.speaking', href: '/practice/speaking', emoji: '🎤', count: (l: 'en' | 'ar') => `${conversationScenarios.length} ${l === 'ar' ? 'سيناريو' : 'scenarios'}`, text: 'Branching dialogues with coaching feedback.', textAr: 'حوارات متفرعة بتغذية راجعة.' },
  { key: 'practice.pronunciation', href: '/practice/pronunciation', emoji: '🗣️', count: () => 'IPA + audio', text: 'Syllables, stress and minimal pairs.', textAr: 'مقاطع ونبرات وأزواج صوتية.' },
  { key: 'practice.conversation', href: '/practice/conversation', emoji: '💬', count: (l: 'en' | 'ar') => `${conversationScenarios.length} ${l === 'ar' ? 'محادثة' : 'simulations'}`, text: 'Restaurant, hotel, airport, interview and more.', textAr: 'مطعم وفندق ومطار ومقابلة وأكتر.' },
  { key: 'practice.dictionary', href: '/practice/dictionary', emoji: '🔎', count: (l: 'en' | 'ar') => `${allWords.length} ${l === 'ar' ? 'مدخل' : 'entries'}`, text: 'Searchable bilingual dictionary with IPA.', textAr: 'قاموس ثنائي اللغة مع النطق الصوتي.' },
  { key: 'practice.stories', href: '/stories', emoji: '📚', count: (l: 'en' | 'ar') => `${readingMaterials.filter((r) => r.kind.includes('story')).length} ${l === 'ar' ? 'قصة' : 'stories'}`, text: 'Kids stories and short fiction for adults.', textAr: 'قصص أطفال وقصص قصيرة للكبار.' },
  { key: 'practice.challenges', href: '/challenges', emoji: '⚡', count: () => 'Daily', text: 'A new 5-question challenge each day plus streaks.', textAr: 'تحدي خمس أسئلة جديد كل يوم وسلاسل.' },
  { key: 'practice.placement', href: '/placement-test', emoji: '🎯', count: () => '30 Q', text: 'Estimate your CEFR level in fifteen minutes.', textAr: 'قدر مستواك CEFR في ربع ساعة.' },
];

export default async function PracticeHub() {
  const locale = await serverLocale();
  const t = (k: string) => translate(locale, k);
  return (
    <>
      <PageHeader eyebrow="Practice" title={t('practice.title')} text={t('practice.text')} tone="soft" />
      <div className="container-x py-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map((a) => (
            <Link key={a.href} href={a.href} className="card-hover group flex flex-col p-5">
              <div className="flex items-start justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-royal-50 text-xl" aria-hidden>{a.emoji}</span>
                <span className="badge bg-ink-100 text-ink-500">{a.count(locale)}</span>
              </div>
              <h2 className="mt-4 text-[15px] font-bold text-navy-950 group-hover:text-royal-700">{t(a.key)}</h2>
              <p className="mt-1.5 flex-1 text-[12.5px] leading-6 text-ink-500">{locale === 'ar' ? a.textAr : a.text}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-[11.5px] font-bold text-royal-600">
                {locale === 'ar' ? 'ابدأ' : 'Open'} <ArrowRight className="h-3 w-3 rtl:rotate-180" aria-hidden />
              </span>
            </Link>
          ))}
        </div>

        <section className="mt-14">
          <SectionHeading eyebrow="Vocabulary" title={locale === 'ar' ? 'فئات المفردات' : 'Vocabulary categories'} />
          <div className="mt-6 flex flex-wrap gap-2">
            {vocabCategories.map((c) => (
              <Link key={c.slug} href={`/practice/vocabulary/${c.slug}`} className="rounded-full border border-ink-200 bg-white px-3.5 py-1.5 text-[12px] font-bold text-ink-700 hover:border-royal-300 hover:text-royal-700">
                <span aria-hidden className="me-1">{c.emoji}</span>
                {locale === 'ar' ? c.ar : c.en}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
