import Link from 'next/link';
import { ArrowRight, Star, Trophy } from 'lucide-react';
import { Coco } from '@/components/brand/Coco';
import { KidsGamesGrid } from '@/components/kids/KidsGamesGrid';
import { games } from '@/data/games';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'COURSENO Kids Games — 15 Real Learning Games',
  description: 'Fifteen genuinely playable English games for kids aged 4–12: alphabet, memory, spelling, listening, counting, colours and sentence building. No ads, no timers you cannot skip.',
  path: '/kids/games',
});

export default async function KidsGamesPage() {
  const locale = await serverLocale();
  return (
    <div className="min-h-screen bg-gradient-to-b from-grape-50/70 via-white to-white">
      <div className="container-x py-10">
        <header className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-start">
          <Coco className="h-24 w-24 shrink-0" mood="cheer" />
          <div>
            <p className="inline-flex items-center gap-1.5 rounded-full bg-sun-100 px-3 py-1 font-kids text-[11px] font-extrabold uppercase tracking-wider text-sun-900">
              <Trophy className="h-3.5 w-3.5" aria-hidden /> {pick(locale, 'Games Arcade', 'صالة الألعاب')}
            </p>
            <h1 className="mt-2 font-kids text-3xl font-extrabold tracking-tight text-grape-700 sm:text-4xl">{pick(locale, 'Play, learn, collect stars!', 'العب واتعلم واجمع نجوم!')}</h1>
            <p className="mt-1 max-w-xl font-kids text-[14px] font-semibold text-ink-500">
              {pick(locale, 'Fifteen real games. Every one teaches a word, a sound or a sentence. No ads, no strangers, no public profiles.', 'خمسة عشر لعبة حقيقية. كل واحدة بتعلمك كلمة أو صوت أو جملة. مفيش إعلانات ولا غرباء ولا ملفات عامة.')}
            </p>
          </div>
        </header>

        <KidsGamesGrid games={games.map((g) => ({ slug: g.slug, title: g.title, titleAr: g.titleAr, emoji: g.emoji, description: g.description, descriptionAr: g.descriptionAr, ageGroup: g.ageGroup }))} />

        <div className="mt-10 flex flex-col items-center gap-2 rounded-3xl bg-grape-600 p-6 text-center text-white sm:flex-row sm:text-start">
          <Star className="h-8 w-8 shrink-0 fill-sun-300 text-sun-300" aria-hidden />
          <div className="flex-1">
            <p className="font-kids text-lg font-extrabold">{pick(locale, 'Stars go to your account!', 'النجوم بتروح لحسابك!')}</p>
            <p className="text-[12px] text-white/75">{pick(locale, 'Sign in as a kid and every game saves stars plus XP to your parent-supervised profile.', 'سجّل دخول كطفل وكل لعبة هتحفظ نجوم وXP على ملفك تحت إشراف ولي الأمر.')}</p>
          </div>
          <Link href="/kids" className="rounded-xl bg-white px-4 py-2 font-kids text-[13px] font-extrabold text-grape-700 hover:bg-sun-50">{pick(locale, 'Back to Coco’s world', 'ارجع لعالم كوكو')} <ArrowRight className="ms-1 inline h-3.5 w-3.5 rtl:rotate-180" aria-hidden /></Link>
        </div>
      </div>
    </div>
  );
}
