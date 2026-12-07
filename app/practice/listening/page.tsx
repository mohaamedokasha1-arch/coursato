import Link from 'next/link';
import { ArrowRight, Headphones, Info } from 'lucide-react';
import { LevelChip, PageHeader } from '@/components/ui';
import { listeningTracks } from '@/data/listening';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Listening Lab — Dialogues, Announcements & Dictation',
  description: 'Improve English listening with dialogues, announcements and dictation exercises. Every track includes a full transcript and comprehension questions.',
  path: '/practice/listening',
});

export default async function ListeningLab() {
  const locale = await serverLocale();
  return (
    <>
      <PageHeader
        eyebrow="Listening Lab"
        title={pick(locale, 'Listening Lab', 'مختبر الاستماع')}
        text={pick(
          locale,
          'Audio is generated locally in your browser with the SpeechSynthesis voice when available. Every track includes a full transcript, so you can always study — even with audio switched off.',
          'الصوت بيتولد محليًا في المتصفح بصوت SpeechSynthesis لو مدعوم. كل مقطع فيه النص الكامل، فتقدر تذاكر حتى لو الصوت مقفول.',
        )}
        tone="soft"
      />
      <div className="container-x py-12">
        <div className="mb-8 flex items-start gap-2 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-[12px] leading-5 text-sky-900">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          <p>
            {pick(
              locale,
              'Browser speech is an honest fallback, not a studio recording — voice quality depends on your device. COURSENO does not claim studio audio where it uses device voices.',
              'كلام المتصفح بديل صادق مش تسجيل استوديو — الجودة بتعتمد على جهازك. كورسينو مابيدعيش وجود صوت استوديو لما بيستخدم أصوات الجهاز.',
            )}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {listeningTracks.map((t) => (
            <Link key={t.id} href={`/practice/listening/${t.slug}`} className="card-hover group flex flex-col p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-sky-50 text-sky-600"><Headphones className="h-5 w-5" aria-hidden /></span>
                <LevelChip level={t.level} locale={locale} />
              </div>
              <h2 className="mt-3 text-[15px] font-bold text-navy-950 group-hover:text-royal-700">{pick(locale, t.title, t.titleAr)}</h2>
              <p className="mt-1 flex-1 text-[12px] text-ink-500">{t.kind} · {t.lines.length} {pick(locale, 'lines', 'سطر')} · {t.minutes} {pick(locale, 'min', 'دقيقة')}</p>
              <div className="mt-3 flex items-center justify-between border-t border-ink-100 pt-2.5 text-[11px] font-semibold text-ink-400">
                <span>{t.questions.length} {pick(locale, 'questions', 'أسئلة')}</span>
                <ArrowRight className="h-3.5 w-3.5 transition group-hover:text-royal-600 rtl:rotate-180" aria-hidden />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
