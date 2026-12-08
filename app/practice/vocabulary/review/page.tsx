import Link from 'next/link';
import { Breadcrumbs, EmptyState } from '@/components/ui';
import { Flashcards } from '@/components/vocab/Flashcards';
import { currentUser, getUserProgress } from '@/lib/db/queries';
import { allWords, wordById } from '@/data/vocabulary';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Spaced Repetition Review — Vocabulary',
  description: 'Review the vocabulary that is due today using a spaced-repetition schedule (1, 2, 4, 7, 15 and 30 days).',
  path: '/practice/vocabulary/review',
  noIndex: true,
});

export default async function ReviewPage() {
  const locale = await serverLocale();
  const user = await currentUser();
  if (!user) {
    return (
      <div className="container-x py-16">
        <EmptyState
          as="h1"
          title={pick(locale, 'Sign in to review', 'سجّل الدخول للمراجعة')}
          text={pick(locale, 'Spaced repetition needs your saved vocabulary history.', 'المراجعة المتباعدة محتاجة سجل مفرداتك المحفوظ.')}
          action={<Link href="/login" className="btn-primary">{pick(locale, 'Log in', 'تسجيل الدخول')}</Link>}
        />
      </div>
    );
  }
  const p = await getUserProgress(user.id);
  const today = new Date().toISOString().slice(0, 10);
  const due = p.vocab.filter((v) => v.nextDue <= today).map((v) => wordById[v.wordId]).filter(Boolean);
  const learning = p.vocab.filter((v) => v.status === 'learning').map((v) => wordById[v.wordId]).filter(Boolean);

  const words = due.length ? due : learning.length ? learning : [];

  return (
    <div className="container-x py-10">
      <Breadcrumbs items={[{ label: pick(locale, 'Vocabulary', 'المفردات'), href: '/practice/vocabulary' }, { label: pick(locale, 'Review', 'مراجعة') }]} />
      <h1 className="text-3xl font-extrabold">{pick(locale, 'Spaced repetition review', 'مراجعة بالتكرار المتباعد')}</h1>
      <p className="mt-2 max-w-2xl text-[13.5px] leading-6 text-ink-500">
        {pick(
          locale,
          `Words you mark as known are scheduled again after 1, 2, 4, 7, 15 and 30 days. ${due.length} word(s) are due today.`,
          `الكلمات اللي بتحددها كمعروفة بتتراجع بعد ١ و٢ و٤ و٧ و١٥ و٣٠ يوم. ${due.length} كلمة مستحقة النهاردة.`,
        )}
      </p>
      <div className="mt-8 max-w-3xl">
        {words.length ? (
          <Flashcards words={words} known={p.vocab.filter((v) => v.status === 'known').map((v) => v.wordId)} signedIn title={pick(locale, 'Due today', 'مستحق النهاردة')} />
        ) : (
          <EmptyState
            as="h2"
            icon="🌱"
            title={pick(locale, 'Nothing due — start learning words', 'مفيش كلمات مستحقة — ابدأ تتعلم')}
            text={pick(locale, 'Open a category and mark a few words as “Still learning” or “I know it”.', 'افتح فئة وحدد كام كلمة «لسه بتعلم» أو «عرفتها».')}
            action={<Link href="/practice/vocabulary" className="btn-primary">{pick(locale, 'Browse categories', 'تصفح الفئات')}</Link>}
          />
        )}
      </div>
      <p className="mt-4 text-[11.5px] text-ink-400">
        {pick(locale, `Total vocabulary tracked: ${p.vocab.length} of ${allWords.length} words.`, `إجمالي المفردات المسجلة: ${p.vocab.length} من ${allWords.length} كلمة.`)}
      </p>
    </div>
  );
}
