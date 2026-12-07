import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Clock, UserRound } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui';
import { blogBySlug, blogPosts } from '@/data/blog';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';
import { formatDate } from '@/lib/utils';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const post = blogBySlug[slug];
  if (!post) return pageMeta({ title: 'Article not found', description: 'Article not found', path: `/blog/${slug}`, noIndex: true });
  return pageMeta({ title: `${post.title} — COURSENO Blog`, description: post.excerpt, path: `/blog/${post.slug}`, type: 'article' });
}

/** Tiny inline renderer for the original Markdown subset used in data/blog.ts. */
function Prose({ body }: { body: string }) {
  const blocks = body.split('\n\n');
  return (
    <div className="space-y-4">
      {blocks.map((block, i) => {
        const lines = block.split('\n');
        if (lines[0].startsWith('**') && lines[0].endsWith('**')) {
          return (
            <div key={i}>
              <h2 className="mt-6 font-display text-lg font-extrabold text-navy-950">{lines[0].replace(/\*\*/g, '')}</h2>
              {lines.slice(1).filter(Boolean).map((l, j) => (
                <p key={j} className="mt-2 text-[14px] leading-8 text-ink-700">{renderInline(l)}</p>
              ))}
            </div>
          );
        }
        if (lines.every((l) => /^(\d+\.|-)\s/.test(l) || !l.trim())) {
          return (
            <ul key={i} className="space-y-1.5 ps-1">
              {lines.filter((l) => l.trim()).map((l, j) => (
                <li key={j} className="flex gap-2 text-[13.5px] leading-7 text-ink-700">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-royal-400" aria-hidden />
                  <span>{renderInline(l.replace(/^(\d+\.|-)\s/, ''))}</span>
                </li>
              ))}
            </ul>
          );
        }
        return <p key={i} className="text-[14px] leading-8 text-ink-700">{renderInline(block)}</p>;
      })}
    </div>
  );
}

function renderInline(text: string): React.ReactNode {
  // Split on **bold** and [label](href)
  const parts: React.ReactNode[] = [];
  const regex = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let key = 0;
  while ((m = regex.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const token = m[0];
    if (token.startsWith('**')) {
      parts.push(<strong key={key++} className="font-bold text-navy-950">{token.slice(2, -2)}</strong>);
    } else {
      const mm = /\[([^\]]+)\]\(([^)]+)\)/.exec(token);
      if (mm) parts.push(<Link key={key++} href={mm[2]} className="font-semibold text-royal-700 underline decoration-royal-300 underline-offset-2 hover:text-royal-800">{mm[1]}</Link>);
    }
    last = m.index + token.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts.length ? parts : text;
}

export default async function BlogPostPage({ params }: Params) {
  const { slug } = await params;
  const post = blogBySlug[slug];
  if (!post) notFound();
  const locale = await serverLocale();
  const related = blogPosts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <article className="container-x max-w-4xl py-10">
      <Breadcrumbs items={[{ label: pick(locale, 'Blog', 'المدونة'), href: '/blog' }, { label: pick(locale, post.title, post.titleAr) }]} />
      <header className="mt-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="badge bg-royal-50 text-royal-700">{post.topic}</span>
          <span className="flex items-center gap-1 text-[11px] font-semibold text-ink-400"><Clock className="h-3 w-3" aria-hidden /> {post.readMinutes} {pick(locale, 'min read', 'دقيقة قراءة')}</span>
        </div>
        <h1 className="mt-3 font-display text-3xl font-extrabold leading-tight text-navy-950 sm:text-4xl">{pick(locale, post.title, post.titleAr)}</h1>
        <p className="mt-2 text-[14px] leading-7 text-ink-500">{pick(locale, post.excerpt, post.excerptAr)}</p>
        <div className="mt-4 flex flex-wrap items-center gap-3 border-y border-ink-100 py-3 text-[11.5px] text-ink-500">
          <span className="flex items-center gap-1.5 font-semibold"><UserRound className="h-3.5 w-3.5" aria-hidden /> {post.author}</span>
          <span>·</span>
          <span>{formatDate(post.publishedAt, locale)}</span>
        </div>
      </header>

      <div className="mt-6">
        {locale === 'ar' && post.bodyAr ? (
          <>
            <div dir="rtl" className="font-arabic">
              <Prose body={post.bodyAr} />
            </div>
            <details className="mt-8 rounded-xl border border-ink-200 bg-white p-4">
              <summary className="cursor-pointer text-[11.5px] font-bold text-royal-700">{pick(locale, 'Read in English', 'اقرأ بالإنجليزي')}</summary>
              <div className="mt-3"><Prose body={post.body} /></div>
            </details>
          </>
        ) : (
          <>
            <Prose body={post.body} />
            {post.bodyAr && (
              <details className="mt-8 rounded-xl border border-ink-200 bg-white p-4">
                <summary className="cursor-pointer text-[11.5px] font-bold text-royal-700">{pick(locale, 'النسخة العربية', 'Arabic version')}</summary>
                <div dir="rtl" className="mt-3 font-arabic"><Prose body={post.bodyAr} /></div>
              </details>
            )}
          </>
        )}
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-ink-50 p-4">
        <Link href="/blog" className="inline-flex items-center gap-1 text-[12px] font-bold text-ink-500 hover:text-navy-900"><ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden /> {pick(locale, 'All articles', 'كل المقالات')}</Link>
        <Link href="/practice" className="btn-primary !py-2 !text-[12px]">{pick(locale, 'Practise now', 'اتدرب دلوقتي')} <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden /></Link>
      </div>

      <section className="mt-10" aria-labelledby="related">
        <h2 id="related" className="text-[12px] font-extrabold uppercase tracking-wider text-ink-400">{pick(locale, 'Keep reading', 'كمّل قراءة')}</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {related.map((p) => (
            <Link key={p.id} href={`/blog/${p.slug}`} className="card-hover p-4">
              <p className="text-[10px] font-bold uppercase tracking-wide text-royal-600">{p.topic}</p>
              <p className="mt-1 text-[12.5px] font-bold leading-snug text-navy-950">{pick(locale, p.title, p.titleAr)}</p>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
