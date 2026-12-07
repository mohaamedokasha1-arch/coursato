import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { PageHeader } from '@/components/ui';
import { vocabCategories, allWords, wordOfTheDay, wordsByCategory } from '@/data/vocabulary';
import { serverLocale } from '@/lib/server-locale';
import { currentUser, getUserProgress } from '@/lib/db/queries';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Vocabulary Academy — 22 Categories, Flashcards & Spaced Repetition',
  description: 'Build English vocabulary with bilingual word cards, IPA, examples, synonyms and spaced repetition. Categories for daily life, business, programming, travel, health and more.',
  path: '/practice/vocabulary',
});

export default async function VocabularyAcademy() {
  const locale = await serverLocale();
  const user = await currentUser();
  const progress = user ? await getUserProgress(user.id) : null;
  const known = progress?.vocab.filter((v) => v.status === 'known').map((v) => v.wordId) ?? [];
  const due = progress?.vocab.filter((v) => v.nextDue <= new Date().toISOString().slice(0, 10)) ?? [];
  const wotd = wordOfTheDay();

  return (
    <>
      <PageHeader
        eyebrow="Vocabulary Academy"
        title={locale === 'ar' ? 'أكاديمية المفردات' : 'Vocabulary Academy'}
        text={
          locale === 'ar'
            ? `${allWords.length} كلمة مع النطق والمعنى والأمثلة. فلاش كاردز وتكرار متباعد — اتعلم ${vocabCategories.length} فئة من الحياة اليومية للبرمجة والأعمال.`
            : `${allWords.length} words with pronunciation, Arabic meanings and example sentences. Flashcards plus spaced repetition across ${vocabCategories.length} real-world categories.`
        }
        tone="soft"
      >
        <div className="flex flex-wrap gap-2">
          <Link href="/practice/vocabulary/review" className="btn-primary !py-2.5 !text-[13px]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden />
            {locale === 'ar' ? `مراجعة اليوم (${due.length})` : `Today’s review (${due.length})`}
          </Link>
          <Link href="/practice/vocabulary/my-words" className="btn-secondary !py-2.5 !text-[13px]">
            {locale === 'ar' ? `كلماتي (${known.length})` : `My words (${known.length})`}
          </Link>
        </div>
      </PageHeader>

      <div className="container-x py-12">
        <section className="mb-12">
          <div className="grid gap-5 md:grid-cols-[1.4fr_1fr]">
            <div className="rounded-3xl border border-royal-200 bg-gradient-to-br from-royal-50 to-white p-6">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-royal-600">{locale === 'ar' ? 'كلمة اليوم' : 'Word of the day'}</p>
              <div className="mt-3 flex flex-wrap items-end gap-3">
                <h2 className="font-display text-3xl font-extrabold text-navy-950">{wotd.en}</h2>
                {wotd.ipa && <span className="font-mono text-[13px] text-ink-400">{wotd.ipa}</span>}
                <span className="badge bg-white text-ink-500 ring-1 ring-ink-200">{wotd.pos}</span>
              </div>
              <p dir="rtl" className="mt-1 font-arabic text-xl font-bold text-royal-700">{wotd.ar}</p>
              <p className="mt-3 text-[13px] leading-6 text-ink-600">{wotd.example}</p>
              <p dir="rtl" className="mt-0.5 font-arabic text-[12.5px] text-ink-500">{wotd.exampleAr}</p>
              <Link href={`/practice/dictionary/${encodeURIComponent(wotd.en)}`} className="mt-4 inline-flex items-center gap-1 text-[12px] font-bold text-royal-700 hover:underline">
                {locale === 'ar' ? 'افتح في القاموس' : 'Open in dictionary'} <ArrowRight className="h-3 w-3 rtl:rotate-180" aria-hidden />
              </Link>
            </div>
            <div className="grid gap-3">
              <div className="rounded-2xl border border-ink-200 bg-white p-5">
                <p className="font-display text-2xl font-extrabold text-navy-950">{known.length}</p>
                <p className="text-[12px] font-semibold text-ink-500">{locale === 'ar' ? 'كلمة عرفتها' : 'words known'}</p>
              </div>
              <div className="rounded-2xl border border-ink-200 bg-white p-5">
                <p className="font-display text-2xl font-extrabold text-sun-600">{due.length}</p>
                <p className="text-[12px] font-semibold text-ink-500">{locale === 'ar' ? 'كلمة مستحقة للمراجعة النهاردة' : 'words due for review today'}</p>
              </div>
              <Link href="/practice/vocabulary/review" className="flex items-center justify-between rounded-2xl bg-navy-950 p-5 text-white hover:bg-navy-900">
                <span className="text-[13px] font-bold">{locale === 'ar' ? 'ابدأ المراجعة المتباعدة' : 'Start spaced review'}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden />
              </Link>
            </div>
          </div>
        </section>

        <h2 className="text-xl font-extrabold text-navy-950">{locale === 'ar' ? 'اختار فئة' : 'Choose a category'}</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {vocabCategories.map((c) => {
            const ws = wordsByCategory[c.slug] ?? [];
            const ratio = known.filter((id) => ws.some((w) => w.id === id)).length;
            return (
              <Link key={c.slug} href={`/practice/vocabulary/${c.slug}`} className="card-hover group flex items-start gap-3 p-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-royal-50 text-xl" aria-hidden>{c.emoji}</span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="truncate text-[13.5px] font-bold text-navy-950 group-hover:text-royal-700">{locale === 'ar' ? c.ar : c.en}</h3>
                    <span className="shrink-0 text-[11px] font-semibold text-ink-400">{ws.length}</span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink-100">
                    <div className="h-full rounded-full bg-mint-500" style={{ width: `${ws.length ? Math.round((ratio / ws.length) * 100) : 0}%` }} />
                  </div>
                  <p className="mt-1 text-[10.5px] text-ink-400">{ratio}/{ws.length} {locale === 'ar' ? 'معروفة' : 'known'}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
