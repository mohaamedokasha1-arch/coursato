import type { GameDef } from '@/lib/types';

/** 16 genuinely playable games. Each maps to an engine in components/kids/games. */
export const games: GameDef[] = [
  { id: 'g1', slug: 'alphabet-order', title: 'Alphabet Order', titleAr: 'ترتيب الحروف', emoji: '🔤', engine: 'alphabet-order', description: 'Put the letters back in order before the train leaves!', descriptionAr: 'رتّب الحروف تاني قبل ما القطر يمشي!', unitTags: ['alphabet'], ageGroup: '4-6' },
  { id: 'g2', slug: 'picture-match', title: 'Picture Match', titleAr: 'طابق الصورة', emoji: '🖼️', engine: 'picture-match', description: 'Match each picture to its English word.', descriptionAr: 'طابق كل صورة مع كلمتها الإنجليزية.', unitTags: ['animals', 'fruits', 'vegetables', 'body', 'clothes', 'toys'], ageGroup: '4-6' },
  { id: 'g3', slug: 'word-match', title: 'Word Match', titleAr: 'طابق الكلمات', emoji: '🔗', engine: 'word-match', description: 'Match English words with their Arabic meanings.', descriptionAr: 'طابق الكلمات الإنجليزية مع معناها بالعربي.', unitTags: ['greetings', 'family', 'school', 'food'], ageGroup: '7-9' },
  { id: 'g4', slug: 'memory-cards', title: 'Memory Cards', titleAr: 'كروت الذاكرة', emoji: '🧠', engine: 'memory', description: 'Flip cards and remember where each word is.', descriptionAr: 'اقلب الكروت وافتكر مكان كل كلمة.', unitTags: ['animals', 'colors', 'numbers'], ageGroup: '4-6' },
  { id: 'g5', slug: 'missing-letters', title: 'Missing Letters', titleAr: 'الحروف الناقصة', emoji: '🔎', engine: 'missing-letters', description: 'Fill in the missing letters to finish the word.', descriptionAr: 'كمّل الحروف الناقصة عشان تكمل الكلمة.', unitTags: ['alphabet', 'phonics'], ageGroup: '7-9' },
  { id: 'g6', slug: 'listen-and-choose', title: 'Listen & Choose', titleAr: 'اسمع واختار', emoji: '🎧', engine: 'listen-choose', description: 'Listen to the word and pick the right picture.', descriptionAr: 'اسمع الكلمة واختار الصورة الصح.', unitTags: ['animals', 'food', 'colors'], ageGroup: '4-6' },
  { id: 'g7', slug: 'word-puzzle', title: 'Word Puzzle', titleAr: 'بازل الكلمات', emoji: '🧩', engine: 'word-puzzle', description: 'Unscramble the letters to build the word.', descriptionAr: 'رتّب الحروف المبعثرة لتكوين الكلمة.', unitTags: ['vowels', 'phonics', 'spelling'], ageGroup: '7-9' },
  { id: 'g8', slug: 'drag-and-drop', title: 'Drag & Drop Sort', titleAr: 'اسحب وحدد', emoji: '🖐️', engine: 'drag-drop', description: 'Drag each word into the correct group.', descriptionAr: 'اسحب كل كلمة للمجموعة الصح.', unitTags: ['fruits', 'vegetables', 'animals'], ageGroup: '7-9' },
  { id: 'g9', slug: 'sentence-builder', title: 'Sentence Builder', titleAr: 'بناء الجملة', emoji: '🧱', engine: 'sentence-build', description: 'Tap the words in the correct order.', descriptionAr: 'دوس الكلمات بالترتيب الصح.', unitTags: ['sentences', 'daily-activities'], ageGroup: '7-9' },
  { id: 'g10', slug: 'vocabulary-challenge', title: 'Vocabulary Challenge', titleAr: 'تحدي المفردات', emoji: '🏆', engine: 'vocab-challenge', description: 'Ten timed questions. How many can you get?', descriptionAr: 'عشر أسئلة بالوقت. تقدر تجيب كام؟', unitTags: ['all'], ageGroup: '10-12' },
  { id: 'g11', slug: 'color-game', title: 'Color Game', titleAr: 'لعبة الألوان', emoji: '🎨', engine: 'color-match', description: 'Tap the colour you hear.', descriptionAr: 'دوس على اللون اللي بتسمعه.', unitTags: ['colors'], ageGroup: '4-6' },
  { id: 'g12', slug: 'number-game', title: 'Number Game', titleAr: 'لعبة الأرقام', emoji: '🔢', engine: 'number-count', description: 'Count the emojis and choose the number.', descriptionAr: 'اعدّ الإيموجي واختار الرقم.', unitTags: ['numbers'], ageGroup: '4-6' },
  { id: 'g13', slug: 'animal-match', title: 'Animal Sounds', titleAr: 'أصوات الحيوانات', emoji: '🐘', engine: 'animal-match', description: 'Which animal makes this sound?', descriptionAr: 'مين الحيوان اللي بيعمل الصوت ده؟', unitTags: ['animals'], ageGroup: '4-6' },
  { id: 'g14', slug: 'story-comprehension', title: 'Story Time', titleAr: 'وقت القصة', emoji: '📖', engine: 'story-comprehension', description: 'Read a short story and answer the questions.', descriptionAr: 'اقرأ قصة قصيرة وجاوب الأسئلة.', unitTags: ['reading'], ageGroup: '10-12' },
  { id: 'g15', slug: 'spelling-challenge', title: 'Spelling Bee', titleAr: 'تهجئة', emoji: '🐝', engine: 'spelling', description: 'Listen and type the word correctly.', descriptionAr: 'اسمع واكتب الكلمة صح.', unitTags: ['spelling', 'phonics'], ageGroup: '10-12' },
  // Speaking practice that works without a microphone: hear the model, repeat it,
  // then choose the sentence that matches what you said. Honest by design — the
  // browser does not score pronunciation, so the self-check is the feedback.
  { id: 'g16', slug: 'say-it', title: 'Say It!', titleAr: 'قولها!', emoji: '🗣️', engine: 'say-it', description: 'Hear a sentence, say it out loud, then pick the matching picture.', descriptionAr: 'اسمع الجملة، قولها بصوت عالي، وبعدين اختار الصورة المطابقة.', unitTags: ['speaking', 'sentences', 'greetings', 'daily-activities'], ageGroup: '7-9' },
];

export const gameBySlug = Object.fromEntries(games.map((g) => [g.slug, g]));
