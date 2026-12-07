import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Headphones, PenLine, Star, Volume2 } from 'lucide-react';
import { Coco } from '@/components/brand/Coco';
import { KidsWordCards } from '@/components/kids/KidsWordCards';
import { KidsUnitQuiz } from '@/components/kids/KidsUnitQuiz';
import { currentUser, getUserProgress } from '@/lib/db/queries';
import { kidsUnitBySlug, kidsUnits } from '@/data/kids-units';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';
import { cn } from '@/lib/utils';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return kidsUnits.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const u = kidsUnitBySlug[slug];
  if (!u) return pageMeta({ title: 'Kids unit', description: 'COURSENO Kids unit', path: `/kids/unit/${slug}`, noIndex: true });
  return pageMeta({ title: `${u.title} — COURSENO Kids`, description: `${u.intro} Unit ${u.number} for ages ${u.ageGroup}.`, path: `/kids/unit/${u.slug}` });
}

const KIND_ICON = { vocabulary: BookOpen, listening: Headphones, speaking: Volume2, writing: PenLine, assessment: Star } as const;

export default async function KidsUnitPage({ params }: Params) {
  const { slug } = await params;
  const unit = kidsUnitBySlug[slug];
  if (!unit) notFound();
  const locale = await serverLocale();
  const user = await currentUser();
  const p = user && user.audience === 'kids' ? await getUserProgress(user.id) : null;
  const doneIds = new Set((p?.lessons ?? []).filter((l) => l.status === 'completed').map((l) => l.lessonId));
  const doneCount = unit.lessons.filter((l) => doneIds.has(l.id)).length;
  const idx = kidsUnits.findIndex((u) => u.slug === slug);
  const prev = kidsUnits[idx - 1];
  const next = kidsUnits[idx + 1];

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-white to-grape-50/40">
      <div className="container-x py-6">
        <div className="flex items-center justify-between gap-2">
          <Link href="/kids" className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 font-kids text-[11.5px] font-bold text-grape-700 shadow-sm hover:bg-grape-50">
            <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden /> {pick(locale, 'All units', 'كل الوحدات')}
          </Link>
          <span className="rounded-full bg-white px-3 py-1.5 font-kids text-[11px] font-extrabold text-grape-700 shadow-sm">{doneCount}/{unit.lessons.length} ⭐</span>
        </div>

        <header className="mt-4 flex flex-col items-center gap-4 rounded-[2rem] border-4 border-white bg-gradient-to-br from-grape-500 to-royal-600 p-6 text-center text-white shadow-kids sm:flex-row sm:text-start">
          <span className="grid h-20 w-20 shrink-0 place-items-center rounded-3xl bg-white/15 text-5xl">{unit.emoji}</span>
          <div className="flex-1">
            <p className="font-kids text-[11px] font-extrabold uppercase tracking-[0.16em] text-sun-200">{pick(locale, `Unit ${unit.number}`, `الوحدة ${unit.number}`)} · {unit.ageGroup}</p>
            <h1 className="font-kids text-3xl font-extrabold">{pick(locale, unit.title, unit.titleAr)}</h1>
            <p className="mt-1 max-w-xl font-kids text-[13px] font-semibold leading-6 text-white/85">{pick(locale, unit.intro, unit.introAr)}</p>
          </div>
          <Coco className="h-20 w-20 shrink-0" mood="happy" />
        </header>

        <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="space-y-5">
            <section className="rounded-3xl border-2 border-white bg-white p-5 shadow-kids">
              <h2 className="font-kids text-lg font-extrabold text-grape-700">{pick(locale, 'Activities', 'الأنشطة')}</h2>
              <p className="font-kids text-[11.5px] font-semibold text-ink-400">{pick(locale, 'Do them in order — each one takes about five minutes.', 'اعملهم بالترتيب — كل نشاط حوالي ٥ دقايق.')}</p>
              <ol className="mt-3 space-y-2">
                {unit.lessons.map((l, i) => {
                  const Icon = KIND_ICON[l.kind as keyof typeof KIND_ICON] ?? BookOpen;
                  const done = doneIds.has(l.id);
                  return (
                    <li key={l.id}>
                      <Link href={user ? `/learn/course-kids/${l.id}` : '/register'} className={cn('flex items-center gap-3 rounded-2xl border-2 p-3 transition', done ? 'border-mint-200 bg-mint-50/50' : 'border-ink-100 bg-white hover:border-grape-300 hover:bg-grape-50/40')}>
                        <span className={cn('grid h-10 w-10 shrink-0 place-items-center rounded-xl font-kids text-sm font-extrabold', done ? 'bg-mint-500 text-white' : 'bg-grape-100 text-grape-700')}>
                          {done ? <CheckCircle2 className="h-5 w-5" aria-hidden /> : i + 1}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="font-kids text-[13.5px] font-extrabold text-navy-950">{pick(locale, l.title, l.titleAr)}</p>
                          <p className="flex items-center gap-1 font-kids text-[10.5px] font-semibold text-ink-400"><Icon className="h-3 w-3" aria-hidden /> {l.minutes} {pick(locale, 'min', 'دقيقة')} · +{l.xp} ⭐</p>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-grape-300 rtl:rotate-180" aria-hidden />
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </section>

            <section className="rounded-3xl border-2 border-white bg-white p-5 shadow-kids">
              <h2 className="font-kids text-lg font-extrabold text-grape-700">{pick(locale, 'New words', 'كلمات جديدة')}</h2>
              <p className="font-kids text-[11.5px] font-semibold text-ink-400">{pick(locale, 'Tap a card to hear the word.', 'دوس على الكارت تسمع الكلمة.')}</p>
              <div className="mt-3">
                <KidsWordCards words={unit.words.map((w) => ({ id: w.id, en: w.en, ar: w.ar, emoji: w.emoji, example: w.example }))} />
              </div>
            </section>

            {unit.quiz.length > 0 && (
              <section className="rounded-3xl border-2 border-white bg-white p-5 shadow-kids">
                <h2 className="font-kids text-lg font-extrabold text-grape-700">{pick(locale, 'Quiz time!', 'وقت الكويز!')}</h2>
                <p className="font-kids text-[11.5px] font-semibold text-ink-400">{pick(locale, 'Answer the questions and collect stars.', 'جاوب الأسئلة واجمع نجوم.')}</p>
                <div className="mt-3"><KidsUnitQuiz unitSlug={unit.slug} questions={unit.quiz.slice(0, 5).map((q) => ({ id: q.id, prompt: q.prompt, options: q.options ?? [], answers: q.answers, explanation: q.explanation, explanationAr: q.explanationAr }))} /></div>
              </section>
            )}
          </div>

          <aside className="space-y-3">
            <div className="rounded-3xl border-2 border-white bg-white p-4 shadow-kids">
              <h2 className="font-kids text-[13px] font-extrabold text-grape-700">{pick(locale, 'You will learn', 'هتتعلم')}</h2>
              <ul className="mt-2 space-y-1.5">
                {(locale === 'ar' ? unit.objectivesAr : unit.objectives).map((o) => (
                  <li key={o} className="flex gap-1.5 font-kids text-[11.5px] font-semibold leading-5 text-ink-500"><CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-mint-500" aria-hidden /> {o}</li>
                ))}
              </ul>
            </div>
            {unit.grammarTip && (
              <div className="rounded-3xl border-2 border-sun-200 bg-sun-50 p-4">
                <h2 className="font-kids text-[13px] font-extrabold text-sun-900">💡 {pick(locale, 'Coco’s tip', 'نصيحة كوكو')}</h2>
                <p className="mt-1 font-kids text-[11.5px] font-semibold leading-5 text-sun-900/80">{pick(locale, unit.grammarTip.en, unit.grammarTip.ar)}</p>
              </div>
            )}
            <div className="rounded-3xl border-2 border-white bg-white p-4 shadow-kids">
              <h2 className="font-kids text-[13px] font-extrabold text-grape-700">{pick(locale, 'Practise more', 'تدريب أكتر')}</h2>
              <Link href="/kids/games" className="mt-2 block rounded-xl bg-grape-50 px-3 py-2 text-center font-kids text-[11.5px] font-extrabold text-grape-700 hover:bg-grape-100">🎮 {pick(locale, 'Games arcade', 'صالة الألعاب')}</Link>
              <Link href="/practice/listening" className="mt-1.5 block rounded-xl bg-sky-50 px-3 py-2 text-center font-kids text-[11.5px] font-extrabold text-sky-800 hover:bg-sky-100">🎧 {pick(locale, 'Listening fun', 'استماع ممتع')}</Link>
            </div>
            <nav className="flex gap-2" aria-label={pick(locale, 'Units', 'الوحدات')}>
              {prev && <Link href={`/kids/unit/${prev.slug}`} className="flex-1 rounded-xl bg-white px-2 py-2 text-center font-kids text-[10.5px] font-bold text-grape-700 shadow-sm">← {prev.emoji} {pick(locale, prev.title, prev.titleAr)}</Link>}
              {next && <Link href={`/kids/unit/${next.slug}`} className="flex-1 rounded-xl bg-white px-2 py-2 text-center font-kids text-[10.5px] font-bold text-grape-700 shadow-sm">{pick(locale, next.title, next.titleAr)} {next.emoji} →</Link>}
            </nav>
          </aside>
        </div>
      </div>
    </div>
  );
}
