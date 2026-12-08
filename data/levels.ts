import type { CEFR } from '@/lib/types';

export type LevelGuide = {
  id: CEFR;
  title: string;
  titleAr: string;
  subtitle: string;
  subtitleAr: string;
  canDo: string[];
  canDoAr: string[];
  grammar: string[];
  vocabulary: string;
  vocabularyAr: string;
  hours: string;
  hoursAr: string;
  next: CEFR | null;
  courseSlug: string;
};

export const levelGuides: LevelGuide[] = [
  {
    id: 'pre-a1',
    title: 'Pre-A1 · Starter',
    titleAr: 'Pre-A1 · البداية',
    subtitle: 'First words, first sentences',
    subtitleAr: 'أول كلمات وأول جمل',
    canDo: ['Recognise the alphabet and simple sounds', 'Introduce yourself with one or two sentences', 'Understand very short, slow speech', 'Read short words and signs'],
    canDoAr: ['تتعرف على الحروف والأصوات', 'تعرف بنفسك في جملة أو جملتين', 'تفهم كلام قصير وبطيء جدًا', 'تقرأ كلمات قصيرة ولافتات'],
    grammar: ['Sentence structure', 'Parts of speech', 'Pronouns', 'Nouns & articles', 'Present simple (be)'],
    vocabulary: 'Around 300–500 everyday words with pictures and audio.',
    vocabularyAr: 'حوالي ٣٠٠–٥٠٠ كلمة يومية بالصور والصوت.',
    hours: 'About 40 hours of guided study',
    hoursAr: 'حوالي ٤٠ ساعة دراسة موجهة',
    next: 'a1',
    courseSlug: 'pre-a1-starter',
  },
  {
    id: 'a1',
    title: 'A1 · Beginner',
    titleAr: 'A1 · مبتدئ',
    subtitle: 'Survive and introduce yourself',
    subtitleAr: 'اتعامل وعرّف بنفسك',
    canDo: ['Ask and answer simple personal questions', 'Order food and ask for directions', 'Write a short message or form', 'Understand familiar everyday expressions'],
    canDoAr: ['تسأل وتجاوب أسئلة شخصية بسيطة', 'تطلب أكل وتسأل عن الاتجاهات', 'تكتب رسالة قصيرة أو نموذج', 'تفهم تعبيرات يومية مألوفة'],
    grammar: ['Present simple', 'Present continuous', 'Articles', 'Plurals', 'Can / can’t', 'Question forms'],
    vocabulary: 'Around 800–1,000 words across daily topics.',
    vocabularyAr: 'حوالي ٨٠٠–١٠٠٠ كلمة في مواضيع يومية.',
    hours: 'About 70 hours',
    hoursAr: 'حوالي ٧٠ ساعة',
    next: 'a2',
    courseSlug: 'a1-beginner',
  },
  {
    id: 'a2',
    title: 'A2 · Elementary',
    titleAr: 'A2 · أساسي',
    subtitle: 'Daily life and travel',
    subtitleAr: 'حياة يومية وسفر',
    canDo: ['Handle hotels, airports and shops', 'Describe past events and ongoing actions', 'Compare people, places and things', 'Write informal emails and messages'],
    canDoAr: ['تتعامل في الفنادق والمطارات والمحلات', 'توصف أحداث ماضية وأفعال مستمرة', 'تقارن بين الناس والأماكن', 'تكتب إيميلات ورسائل غير رسمية'],
    grammar: ['Past simple', 'Past continuous', 'Comparatives & superlatives', 'Prepositions', 'Adverbs', 'Conjunctions'],
    vocabulary: 'Around 1,500 words with collocations and phrasal basics.',
    vocabularyAr: 'حوالي ١٥٠٠ كلمة مع تراكيب وأساسيات phrasal.',
    hours: 'About 90 hours',
    hoursAr: 'حوالي ٩٠ ساعة',
    next: 'b1',
    courseSlug: 'a2-elementary',
  },
  {
    id: 'b1',
    title: 'B1 · Intermediate',
    titleAr: 'B1 · متوسط',
    subtitle: 'Work, study and independence',
    subtitleAr: 'شغل ودراسة واستقلال',
    canDo: ['Interview and answer behaviour questions', 'Deal with most travel situations', 'Write structured emails and short reports', 'Understand the main idea of clear, longer speech'],
    canDoAr: ['تعمل مقابلة وتجاوب أسئلة سلوكية', 'تتعامل مع معظم مواقف السفر', 'تكتب إيميلات منظمة وتقارير قصيرة', 'تفهم الفكرة الأساسية من كلام أطول وواضح'],
    grammar: ['Present perfect', 'Past perfect', 'Modals', 'Conditionals 1–2', 'Passive basics'],
    vocabulary: 'Around 2,500 words including workplace and study language.',
    vocabularyAr: 'حوالي ٢٥٠٠ كلمة تشمل لغة الشغل والدراسة.',
    hours: 'About 120 hours',
    hoursAr: 'حوالي ١٢٠ ساعة',
    next: 'b2',
    courseSlug: 'b1-intermediate',
  },
  {
    id: 'b2',
    title: 'B2 · Upper Intermediate',
    titleAr: 'B2 · فوق المتوسط',
    subtitle: 'Fluency and argument',
    subtitleAr: 'طلاقة وجدال',
    canDo: ['Argue a position with evidence', 'Present at work or in a seminar', 'Understand detailed articles and talks', 'Write opinion essays and formal reports'],
    canDoAr: ['تناقش موقف بأدلة', 'تقدّم عرض في الشغل أو في السيمينار', 'تفهم مقالات ومحاضرات مفصلة', 'تكتب مقالات رأي وتقارير رسمية'],
    grammar: ['Passive voice', 'Reported speech', 'Conditionals 3 & mixed', 'Relative clauses', 'Cleft sentences', 'Inversion in arguments'],
    vocabulary: 'Around 4,000 words including academic and professional registers.',
    vocabularyAr: 'حوالي ٤٠٠٠ كلمة تشمل الأكاديمي والمهني.',
    hours: 'About 150 hours',
    hoursAr: 'حوالي ١٥٠ ساعة',
    next: 'c1',
    courseSlug: 'b2-upper-intermediate',
  },
  {
    id: 'c1',
    title: 'C1 · Advanced',
    titleAr: 'C1 · متقدم',
    subtitle: 'Precision and register',
    subtitleAr: 'دقة ومستوى لغوي',
    canDo: ['Speak fluently with few obvious errors', 'Adjust tone for different audiences', 'Read complex, abstract texts', 'Write cohesive, well-structured arguments'],
    canDoAr: ['تتكلم بطلاقة بأخطاء قليلة واضحة', 'تغيّر النبرة حسب الجمهور', 'تقرأ نصوص معقدة ومجردة', 'تكتب حجج مترابطة ومنظمة'],
    grammar: ['Inversion', 'Hedging & modality', 'Advanced conditionals', 'Nominalisation', 'Discourse markers'],
    vocabulary: 'Around 6,000–8,000 words, idiomatic and academic.',
    vocabularyAr: 'حوالي ٦٠٠٠–٨٠٠٠ كلمة، اصطلاحية وأكاديمية.',
    hours: 'About 180 hours',
    hoursAr: 'حوالي ١٨٠ ساعة',
    next: 'c2',
    courseSlug: 'c1-advanced',
  },
  {
    id: 'c2',
    title: 'C2 · Proficiency',
    titleAr: 'C2 · إتقان',
    subtitle: 'Near-native command',
    subtitleAr: 'تحكم قريب من الأصليين',
    canDo: ['Understand virtually everything with ease', 'Express subtle shades of meaning', 'Adapt style across literary and professional contexts', 'Handle unfamiliar topics with confidence'],
    canDoAr: ['تفهم تقريبًا كل حاجة بسهولة', 'تعبّر عن فروق معنى دقيقة', 'تتكيّف في السياقات الأدبية والمهنية', 'تتعامل مع مواضيع جديدة بثقة'],
    grammar: ['Nuanced tense use', 'Advanced ellipsis and substitution', 'Rhetorical structures', 'Register and style control', 'Literary devices'],
    vocabulary: 'Above 12,000 words including idiom, collocation and register.',
    vocabularyAr: 'أكثر من ١٢٠٠٠ كلمة تشمل الاصطلاحات والتراكيب والمستويات.',
    hours: 'About 220 hours',
    hoursAr: 'حوالي ٢٢٠ ساعة',
    next: null,
    courseSlug: 'c2-proficiency',
  },
];
