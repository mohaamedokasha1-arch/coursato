import Link from 'next/link';
import { ArrowRight, Info, Mic } from 'lucide-react';
import { PageHeader } from '@/components/ui';
import { conversationScenarios } from '@/data/conversations';
import { SpeakingLab } from '@/components/speaking/SpeakingLab';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Speaking Practice — Recording, Shadowing & Prompts',
  description: 'Practise English speaking with record-and-compare, shadowing prompts and a self-assessment rubric. Microphone permission is requested explicitly and recordings never leave your device.',
  path: '/practice/speaking',
});

const DRILLS = [
  'Hello, my name is Sara and I am from Alexandria.',
  'Could I have a table for two by the window, please?',
  'I have been studying English for two years and I want to improve my speaking.',
  'Although the meeting was long, we agreed on a clear next step.',
  'The service was excellent, and the staff were very helpful.',
];

export default async function SpeakingPage() {
  const locale = await serverLocale();
  return (
    <>
      <PageHeader
        eyebrow="Speaking"
        title={pick(locale, 'Speaking Practice', 'تدريب المحادثة الصوتية')}
        text={pick(
          locale,
          'Speak out loud, record yourself, and compare with the model. Microphone access is requested explicitly, and your recordings stay in your browser — they are never uploaded.',
          'اتكلم بصوت عالي وسجل نفسك وقارن بالنموذج. إذن الميكروفون بيطلب صراحةً، وتسجيلاتك بتفضل في متصفحك — مابتترفعش.',
        )}
        tone="soft"
      />
      <div className="container-x py-12">
        <div className="mb-8 flex items-start gap-2 rounded-xl border border-sun-200 bg-sun-50 px-4 py-3 text-[12px] leading-5 text-sun-900">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          <p>
            {pick(
              locale,
              'COURSENO does not score your pronunciation automatically. Automatic pronunciation assessment needs a real speech-assessment engine, which this version does not include. Instead you get recording, playback, a model voice and a self-assessment rubric.',
              'كورسينو مابيقيّمش نطقك تلقائيًا. التقييم التلقائي للنطق محتاج محرك تقييم صوت حقيقي مش موجود في النسخة دي. بداله بتاخد تسجيل وسماع وصوت نموذجي وقائمة تقييم ذاتي.',
            )}
          </p>
        </div>

        <section aria-labelledby="lab">
          <h2 id="lab" className="flex items-center gap-2 text-lg font-extrabold text-navy-950">
            <Mic className="h-5 w-5 text-royal-600" aria-hidden /> {pick(locale, 'Record & compare', 'سجّل وقارن')}
          </h2>
          <div className="mt-3">
            <SpeakingLab drills={DRILLS} />
          </div>
        </section>

        <section className="mt-12" aria-labelledby="scenarios">
          <h2 id="scenarios" className="text-lg font-extrabold text-navy-950">{pick(locale, 'Speaking scenarios', 'سيناريوهات كلام')}</h2>
          <p className="mt-1 text-[13px] text-ink-500">{pick(locale, 'Speak the learner turns aloud, then compare with the suggested replies.', 'قول أدوار المتعلم بصوت عالي وبعدين قارن بالردود المقترحة.')}</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {conversationScenarios.slice(0, 6).map((c) => (
              <Link key={c.id} href={`/practice/conversation/${c.slug}`} className="card-hover group flex items-center justify-between gap-3 p-4">
                <div>
                  <p className="text-[13.5px] font-bold text-navy-950 group-hover:text-royal-700">{pick(locale, c.title, c.titleAr)}</p>
                  <p className="text-[11px] text-ink-400">{c.level.toUpperCase()} · {c.turns.length} {pick(locale, 'turns', 'أدوار')}</p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-ink-300 transition group-hover:text-royal-600 rtl:rotate-180" aria-hidden />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
