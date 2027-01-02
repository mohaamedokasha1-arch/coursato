import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '@/components/ui';
import { levelGuides } from '@/data/levels';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'مستويات الإنجليزي من A1 لـ C2 بالعربي — إيه معنى كل مستوى',
  description: 'شرح مستويات الإنجليزي CEFR بالعربي: إيه اللي تقدر تعمله في كل مستوى، القواعد اللي بتتغطى، عدد الكلمات، ساعات الدراسة، والكورس المناسب على كورسينو.',
  path: '/levels',
});

const GRADIENT = ['bg-ink-200', 'bg-royal-200', 'bg-royal-300', 'bg-sky-300', 'bg-sky-400', 'bg-grape-400', 'bg-grape-600'];

export default async function LevelsPage() {
  const locale = await serverLocale();
  return (
    <>
      <PageHeader
        eyebrow="CEFR Framework"
        title={pick(locale, 'Levels that mean something', 'مستويات ليها معنى')}
        text={pick(
          locale,
          'The Common European Framework of Reference describes what a learner can actually do. Here is the honest version: what each level covers, how long it usually takes, and where you fit.',
          'الإطار الأوروبي المرجعي بيوصف المتعلم بيقدر يعمل إيه فعلًا. دي النسخة الصادقة: كل مستوى بيغطي إيه، وبياخد وقت قد إيه، وإنت فين.',
        )}
        tone="soft"
      />
      <div className="container-x py-12">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="space-y-4">
            {levelGuides.map((l, i) => (
              <article key={l.id} className="card overflow-hidden">
                <div className="flex items-stretch">
                  <div className={`w-2 shrink-0 ${GRADIENT[i]}`} aria-hidden />
                  <div className="flex-1 p-5">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h2 className="font-display text-lg font-extrabold text-navy-950">{pick(locale, l.title, l.titleAr)}</h2>
                        <p className="text-[12.5px] font-semibold text-ink-500">{pick(locale, l.subtitle, l.subtitleAr)}</p>
                      </div>
                      <Link href={`/levels/${l.id}`} className="inline-flex items-center gap-1 text-[11.5px] font-bold text-royal-700 hover:underline">
                        {pick(locale, 'Full guide', 'الدليل الكامل')} <ArrowRight className="h-3 w-3 rtl:rotate-180" aria-hidden />
                      </Link>
                    </div>
                    <ul className="mt-3 grid gap-1.5 sm:grid-cols-2">
                      {(locale === 'ar' ? l.canDoAr : l.canDo).map((c) => (
                        <li key={c} className="flex items-start gap-1.5 text-[12px] leading-5 text-ink-600">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-royal-500" aria-hidden /> {c}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-ink-100 pt-2.5">
                      <span className="badge bg-ink-100 text-ink-500">{l.hours}</span>
                      <Link href={`/courses/${l.courseSlug}`} className="text-[11px] font-bold text-royal-700 hover:underline">{pick(locale, 'Open course', 'افتح الدورة')} →</Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <aside className="space-y-4">
            <div className="rounded-2xl bg-navy-950 p-5 text-white lg:sticky lg:top-24">
              <h2 className="font-display text-base font-extrabold">{pick(locale, 'Which level am I?', 'أنا في أنهي مستوى؟')}</h2>
              <p className="mt-1 text-[12px] leading-5 text-white/65">
                {pick(locale, 'A 30-question test with weighted scoring gives you a CEFR estimate, a skill breakdown and a recommended course.', 'اختبار ٣٠ سؤال بتصحيح موزون يديك تقدير CEFR وتحليل للمهارات ودورة مقترحة.')}
              </p>
              <Link href="/placement-test" className="mt-3 inline-flex w-full justify-center rounded-xl bg-sun-400 px-4 py-2.5 text-[12.5px] font-extrabold text-navy-950 hover:bg-sun-300">
                {pick(locale, 'Take the free test', 'اعمل الاختبار المجاني')}
              </Link>
              <p className="mt-2 text-[10px] leading-4 text-white/40">
                {pick(locale, 'It does not assess speaking or writing — those need a teacher.', 'مابيقيّمش المحادثة أو الكتابة — دول محتاجين مدرّس.')}
              </p>
            </div>
            <div className="card p-4">
              <h2 className="text-[11px] font-extrabold uppercase tracking-wider text-ink-400">{pick(locale, 'Study time reality', 'الحقيقة عن وقت الدراسة')}</h2>
              <p className="mt-1.5 text-[11.5px] leading-5 text-ink-500">
                {pick(locale, 'Moving up one full CEFR band typically takes 100–200 hours of focused study. No platform can compress that honestly — what we can do is make every minute count.', 'الانتقال مستوى كامل في CEFR بياخد عادةً ١٠٠–٢٠٠ ساعة دراسة مركزة. مفيش منصة تقدر تختصر ده بصدق — اللي نقدر نعمله إننا نخلي كل دقيقة مفيدة.')}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
