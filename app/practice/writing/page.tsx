import Link from 'next/link';
import { ArrowRight, PenLine } from 'lucide-react';
import { LevelChip, PageHeader } from '@/components/ui';
import { writingTasks } from '@/data/writing';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Writing Academy — Emails, Essays, Reports & CVs',
  description: 'Twelve writing workshops: sentences, paragraphs, formal and informal emails, essays, reports, CVs, cover letters, academic writing and professional communication. Rule-based feedback and model answers.',
  path: '/practice/writing',
});

export default async function WritingAcademy() {
  const locale = await serverLocale();
  return (
    <>
      <PageHeader
        eyebrow="Writing Academy"
        title={pick(locale, 'Writing Academy', 'أكاديمية الكتابة')}
        text={pick(
          locale,
          'Write real things — emails, reports, essays and CVs. You get a transparent, rule-based report on structure and language patterns, plus a model answer to compare against.',
          'اكتب حاجات حقيقية — إيميلات وتقارير ومقالات وسي في. بتاخد تقرير شفاف بالقواعد عن التنظيم والأنماط اللغوية، ومعاه إجابة نموذجية تقارن بها.',
        )}
        tone="soft"
      />
      <div className="container-x py-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {writingTasks.map((w) => (
            <Link key={w.id} href={`/practice/writing/${w.slug}`} className="card-hover group flex flex-col p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-grape-50 text-grape-600"><PenLine className="h-5 w-5" aria-hidden /></span>
                <LevelChip level={w.level} locale={locale} />
              </div>
              <h2 className="mt-3 text-[15px] font-bold leading-snug text-navy-950 group-hover:text-royal-700">{pick(locale, w.title, w.titleAr)}</h2>
              <p className="mt-1.5 flex-1 line-clamp-3 text-[12.5px] leading-6 text-ink-500">{pick(locale, w.prompt, w.promptAr)}</p>
              <div className="mt-3 flex items-center justify-between border-t border-ink-100 pt-2.5 text-[11px] font-semibold text-ink-400">
                <span>{w.minWords}–{w.maxWords} {pick(locale, 'words', 'كلمة')}</span>
                <ArrowRight className="h-3.5 w-3.5 transition group-hover:text-royal-600 rtl:rotate-180" aria-hidden />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
