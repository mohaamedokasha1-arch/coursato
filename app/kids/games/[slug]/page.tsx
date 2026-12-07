import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { GameEngine } from '@/components/kids/games/engines';
import { gameBySlug, games } from '@/data/games';
import { serverLocale, pick } from '@/lib/server-locale';
import { pageMeta } from '@/lib/seo';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return games.map((g) => ({ slug: g.slug }));
}

const INSTRUCTIONS: Record<string, { en: string; ar: string }> = {
  'alphabet-order': { en: 'Find the missing letter', ar: 'لاقي الحرف الناقص' },
  'picture-match': { en: 'Match the word to its picture', ar: 'طابق الكلمة مع صورتها' },
  'word-match': { en: 'Match the English word with its Arabic meaning', ar: 'طابق الكلمة الإنجليزية مع معناها بالعربي' },
  memory: { en: 'Flip two cards and find the pairs', ar: 'اقلب كرتين ولاقي الأزواج' },
  'missing-letters': { en: 'Choose the missing letter to finish the word', ar: 'اختار الحرف الناقص لتكمل الكلمة' },
  'listen-and-choose': { en: 'Listen carefully, then tap the picture', ar: 'اسمع كويس وبعدين دوس على الصورة' },
  'word-puzzle': { en: 'Tap the letters in the correct order', ar: 'دوس الحروف بالترتيب الصح' },
  'drag-and-drop': { en: 'Pick a word, then pick its group', ar: 'اختار كلمة وبعدين اختار مجموعتها' },
  'sentence-builder': { en: 'Tap the words to build the sentence', ar: 'دوس الكلمات لبناء الجملة' },
  'vocabulary-challenge': { en: 'Ten questions, twelve seconds each!', ar: 'عشر أسئلة، ١٢ ثانية لكل سؤال!' },
  'color-game': { en: 'Tap the colour you are asked for', ar: 'دوس على اللون المطلوب' },
  'number-game': { en: 'Count the pictures and choose the number', ar: 'عدّ الصور واختار الرقم' },
  'animal-match': { en: 'Which animal makes that sound?', ar: 'مين الحيوان اللي بيعمل الصوت ده؟' },
  'story-comprehension': { en: 'Read the story, then answer the questions', ar: 'اقرأ القصة وبعدين جاوب الأسئلة' },
  'spelling-challenge': { en: 'Listen and type the word correctly', ar: 'اسمع واكتب الكلمة صح' },
};

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const g = gameBySlug[slug];
  if (!g) return pageMeta({ title: 'Game', description: 'COURSENO Kids game', path: `/kids/games/${slug}`, noIndex: true });
  return pageMeta({ title: `${g.title} — COURSENO Kids Game`, description: `${g.description} Free, ad-free and parent-supervised.`, path: `/kids/games/${g.slug}` });
}

export default async function GamePage({ params }: Params) {
  const { slug } = await params;
  const game = gameBySlug[slug];
  if (!game) notFound();
  const locale = await serverLocale();
  const ins = INSTRUCTIONS[slug] ?? { en: 'Play and learn!', ar: 'العب واتعلم!' };
  return (
    <div className="min-h-screen bg-gradient-to-b from-grape-50/60 via-white to-white">
      <div className="mx-auto max-w-3xl px-4 pt-4">
        <Link href="/kids/games" className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[11.5px] font-bold text-grape-700 shadow-sm hover:bg-grape-50">
          <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden /> {pick(locale, 'All games', 'كل الألعاب')}
        </Link>
      </div>
      <GameEngine engine={game.engine} slug={game.slug} title={game.title} titleAr={game.titleAr} emoji={game.emoji} instructionEn={ins.en} instructionAr={ins.ar} />
    </div>
  );
}
