import { notFound } from 'next/navigation';
import { Breadcrumbs, LevelChip } from '@/components/ui';
import { ExerciseEngine } from '@/components/exercise/ExerciseEngine';
import { ListeningPlayer } from '@/components/listening/ListeningPlayer';
import { listeningBySlug, listeningTracks } from '@/data/listening';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return listeningTracks.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const t = listeningBySlug[slug];
  if (!t) return pageMeta({ title: 'Listening', description: 'Listening exercise', path: `/practice/listening/${slug}`, noIndex: true });
  return pageMeta({ title: `${t.title} — Listening Practice`, description: `Listening practice for CEFR ${t.level.toUpperCase()}: ${t.title}. Full transcript and ${t.questions.length} comprehension questions.`, path: `/practice/listening/${t.slug}` });
}

export default async function TrackPage({ params }: Params) {
  const { slug } = await params;
  const t = listeningBySlug[slug];
  if (!t) notFound();
  const locale = await serverLocale();
  const dictation = t.kind === 'dictation';

  return (
    <div className="container-x py-10">
      <Breadcrumbs items={[{ label: pick(locale, 'Listening', 'الاستماع'), href: '/practice/listening' }, { label: pick(locale, t.title, t.titleAr) }]} />
      <header className="max-w-3xl">
        <div className="flex flex-wrap items-center gap-2">
          <LevelChip level={t.level} locale={locale} />
          <span className="badge bg-ink-100 text-ink-500">{t.kind}</span>
          <span className="badge bg-ink-100 text-ink-500">{t.minutes} {pick(locale, 'min', 'دقيقة')}</span>
        </div>
        <h1 className="mt-3 text-3xl font-extrabold">{pick(locale, t.title, t.titleAr)}</h1>
        <p className="mt-2 text-[13.5px] leading-6 text-ink-500">
          {dictation
            ? pick(locale, 'Listen first, then type the missing words. Reveal the transcript only after you answer.', 'اسمع الأول وبعدين اكتب الكلمات الناقصة. اكشف النص بعد الإجابة.')
            : pick(locale, 'Listen once without reading, then answer. Use the transcript to check yourself.', 'اسمع مرة من غير قراءة، وبعدين جاوب. استخدم النص للتأكد.')}
        </p>
      </header>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div>
          <ListeningPlayer track={t} hideTranscript={dictation} />
          <div className="mt-6">
            <ExerciseEngine questions={t.questions} title={pick(locale, 'Comprehension', 'الفهم')} quizKind="listening" quizRefId={t.slug} />
          </div>
        </div>
        <aside className="card h-fit p-5">
          <h2 className="text-[12px] font-extrabold uppercase tracking-wider text-ink-400">{pick(locale, 'How to practise', 'إزاي تتدرب')}</h2>
          <ol className="mt-2 list-decimal space-y-1.5 ps-4 text-[12.5px] leading-6 text-ink-600">
            <li>{pick(locale, 'Listen once at 0.9× speed without reading.', 'اسمع مرة بسرعة 0.9 من غير قراءة.')}</li>
            <li>{pick(locale, 'Answer the questions.', 'جاوب الأسئلة.')}</li>
            <li>{pick(locale, 'Read the transcript and replay tricky lines.', 'اقرأ النص وأعد السطور الصعبة.')}</li>
            <li>{pick(locale, 'Repeat aloud and shadow the speaker.', 'كرر بصوت عالي ورا المتكلم.')}</li>
          </ol>
          <p className="mt-3 rounded-xl bg-sun-50 px-3 py-2 text-[11.5px] font-medium text-sun-900">
            {pick(locale, 'Voice quality depends on your device. This is a practice fallback, not studio audio.', 'جودة الصوت بتعتمد على جهازك. ده بديل للتدريب مش تسجيل استوديو.')}
          </p>
        </aside>
      </div>
    </div>
  );
}
