import Link from 'next/link';
import { Breadcrumbs, EmptyState } from '@/components/ui';
import { currentUser, getUserProgress } from '@/lib/db/queries';
import { wordById } from '@/data/vocabulary';
import { serverLocale, pick } from '@/lib/server-locale';
import { formatDate } from '@/lib/utils';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'My Vocabulary',
  description: 'Every word you have marked as known or still learning, with review history.',
  path: '/practice/vocabulary/my-words',
  noIndex: true,
});

export default async function MyWordsPage() {
  const locale = await serverLocale();
  const user = await currentUser();
  if (!user) {
    return (
      <div className="container-x py-16">
        <EmptyState as="h1" title={pick(locale, 'Sign in to see your words', 'سجّل الدخول تشوف كلماتك')} action={<Link href="/login" className="btn-primary">{pick(locale, 'Log in', 'تسجيل الدخول')}</Link>} />
      </div>
    );
  }
  const p = await getUserProgress(user.id);
  const rows = [...p.vocab].sort((a, b) => b.lastSeen.localeCompare(a.lastSeen));
  const known = rows.filter((r) => r.status === 'known');
  const learning = rows.filter((r) => r.status === 'learning');

  return (
    <div className="container-x py-10">
      <Breadcrumbs items={[{ label: pick(locale, 'Vocabulary', 'المفردات'), href: '/practice/vocabulary' }, { label: pick(locale, 'My words', 'كلماتي') }]} />
      <h1 className="text-3xl font-extrabold">{pick(locale, 'My vocabulary', 'مفرداتي')}</h1>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <div className="card p-4"><p className="font-display text-2xl font-extrabold text-mint-600">{known.length}</p><p className="text-[12px] font-semibold text-ink-500">{pick(locale, 'Known', 'معروفة')}</p></div>
        <div className="card p-4"><p className="font-display text-2xl font-extrabold text-sun-600">{learning.length}</p><p className="text-[12px] font-semibold text-ink-500">{pick(locale, 'Still learning', 'لسه بتعلم')}</p></div>
        <div className="card p-4"><p className="font-display text-2xl font-extrabold text-navy-950">{rows.reduce((a, r) => a + r.reviews, 0)}</p><p className="text-[12px] font-semibold text-ink-500">{pick(locale, 'Total reviews', 'إجمالي المراجعات')}</p></div>
      </div>

      {rows.length === 0 ? (
        <div className="mt-8">
          <EmptyState as="h2" icon="📚" title={pick(locale, 'No words yet', 'لسه مفيش كلمات')} text={pick(locale, 'Open a category and start marking words.', 'افتح فئة وابدأ تحدد كلمات.')} action={<Link href="/practice/vocabulary" className="btn-primary">{pick(locale, 'Browse', 'تصفح')}</Link>} />
        </div>
      ) : (
        <div className="card mt-8 overflow-x-auto">
          <table className="w-full min-w-[560px] text-start text-[12.5px]">
            <thead className="bg-ink-50 text-[10.5px] uppercase tracking-wider text-ink-500">
              <tr>
                <th scope="col" className="px-4 py-2.5 text-start">{pick(locale, 'Word', 'الكلمة')}</th>
                <th scope="col" className="px-4 py-2.5 text-start">{pick(locale, 'Meaning', 'المعنى')}</th>
                <th scope="col" className="px-4 py-2.5 text-start">{pick(locale, 'Status', 'الحالة')}</th>
                <th scope="col" className="px-4 py-2.5 text-start">{pick(locale, 'Reviews', 'المراجعات')}</th>
                <th scope="col" className="px-4 py-2.5 text-start">{pick(locale, 'Next review', 'المراجعة الجاية')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100">
              {rows.slice(0, 200).map((r) => {
                const w = wordById[r.wordId];
                if (!w) return null;
                return (
                  <tr key={r.wordId}>
                    <td className="px-4 py-2.5 font-bold text-navy-900">{w.en}{w.ipa && <span className="ms-1 font-mono text-[10.5px] text-ink-400">{w.ipa}</span>}</td>
                    <td dir="rtl" className="px-4 py-2.5 font-arabic text-ink-600">{w.ar}</td>
                    <td className="px-4 py-2.5">
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${r.status === 'known' ? 'bg-mint-100 text-mint-800' : 'bg-sun-100 text-sun-900'}`}>{r.status}</span>
                    </td>
                    <td className="px-4 py-2.5 text-ink-500">{r.reviews}</td>
                    <td className="px-4 py-2.5 text-ink-500">{formatDate(r.nextDue, locale)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
