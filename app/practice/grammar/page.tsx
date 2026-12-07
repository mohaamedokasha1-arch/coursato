import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { LevelChip, PageHeader } from '@/components/ui';
import { grammarTopics } from '@/data/grammar';
import { serverLocale } from '@/lib/server-locale';
import { CEFR_ORDER } from '@/lib/utils';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Grammar Academy — 32 English Grammar Topics with Arabic Explanations',
  description: 'Learn English grammar from sentence structure to advanced constructions. Each topic includes English and Arabic explanations, rules, examples, common mistakes and verified practice exercises.',
  path: '/practice/grammar',
});

const groups: { level: string; label: string; labelAr: string }[] = [
  { level: 'a1', label: 'Foundations · A1', labelAr: 'الأساسيات · A1' },
  { level: 'a2', label: 'Building Blocks · A2', labelAr: 'بناء القواعد · A2' },
  { level: 'b1', label: 'Intermediate · B1', labelAr: 'متوسط · B1' },
  { level: 'b2', label: 'Upper Intermediate · B2', labelAr: 'فوق المتوسط · B2' },
  { level: 'c1', label: 'Advanced · C1', labelAr: 'متقدم · C1' },
];

export default async function GrammarAcademy() {
  const locale = await serverLocale();
  const totalQuestions = grammarTopics.reduce((a, t) => a + t.exercises.questions.length, 0);
  return (
    <>
      <PageHeader
        eyebrow="Grammar Academy"
        title={locale === 'ar' ? 'أكاديمية الجرامر' : 'Grammar Academy'}
        text={
          locale === 'ar'
            ? `${grammarTopics.length} موضوع جرامر من تركيب الجملة لحد التراكيب المتقدمة — كل موضوع بشرح عربي وإنجليزي وأمثلة وأخطاء شائعة و${totalQuestions} تمرين متحقق.`
            : `${grammarTopics.length} structured topics from sentence structure to advanced constructions — each with Arabic + English explanations, rules, examples, common mistakes and ${totalQuestions} verified exercises.`
        }
        tone="soft"
      />
      <div className="container-x py-12">
        <div className="mb-8 flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-ink-400">{locale === 'ar' ? 'الانتقال:' : 'Jump to:'}</span>
          {groups.map((g) => (
            <a key={g.level} href={`#level-${g.level}`} className="rounded-full border border-ink-200 bg-white px-3 py-1 text-[11.5px] font-bold text-ink-600 hover:border-royal-300 hover:text-royal-700">
              {g.label.split(' · ')[0]}
            </a>
          ))}
        </div>

        <div className="space-y-12">
          {groups.map((g) => {
            const topics = grammarTopics.filter((t) => t.level === g.level);
            if (!topics.length) return null;
            return (
              <section key={g.level} id={`level-${g.level}`} className="scroll-mt-24">
                <div className="mb-4 flex items-center gap-3">
                  <h2 className="text-xl font-extrabold text-navy-950">{locale === 'ar' ? g.labelAr : g.label}</h2>
                  <span className="badge bg-ink-100 text-ink-500">{topics.length}</span>
                  <span className="h-px flex-1 bg-ink-200" aria-hidden />
                </div>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {topics.map((t) => (
                    <Link key={t.slug} href={`/practice/grammar/${t.slug}`} className="card-hover group flex flex-col p-5">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-[14.5px] font-bold leading-snug text-navy-950 group-hover:text-royal-700">{locale === 'ar' ? t.titleAr : t.title}</h3>
                        <LevelChip level={t.level} locale={locale} />
                      </div>
                      <p className="mt-2 flex-1 text-[12.5px] leading-6 text-ink-500">{locale === 'ar' ? t.summaryAr : t.summary}</p>
                      <div className="mt-3 flex items-center justify-between border-t border-ink-100 pt-2.5">
                        <span className="text-[11px] font-semibold text-ink-400">{t.exercises.questions.length} {locale === 'ar' ? 'تمارين' : 'exercises'}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-ink-300 transition group-hover:translate-x-0.5 group-hover:text-royal-600 rtl:rotate-180" aria-hidden />
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        <aside className="mt-14 rounded-2xl border border-royal-200 bg-royal-50 p-5 sm:p-6">
          <h2 className="text-[15px] font-bold text-navy-950">{locale === 'ar' ? 'الجرامر جزء مش كل الحكاية' : 'Grammar is one part of the story'}</h2>
          <p className="mt-1.5 max-w-2xl text-[13px] leading-6 text-ink-600">
            {locale === 'ar'
              ? 'الجرامر لوحده مابيعملش طلاقة. ادمجه مع مركز التدريب: مفردات واستماع ومحادثة وكتابة كل يوم.'
              : 'Grammar alone does not create fluency. Pair it with the practice hub: daily vocabulary, listening, conversations and writing.'}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link href="/practice" className="btn-primary !py-2 !text-[12.5px]">{locale === 'ar' ? 'مركز التدريب' : 'Practice hub'}</Link>
            <Link href="/practice/speaking" className="btn-secondary !py-2 !text-[12.5px]">{locale === 'ar' ? 'تدريب المحادثة' : 'Speaking practice'}</Link>
          </div>
        </aside>
      </div>
    </>
  );
}
