/**
 * School curriculum: stage → grade → subject → unit → lesson.
 *
 * The English subject reuses the existing CEFR courses (one course per grade),
 * so every English lesson is a real /learn page that already exists. The other
 * subjects are filled in gradually: a grade whose units are still empty says so
 * honestly instead of showing an empty shell.
 */

import { MORE_CURRICULUM } from './curriculum-more';
import { PRIMARY_MORE_CURRICULUM } from './curriculum-primary-more';
import { PREP_CURRICULUM } from './curriculum-prep';
import { SECONDARY_CURRICULUM } from './curriculum-secondary';

export type StageId = 'primary' | 'preparatory' | 'secondary';
export type SubjectId = 'arabic' | 'math' | 'science' | 'english';

export type Stage = {
  id: StageId;
  name: string;
  nameAr: string;
  grades: { id: string; label: string; labelAr: string; grade: number }[];
};

export type Lesson = {
  id: string;
  title: string;
  titleAr: string;
  minutes: number;
  /** Short teaching body: two or three paragraphs of plain text, Arabic first. */
  bodyAr?: string[];
  bodyEn?: string[];
  /** For English lessons this points at the existing /learn page. */
  href?: string;
};

export type Unit = { id: string; title: string; titleAr: string; lessons: Lesson[] };

export type Subject = { id: SubjectId; name: string; nameAr: string; emoji: string; tint: string };

export const SUBJECTS: Subject[] = [
  { id: 'arabic', name: 'Arabic', nameAr: 'اللغة العربية', emoji: '📖', tint: 'bg-sun-50 text-sun-800' },
  { id: 'math', name: 'Mathematics', nameAr: 'الرياضيات', emoji: '➗', tint: 'bg-royal-50 text-royal-800' },
  { id: 'science', name: 'Science', nameAr: 'العلوم', emoji: '🔬', tint: 'bg-mint-50 text-mint-800' },
  { id: 'english', name: 'English', nameAr: 'اللغة الإنجليزية', emoji: '🌍', tint: 'bg-grape-50 text-grape-800' },
];

export const STAGES: Stage[] = [
  {
    id: 'primary',
    name: 'Primary',
    nameAr: 'المرحلة الابتدائية',
    grades: [
      { id: 'p1', label: 'Grade 1', labelAr: 'الصف الأول', grade: 1 },
      { id: 'p2', label: 'Grade 2', labelAr: 'الصف الثاني', grade: 2 },
      { id: 'p3', label: 'Grade 3', labelAr: 'الصف الثالث', grade: 3 },
      { id: 'p4', label: 'Grade 4', labelAr: 'الصف الرابع', grade: 4 },
      { id: 'p5', label: 'Grade 5', labelAr: 'الصف الخامس', grade: 5 },
      { id: 'p6', label: 'Grade 6', labelAr: 'الصف السادس', grade: 6 },
    ],
  },
  {
    id: 'preparatory',
    name: 'Preparatory',
    nameAr: 'المرحلة الإعدادية',
    grades: [
      { id: 'm1', label: 'Grade 7', labelAr: 'الأول الإعدادي', grade: 7 },
      { id: 'm2', label: 'Grade 8', labelAr: 'الثاني الإعدادي', grade: 8 },
      { id: 'm3', label: 'Grade 9', labelAr: 'الثالث الإعدادي', grade: 9 },
    ],
  },
  {
    id: 'secondary',
    name: 'Secondary',
    nameAr: 'المرحلة الثانوية',
    grades: [
      { id: 's1', label: 'Grade 10', labelAr: 'الأول الثانوي', grade: 10 },
      { id: 's2', label: 'Grade 11', labelAr: 'الثاني الثانوي', grade: 11 },
      { id: 's3', label: 'Grade 12', labelAr: 'الثالث الثانوي', grade: 12 },
    ],
  },
];

/** English: one existing CEFR course per grade, so every grade opens real lessons. */
export const ENGLISH_COURSE_BY_GRADE: Record<string, string> = {
  p1: 'pre-a1-starter',
  p2: 'pre-a1-starter',
  p3: 'a1-beginner',
  p4: 'a1-beginner',
  p5: 'a2-elementary',
  p6: 'a2-elementary',
  m1: 'b1-intermediate',
  m2: 'b1-intermediate',
  m3: 'b2-upper-intermediate',
  s1: 'b2-upper-intermediate',
  s2: 'c1-advanced',
  s3: 'c2-proficiency',
};

export function findStage(id: string) {
  return STAGES.find((s) => s.id === id);
}

export function findGrade(stageId: string, gradeId: string) {
  return findStage(stageId)?.grades.find((g) => g.id === gradeId);
}

/**
 * Units for one grade + subject. Only grades listed here have lessons; the rest
 * render an honest "content is being written" state instead of an empty page.
 */
const BASE_CURRICULUM: Record<string, Record<SubjectId, Unit[]>> = {
  p1: {
    arabic: [
      {
        id: 'p1-ar-u1',
        title: 'Letters and sounds',
        titleAr: 'الحروف والأصوات',
        lessons: [
          {
            id: 'p1-ar-l1',
            title: 'The Arabic alphabet',
            titleAr: 'حروف الهجاء',
            minutes: 10,
            bodyAr: [
              'اللغة العربية ٢٨ حرفًا، تُكتب من اليمين إلى اليسار. الحرف يتغير شكله حسب موقعه في الكلمة: في البداية، وفي الوسط، وفي النهاية، أو منفصلًا.',
              'خُذ حرف الباء: «بَ» في بداية «باب»، و«ـبـ» في وسط «كتب»، و«ـب» في نهاية «قلب». الشكل تغيّر، لكن الحرف واحد.',
              'جرّب الآن: اكتب كلمة من عندك فيها حرف الباء في الوسط.',
            ],
            bodyEn: [
              'Arabic has 28 letters and is written right to left. A letter changes shape with its position in the word: beginning, middle, end, or standing alone.',
              'Take the letter ب (b): «بَ» at the start of «باب» (door), «ـبـ» in the middle of «كتب» (he wrote), «ـب» at the end of «قلب» (heart). Same letter, different shape.',
              'Now try: write a word where ب sits in the middle.',
            ],
          },
          {
            id: 'p1-ar-l2',
            title: 'Short vowels (harakat)',
            titleAr: 'الحركات: الفتحة والضمة والكسرة',
            minutes: 10,
            bodyAr: [
              'الحركات هي التي تحدد نطق الحرف: الفتحة تجعل الحرف «أَ»، والضمة «أُ»، والكسرة «إِ». بدون الحركة يبقى الحرف ساكنًا لا يُنطق وحده.',
              'قارن: «كَتَبَ» (kataba) و«كُتُب» (kutub). نفس الحروف، والمعنى اختلف لأن الحركات اختلفت.',
              'اسمع الفرق في ذهنك: فتحة = صوت مفتوح، ضمة = صوت منضم للشفتين، كسرة = صوت ممال لأسفل.',
            ],
            bodyEn: [
              'The harakat decide how a letter sounds: fatha gives «أَ», damma gives «أُ», kasra gives «إِ». Without a vowel a letter is silent on its own.',
              'Compare «كَتَبَ» (kataba, he wrote) with «كُتُب» (kutub, books). Same letters, different meaning because the vowels changed.',
            ],
          },
          {
            id: 'p1-ar-l3',
            title: 'Reading your first word',
            titleAr: 'أول كلمة تقرأها',
            minutes: 10,
            bodyAr: [
              'اقرأ بالترتيب من اليمين: «بـ + َ + تـ + ٌ» تصبح «بَيتٌ»؟ لا — انتبه للحروف نفسها: بـ، يـ، ت. النتيجة «بَيت»: مكان ننام فيه.',
              'القراءة مهارة تُبنى بالتكرار: حرف حرف، ثم مقطع مقطع، ثم الكلمة كاملة.',
              'اقرأ الكلمات الثلاث: «باب» و«بيت» و«كتب». كلها فيها حرف الباء، وفي كل مرة له شكل مختلف.',
            ],
            bodyEn: [
              'Read right to left, letter by letter, then join: بـ + يـ + ت gives «بيت» (house).',
              'Reading is built by repetition: letter, then syllable, then the whole word. Read «باب» (door), «بيت» (house), «كتب» (he wrote) — all contain ب, each in a different shape.',
            ],
          },
        ],
      },
    ],
    math: [
      {
        id: 'p1-ma-u1',
        title: 'Numbers to 20',
        titleAr: 'الأعداد حتى ٢٠',
        lessons: [
          {
            id: 'p1-ma-l1',
            title: 'Counting and place value',
            titleAr: 'العد والقيمة المكانية',
            minutes: 10,
            bodyAr: [
              'كل عدد من ١٠ إلى ٢٠ مكوّن من عشرة كاملة + آحاد. ١٤ = عشرة + ٤. لذلك نكتبه «١٤»: الواحد في خانة العشرات، والأربعة في خانة الآحاد.',
              'عدّ بالعشرة: ١٠، ثم ١١، ١٢، ١٣… كل خطوة نضيف واحدًا على خانة الآحاد.',
              'سؤال: العدد ١٧ فيه كام عشرة وكام آحاد؟',
            ],
            bodyEn: [
              'Every number from 10 to 20 is one full ten plus some units. 14 = 10 + 4, written «١٤»: 1 in the tens place, 4 in the units place.',
              'Count on from ten: 10, 11, 12… each step adds one to the units.',
            ],
          },
          {
            id: 'p1-ma-l2',
            title: 'Addition within 20',
            titleAr: 'الجمع حتى ٢٠',
            minutes: 10,
            bodyAr: [
              'الجمع يعني نضم مجموعتين. ٨ + ٥: نأخذ ٢ من الخمسة لنكمل العشرة (٨ + ٢ = ١٠)، فيتبقى ٣، فالناتج ١٣.',
              'هذه الطريقة اسمها «الإكمال إلى العشرة»، وهي أسرع من العدّ واحدًا واحدًا.',
              'جرّب: ٩ + ٦. كم تحتاج لتكمل العشرة؟',
            ],
            bodyEn: [
              'Adding joins two groups. 8 + 5: take 2 from the 5 to reach ten (8 + 2 = 10), 3 is left, so the answer is 13.',
              'This is called bridging through ten, and it is faster than counting on one by one.',
            ],
          },
          {
            id: 'p1-ma-l3',
            title: 'Subtraction as taking away',
            titleAr: 'الطرح: الأخذ من مجموعة',
            minutes: 10,
            bodyAr: [
              'الطرح هو عكس الجمع: ١٣ − ٥ تعني «من ١٣، خُذ ٥». نطرح ٣ أولًا للوصول إلى ١٠، ثم نطرح ٢، فيبقى ٨.',
              'الطرح أيضًا يعني «الفرق»: الفرق بين ١٣ و٥ هو ٨.',
              'سؤال: ١٥ − ٧ = ؟ استخدم نفس الخطوتين.',
            ],
            bodyEn: [
              'Subtraction undoes addition: 13 − 5 means take 5 away from 13. Take 3 to reach ten, then 2 more, leaving 8.',
              'It also means difference: the difference between 13 and 5 is 8.',
            ],
          },
        ],
      },
    ],
    science: [
      {
        id: 'p1-sc-u1',
        title: 'My body and my senses',
        titleAr: 'جسمي وحواسي',
        lessons: [
          {
            id: 'p1-sc-l1',
            title: 'The five senses',
            titleAr: 'الحواس الخمس',
            minutes: 10,
            bodyAr: [
              'عندنا خمس حواس: البصر (العين)، السمع (الأذن)، الشم (الأنف)، التذوق (اللسان)، واللمس (الجلد).',
              'كل حاسة ترسل رسالة إلى المخ، والمخ يفسّرها. لذلك تعرف أن التفاحة حمراء وباردة وحلوة في نفس اللحظة.',
              'سؤال: لو أغمضت عينيك وأمسكت شيئًا، أي حاسة تخبرك أنه ناعم؟',
            ],
            bodyEn: [
              'We have five senses: sight (eyes), hearing (ears), smell (nose), taste (tongue) and touch (skin).',
              'Each sense sends a message to the brain, and the brain interprets it — that is how you know an apple is red, cold and sweet at once.',
            ],
          },
          {
            id: 'p1-sc-l2',
            title: 'Living and non-living things',
            titleAr: 'الكائنات الحية والأشياء غير الحية',
            minutes: 10,
            bodyAr: [
              'الكائن الحي ينمو، ويتنفس، ويحتاج غذاءً وماءً، وينتج أفرادًا مثله. النبات والحيوان والإنسان كائنات حية.',
              'الصخرة والكرسي لا ينموان ولا يتنفسان، فهما غير حيّين.',
              'سؤال: الشجرة كائن حي؟ ليه؟',
            ],
            bodyEn: [
              'A living thing grows, breathes, needs food and water, and makes more of its kind. Plants, animals and people are living.',
              'A rock and a chair do not grow or breathe, so they are non-living.',
            ],
          },
          {
            id: 'p1-sc-l3',
            title: 'Plants around us',
            titleAr: 'النباتات حولنا',
            minutes: 10,
            bodyAr: [
              'النبات يحتاج ضوء الشمس والماء والهواء والتربة. الجذر يمتص الماء، والساق ينقلها، والورقة تصنع الغذاء بضوء الشمس.',
              'بدون ضوء الشمس يصفرّ النبات ويضعف، لأن الورقة لا تستطيع صناعة غذائه.',
              'سؤال: لو سقيت نبتة ووضعتها في مكان مظلم أسبوعًا، إيه اللي هيحصل؟',
            ],
            bodyEn: [
              'A plant needs sunlight, water, air and soil. Roots absorb water, the stem carries it up, and leaves make food using sunlight.',
              'Without sunlight a plant turns yellow and weak, because its leaves cannot make food.',
            ],
          },
        ],
      },
    ],
    english: [],
  },
};

/** Every grade's content: the seed above plus the grades added in curriculum-more. */
export const CURRICULUM: Record<string, Record<SubjectId, Unit[]>> = {
  ...BASE_CURRICULUM,
  ...MORE_CURRICULUM,
  ...PRIMARY_MORE_CURRICULUM,
  ...PREP_CURRICULUM,
  ...SECONDARY_CURRICULUM,
};

/** Units for a grade + subject, or an empty list when that grade is not written yet. */
export function unitsFor(gradeId: string, subject: SubjectId): Unit[] {
  return CURRICULUM[gradeId]?.[subject] ?? [];
}

export function lessonCount(gradeId: string, subject: SubjectId): number {
  return unitsFor(gradeId, subject).reduce((n, u) => n + u.lessons.length, 0);
}

export function findLesson(gradeId: string, subject: SubjectId, lessonId: string) {
  for (const unit of unitsFor(gradeId, subject)) {
    const lesson = unit.lessons.find((l) => l.id === lessonId);
    if (lesson) return { unit, lesson };
  }
  return null;
}
