import Link from 'next/link';
import { ArrowRight, BookMarked, Volume2 } from 'lucide-react';
import { EmptyState } from '@/components/ui';
import { VocabReviewPanel } from '@/components/app/VocabReviewPanel';
import { currentUser, getUserProgress } from '@/lib/db/queries';
import { wordById } from '@/data/vocabulary';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';
import { formatDate } from '@/lib/utils';

export const metadata = pageMeta({ title: 'My Vocabulary', description: 'Every word you are learning, its status and next review date.', path: '/my-vocabulary', noIndex: true });

export default async function MyVocabularyPage() {
  const locale = await serverLocale();
  const user = await currentUser();
  if (!user) return null;
  const p = await getUserProgress(user.id);
  const today = new Date().toISOString().slice(0, 10);
  const rows = p.vocab
    .map((v) => ({ rec: v, word: wordById[v.wordId] }))
    .filter((r): r is { rec: (typeof p.vocab)[number]; word: NonNullable<(typeof wordById)[string]> } => Boolean(r.word))
    .sort((a, b) => a.rec.nextDue.localeCompare(b.rec.nextDue));
  const due = rows.filter((r) => r.rec.nextDue <= today);
  const known = rows.filter((r) => r.rec.status === 'known');
  const learning = rows.filter((r) => r.rec.status === 'learning');

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-navy-950">{pick(locale, 'My vocabulary', 'مفرداتي')}</h1>
          <p className="mt-1 text-[13px] text-ink-500">{pick(locale, 'Spaced repetition schedules each word for 1, 2, 4, 7, 15 then 30 days after you mark it known.', 'التكرار المتباعد بيجدول كل كلمة بعد يوم و٢ و٤ و٧ و١٥ و٣٠ يوم لما تعلمها كمعروفة.')}</p>
        </div>
        <div className="flex gap-2">
          <Link href="/practice/vocabulary/review" className="btn-primary !py-2 !text-[12px]">{pick(locale, `Review due (${due.length})`, `راجع المستحق (${due.length})`)}</Link>
          <Link href="/practice/vocabulary" className="btn-secondary !py-2 !text-[12px]">{pick(locale, 'Explore words', 'اكتشف كلمات')}</Link>
        </div>
      </header>

      <div className="grid grid-cols-3 gap-3">
        {[
          { v: rows.length, l: pick(locale, 'Tracked words', 'كلمات متتبعة'), tone: 'text-navy-950' },
          { v: known.length, l: pick(locale, 'Marked known', 'معروفة'), tone: 'text-mint-700' },
          { v: due.length, l: pick(locale, 'Due today', 'مستحقة النهارده'), tone: 'text-sun-700' },
        ].map((s) => (
          <div key={s.l} className="card p-4">
            <p className={`font-display text-2xl font-extrabold ${s.tone}`}>{s.v}</p>
            <p className="text-[11px] font-semibold text-ink-400">{s.l}</p>
          </div>
        ))}
      </div>

      {rows.length === 0 ? (
        <EmptyState
          icon={<BookMarked className="h-6 w-6" aria-hidden />}
          title={pick(locale, 'No saved words yet', 'لسه مفيش كلمات محفوظة')}
          text={pick(locale, 'Open any vocabulary category and mark words as known or learning — they appear here instantly.', 'افتح أي تصنيف مفردات وعلّم الكلمات اللي تعرفها واللي بتتعلمها — هتظهر هنا فورًا.')}
          action={<Link href="/practice/vocabulary" className="btn-primary !py-2 !text-[12px]">{pick(locale, 'Start with flashcards', 'ابدأ بالفلاش كاردز')}</Link>}
        />
      ) : (
        <VocabReviewPanel rows={rows.map((r) => ({ wordId: r.word.id, en: r.word.en, ar: r.word.ar, ipa: r.word.ipa, pos: r.word.pos, status: r.rec.status, nextDue: r.rec.nextDue, reviews: r.rec.reviews }))} />
      )}

      {learning.length > 0 && (
        <section aria-labelledby="learning-list">
          <h2 id="learning-list" className="text-[13px] font-extrabold text-navy-950">{pick(locale, 'Still learning', 'لسه بتتعلم')}</h2>
          <ul className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {learning.map(({ rec, word }) => (
              <li key={word.id} className="flex items-center justify-between gap-2 rounded-xl border border-ink-200 bg-white px-3 py-2.5">
                <div className="min-w-0">
                  <p className="truncate text-[12.5px] font-bold text-navy-900">{word.en}</p>
                  <p className="truncate text-[10.5px] text-ink-400" dir="rtl">{word.ar} · {word.pos}</p>
                </div>
                <span className="shrink-0 text-[9.5px] font-bold text-sun-700">{formatDate(rec.nextDue, locale)}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="rounded-2xl bg-navy-950 p-4 text-white sm:flex sm:items-center sm:justify-between">
        <p className="flex items-center gap-2 text-[12.5px] text-white/70"><Volume2 className="h-4 w-4 text-sky-300" aria-hidden /> {pick(locale, 'Every word has a browser-voice pronunciation. Use the speaker icon in the table.', 'كل كلمة ليها نطق بصوت المتصفح. استخدم أيقونة السماعة في الجدول.')}</p>
        <Link href="/practice/dictionary" className="mt-2 inline-flex items-center gap-1 text-[11.5px] font-bold text-sky-300 hover:underline sm:mt-0">{pick(locale, 'Open dictionary', 'افتح القاموس')} <ArrowRight className="h-3 w-3 rtl:rotate-180" aria-hidden /></Link>
      </div>
    </div>
  );
}
