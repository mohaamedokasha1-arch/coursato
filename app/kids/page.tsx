import Link from 'next/link';
import { ArrowRight, Gamepad2, Star, Trophy } from 'lucide-react';
import { Coco } from '@/components/brand/Coco';
import { KidsUnitsGrid } from '@/components/kids/KidsUnitsGrid';
import { currentUser, getStats, getUserProgress } from '@/lib/db/queries';
import { kidsUnits } from '@/data/kids-units';
import { games } from '@/data/games';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'COURSENO Kids — English Adventures for Ages 4–12',
  description: 'A safe, playful English world for children: 25 picture-word units, 15 real games, listening and story time with Coco the owl. Parent-supervised accounts, no ads, no public profiles.',
  path: '/kids',
});

export default async function KidsHome() {
  const locale = await serverLocale();
  const user = await currentUser();
  const isKid = user?.audience === 'kids';
  const progress = isKid && user ? await getUserProgress(user.id) : null;
  const stats = isKid && user ? await getStats(user.id) : null;
  const doneUnitIds = new Set(
    (progress?.lessons ?? []).filter((l) => l.status === 'completed' && l.lessonId.endsWith('-l5')).map((l) => l.lessonId.slice(0, l.lessonId.lastIndexOf('-l5'))),
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-grape-50/40 to-white">
      <div className="container-x py-8">
        {/* Hero */}
        <section className="relative overflow-hidden rounded-[2rem] border-4 border-white bg-gradient-to-br from-grape-600 via-royal-600 to-sky-500 p-6 text-white shadow-kids sm:p-9">
          <div className="absolute -end-8 -top-8 h-32 w-32 rounded-full bg-sun-300/30 blur-2xl" aria-hidden />
          <div className="relative flex flex-col items-center gap-5 sm:flex-row sm:items-center">
            <Coco className="h-28 w-28 shrink-0 drop-shadow-lg sm:h-32 sm:w-32" mood="cheer" animate />
            <div className="text-center sm:text-start">
              <p className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 font-kids text-[11px] font-extrabold uppercase tracking-wider">
                <Star className="h-3.5 w-3.5 fill-sun-300 text-sun-300" aria-hidden /> {pick(locale, 'Ages 4–12', 'من ٤ لـ ١٢ سنة')}
              </p>
              <h1 className="mt-2 font-kids text-3xl font-extrabold leading-tight sm:text-4xl">
                {isKid && user ? pick(locale, `Hi ${user.name.split(' ')[0]}! Let’s play English!`, `أهلًا يا ${user.name.split(' ')[0]}! يلا نلعب إنجليزي!`) : pick(locale, 'Welcome to Coco’s world!', 'أهلًا بعالم كوكو!')}
              </h1>
              <p className="mt-1 max-w-lg font-kids text-[13.5px] font-semibold leading-6 text-white/80">
                {pick(locale, 'Words, games, stories and songs — English that feels like play. Every unit has five short activities and a star at the end.', 'كلمات وألعاب وقصص — إنجليزي زي اللعب. كل وحدة فيها خمس أنشطة قصيرة ونجمة في الآخر.')}
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
                {isKid ? (
                  <Link href="#units" className="rounded-xl bg-white px-4 py-2.5 font-kids text-[13px] font-extrabold text-grape-700 hover:bg-sun-50">
                    {pick(locale, 'Start a unit', 'ابدأ وحدة')} <ArrowRight className="ms-1 inline h-3.5 w-3.5 rtl:rotate-180" aria-hidden />
                  </Link>
                ) : (
                  <Link href="/register" className="rounded-xl bg-white px-4 py-2.5 font-kids text-[13px] font-extrabold text-grape-700 hover:bg-sun-50">
                    {pick(locale, 'Create a kids profile', 'اعمل ملف طفل')}
                  </Link>
                )}
                <Link href="/kids/games" className="rounded-xl bg-white/15 px-4 py-2.5 font-kids text-[13px] font-extrabold text-white hover:bg-white/25">
                  <Gamepad2 className="me-1 inline h-4 w-4" aria-hidden /> {pick(locale, 'Games arcade', 'صالة الألعاب')}
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Kid stats */}
        {stats && progress && (
          <section aria-label="My stars" className="mt-4 grid grid-cols-3 gap-3">
            {[
              { icon: Star, v: stats.xp, l: pick(locale, 'Stars (XP)', 'نجوم') },
              { icon: Trophy, v: doneUnitIds.size, l: pick(locale, 'Units finished', 'وحدات خلصت') },
              { icon: Gamepad2, v: stats.completedLessons, l: pick(locale, 'Activities done', 'أنشطة') },
            ].map((s) => (
              <div key={s.l} className="rounded-2xl border-2 border-white bg-white p-3 text-center shadow-kids">
                <s.icon className="mx-auto h-5 w-5 fill-sun-300 text-sun-500" aria-hidden />
                <p className="mt-1 font-kids text-2xl font-extrabold text-grape-700">{s.v}</p>
                <p className="font-kids text-[10.5px] font-bold text-ink-400">{s.l}</p>
              </div>
            ))}
          </section>
        )}

        {/* Units */}
        <section id="units" className="mt-8 scroll-mt-20">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="font-kids text-2xl font-extrabold text-grape-700">{pick(locale, 'Your learning adventure', 'مغامرتك في التعلم')}</h2>
              <p className="font-kids text-[12.5px] font-semibold text-ink-500">{kidsUnits.length} {pick(locale, 'units · 5 activities each', 'وحدة · ٥ أنشطة لكل وحدة')}</p>
            </div>
            <p className="rounded-full bg-white px-3 py-1 font-kids text-[11px] font-bold text-grape-700 shadow-sm">
              {doneUnitIds.size}/{kidsUnits.length} ⭐
            </p>
          </div>
          <KidsUnitsGrid
            units={kidsUnits.map((u) => ({ slug: u.slug, number: u.number, title: u.title, titleAr: u.titleAr, emoji: u.emoji, ageGroup: u.ageGroup, color: u.color, words: u.words.length }))}
            done={Array.from(doneUnitIds)}
          />
        </section>

        {/* Games + Parent note */}
        <section className="mt-10 grid gap-4 sm:grid-cols-2">
          <Link href="/kids/games" className="group rounded-3xl border-4 border-white bg-gradient-to-br from-sun-100 to-sun-50 p-6 shadow-kids">
            <span className="text-4xl" aria-hidden>🎮</span>
            <h2 className="mt-2 font-kids text-xl font-extrabold text-navy-950">{pick(locale, `${games.length} games to play`, `${games.length} لعبة للعب`)}</h2>
            <p className="font-kids text-[12.5px] font-semibold text-ink-500">{pick(locale, 'Memory, spelling, listening and counting games.', 'ألعاب الذاكرة والتهجئة والاستماع والعد.')}</p>
            <ul className="mt-2 flex flex-wrap gap-1">
              {games.slice(0, 6).map((g) => (
                <li key={g.slug} className="rounded-full bg-white px-2 py-0.5 font-kids text-[10.5px] font-bold text-ink-500">{g.emoji} {locale === 'ar' ? g.titleAr : g.title}</li>
              ))}
            </ul>
            <span className="mt-3 inline-flex items-center gap-1 font-kids text-[12px] font-extrabold text-grape-700">{pick(locale, 'Enter the arcade', 'ادخل الصالة')} <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden /></span>
          </Link>
          <div className="rounded-3xl border-4 border-white bg-white p-6 shadow-kids">
            <span className="text-4xl" aria-hidden>👨‍👩‍👧</span>
            <h2 className="mt-2 font-kids text-xl font-extrabold text-navy-950">{pick(locale, 'For parents', 'لأولياء الأمور')}</h2>
            <ul className="mt-2 space-y-1.5 font-kids text-[12px] font-semibold text-ink-500">
              <li>• {pick(locale, 'Profiles are created by a parent or guardian', 'الملفات بتتعمل من ولي الأمر')}</li>
              <li>• {pick(locale, 'No ads, no chat, no public profiles', 'بدون إعلانات أو شات أو ملفات عامة')}</li>
              <li>• {pick(locale, 'Weekly goals and honest progress reports', 'أهداف أسبوعية وتقارير تقدم صادقة')}</li>
            </ul>
            <Link href="/parent" className="mt-3 inline-flex items-center gap-1 font-kids text-[12px] font-extrabold text-royal-700 hover:underline">{pick(locale, 'Parent dashboard', 'لوحة ولي الأمر')} <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden /></Link>
          </div>
        </section>
      </div>
    </div>
  );
}
