import Link from 'next/link';
import { ArrowRight, Clock } from 'lucide-react';
import { PageHeader } from '@/components/ui';
import { blogPosts } from '@/data/blog';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';
import { formatDate } from '@/lib/utils';

export const metadata = pageMeta({
  title: 'The COURSENO Blog — Honest English Learning',
  description: 'Practical articles on English grammar, interviews, kids’ learning and what AI can and cannot do for language learners.',
  path: '/blog',
});

export default async function BlogIndex() {
  const locale = await serverLocale();
  const [featured, ...rest] = [...blogPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  return (
    <>
      <PageHeader
        eyebrow="The Blog"
        title={pick(locale, 'Notes from the curriculum team', 'نوتات من فريق المنهج')}
        text={pick(locale, 'Long-form, specific, no listicle filler. Every article links to a page where you can practise what it explains.', 'مقالات مطولة ومحددة، بدون حشو. كل مقال بيربط بصفحة تقدر تتدرب فيها على اللي بيشرحه.')}
        tone="soft"
      />
      <div className="container-x py-12">
        <Link href={`/blog/${featured.slug}`} className="card-hover group block overflow-hidden">
          <div className="grid md:grid-cols-[minmax(0,1fr)_320px]">
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="badge bg-royal-50 text-royal-700">{featured.topic}</span>
                <span className="text-[10.5px] font-semibold text-ink-400">{formatDate(featured.publishedAt, locale)} · {featured.readMinutes} {pick(locale, 'min read', 'دقيقة قراءة')}</span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight text-navy-950 group-hover:text-royal-700 sm:text-3xl">{pick(locale, featured.title, featured.titleAr)}</h2>
              <p className="mt-2 max-w-2xl text-[13.5px] leading-7 text-ink-500">{pick(locale, featured.excerpt, featured.excerptAr)}</p>
              <p className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-bold text-royal-700">{pick(locale, 'Read the article', 'اقرأ المقال')} <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden /></p>
            </div>
            <div className="hidden items-center justify-center bg-gradient-to-br from-royal-600 to-grape-600 p-8 md:flex" aria-hidden>
              <span className="text-7xl opacity-90">{['📘', '✍️', '💼', '🧩', '🧠', '🤖'][blogPosts.indexOf(featured) % 6]}</span>
            </div>
          </div>
        </Link>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((p, i) => (
            <Link key={p.id} href={`/blog/${p.slug}`} className="card-hover group flex flex-col p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="badge bg-ink-100 text-ink-500">{p.topic}</span>
                <span className="text-2xl" aria-hidden>{['📘', '✍️', '💼', '🧩', '🧠', '🤖'][(i + 1) % 6]}</span>
              </div>
              <h2 className="mt-2.5 flex-1 text-[15px] font-bold leading-snug text-navy-950 group-hover:text-royal-700">{pick(locale, p.title, p.titleAr)}</h2>
              <p className="mt-1.5 line-clamp-3 text-[12px] leading-5 text-ink-500">{pick(locale, p.excerpt, p.excerptAr)}</p>
              <p className="mt-3 flex items-center gap-1 border-t border-ink-100 pt-2.5 text-[10px] font-semibold text-ink-400"><Clock className="h-3 w-3" aria-hidden /> {p.readMinutes} {pick(locale, 'min', 'دقيقة')} · {formatDate(p.publishedAt, locale)}</p>
            </Link>
          ))}
        </div>

        <div className="mt-10 rounded-2xl bg-navy-950 p-6 text-center text-white">
          <h2 className="font-display text-lg font-extrabold">{pick(locale, 'Reading about English is not learning English', 'القراءة عن الإنجليزي مش تعلم إنجليزي')}</h2>
          <p className="mx-auto mt-1 max-w-lg text-[12.5px] leading-6 text-white/65">{pick(locale, 'Take one idea from these articles and practise it for ten minutes today.', 'خد فكرة واحدة من المقالات دي وطبقها عشر دقايق النهارده.')}</p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <Link href="/practice" className="btn-sun !py-2 !text-[12px]">{pick(locale, 'Open the practice hub', 'افتح مركز التدريب')}</Link>
            <Link href="/placement-test" className="rounded-lg border border-white/20 px-3 py-2 text-[12px] font-bold hover:bg-white/10">{pick(locale, 'Find my level', 'اعرف مستواي')}</Link>
          </div>
        </div>
      </div>
    </>
  );
}
