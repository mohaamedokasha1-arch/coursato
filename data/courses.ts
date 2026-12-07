import type { Course, Module, Lesson, CEFR } from '@/lib/types';
import { grammarBySlug } from '@/data/grammar';
import { readingMaterials } from '@/data/reading';
import { listeningTracks } from '@/data/listening';
import { writingBySlug } from '@/data/writing';
import { conversationBySlug } from '@/data/conversations';
import { kidsUnits } from '@/data/kids-units';
import { allWords } from '@/data/vocabulary';
import type { VocabWord } from '@/lib/types';

/**
 * COURSENO course catalogue.
 * Adult paths are built from real Grammar/Vocabulary/Reading/Listening/
 * Writing/Speaking/Conversation references, so a lesson always opens real
 * content and a real exercise set.
 */

const gr = (slug: string, minutes = 18, xp = 20): Lesson => {
  const t = grammarBySlug[slug];
  return {
    id: `l-gr-${slug}`,
    slug: `grammar-${slug}`,
    title: t ? t.title : slug,
    titleAr: t ? t.titleAr : slug,
    kind: 'grammar',
    ref: `grammar:${slug}`,
    minutes,
    xp,
  };
};

const read = (slug: string): Lesson => {
  const r = readingMaterials.find((x) => x.slug === slug);
  return {
    id: `l-read-${slug}`,
    slug: `reading-${slug}`,
    title: r ? r.title : slug,
    titleAr: r ? r.titleAr : slug,
    kind: 'reading',
    ref: `reading:${slug}`,
    minutes: r ? r.minutes + 4 : 15,
    xp: 25,
  };
};

const listen = (slug: string): Lesson => {
  const t = listeningTracks.find((x) => x.slug === slug);
  return {
    id: `l-listen-${slug}`,
    slug: `listening-${slug}`,
    title: t ? t.title : slug,
    titleAr: t ? t.titleAr : slug,
    kind: 'listening',
    ref: `listening:${slug}`,
    minutes: 12,
    xp: 20,
  };
};

const write = (slug: string): Lesson => {
  const w = writingBySlug[slug];
  return {
    id: `l-write-${slug}`,
    slug: `writing-${slug}`,
    title: w ? w.title : slug,
    titleAr: w ? w.titleAr : slug,
    kind: 'writing',
    ref: `writing:${slug}`,
    minutes: 25,
    xp: 30,
  };
};

const conv = (slug: string): Lesson => {
  const c = conversationBySlug[slug];
  return {
    id: `l-conv-${slug}`,
    slug: `conversation-${slug}`,
    title: c ? c.title : slug,
    titleAr: c ? c.titleAr : slug,
    kind: 'conversation',
    ref: `conversation:${slug}`,
    minutes: 15,
    xp: 22,
  };
};

/** Vocabulary lesson with a word list drawn from the vocabulary academy. */
const vocabLesson = (id: string, title: string, titleAr: string, wordIds: string[], cat: string): Lesson => {
  const words = wordIds.map((w) => allWords.find((x) => x.id === w)).filter(Boolean) as VocabWord[];
  return {
    id: `l-vocab-${id}`,
    slug: `vocabulary-${id}`,
    title,
    titleAr,
    kind: 'vocabulary',
    minutes: 15,
    xp: 20,
    content: {
      objectives: [`Learn ${words.length || 3} high-frequency words`, 'Use each word in a personal sentence', 'Review with spaced repetition'],
      objectivesAr: [`اتعلم ${words.length || 3} كلمات شائعة`, 'استخدم كل كلمة في جملة من عندك', 'راجع بالتكرار المتباعد'],
      blocks: [
        {
          type: 'text',
          en: `This lesson collects words from the ${cat} category. Read each entry aloud, then complete the exercise.`,
          ar: `الدرس ده بيجمع كلمات من فئة ${cat}. اقرأ كل كلمة بصوت عالي وبعدين حل التمارين.`,
        },
        {
          type: 'tip',
          en: 'Say the word, then write one sentence about your own life. Personal examples stick faster.',
          ar: 'قول الكلمة واكتب جملة عن حياتك. الأمثلة الشخصية بتثبت أسرع.',
        },
      ],
      prompt: { en: 'Write one sentence for two of the words above.', ar: 'اكتب جملة لكل كلمتين من الكلمات فوق.' },
      wordlist: words,
    },
  };
};

const courseMeta = (
  id: string,
  slug: string,
  title: string,
  titleAr: string,
  level: CEFR,
  emoji: string,
  tagline: string,
  taglineAr: string,
  description: string,
  descriptionAr: string,
  objectives: string[],
  objectivesAr: string[],
  modules: Module[],
  extra: Partial<Course> = {},
): Course => ({
  id,
  slug,
  title,
  titleAr,
  level,
  audience: 'adults',
  emoji,
  tagline,
  taglineAr,
  description,
  descriptionAr,
  objectives,
  objectivesAr,
  modules,
  published: true,
  hours: Math.round((modules.flatMap((m) => m.lessons).reduce((a, l) => a + l.minutes, 0) / 60) * 10) / 10,
  certifies: true,
  updatedAt: '2025-11-18T00:00:00.000Z',
  ...extra,
});

const preA1Modules: Module[] = [
  {
    id: 'prea1-m1',
    title: 'Module 1 · First Words',
    titleAr: 'الوحدة ١ · أول الكلمات',
    description: 'The absolute basics: be, pronouns and simple sentences.',
    lessons: [
      gr('sentence-structure', 20),
      gr('parts-of-speech', 18),
      gr('pronouns', 20),
      gr('nouns', 18),
    ],
  },
  {
    id: 'prea1-m2',
    title: 'Module 2 · Everyday English',
    titleAr: 'الوحدة ٢ · إنجليزي يومي',
    description: 'Greetings, introductions and numbers.',
    lessons: [
      vocabLesson('prea1-daily', 'Survival vocabulary', 'مفردات النجاة', ['word-routine', 'word-neighbour', 'word-schedule'], 'Daily Life'),
      conv('introducing-yourself'),
      listen('morning-routine'),
      read('the-lost-cat'),
    ],
  },
  {
    id: 'prea1-m3',
    title: 'Module 3 · Review & Assessment',
    titleAr: 'الوحدة ٣ · مراجعة وتقييم',
    description: 'Check what you know before moving to A1.',
    lessons: [
      { id: 'prea1-review', slug: 'review-pre-a1', title: 'Review: Starter checkpoint', titleAr: 'مراجعة: نقطة تفتيش البداية', kind: 'review', minutes: 15, xp: 25, content: { objectives: ['Review be, pronouns and questions'], objectivesAr: ['راجع be والضمائر والأسئلة'], blocks: [] } },
      write('basic-sentences'),
    ],
  },
];

const a1Modules: Module[] = [
  {
    id: 'a1-m1',
    title: 'Module 1 · Present Yourself',
    titleAr: 'الوحدة ١ · عرّف نفسك',
    lessons: [gr('articles'), gr('adjectives'), gr('present-simple'), vocabLesson('a1-personal', 'Personal information', 'معلومات شخصية', ['word-appointment', 'word-interview', 'word-relative'], 'Daily Life')],
  },
  {
    id: 'a1-m2',
    title: 'Module 2 · Everyday Situations',
    titleAr: 'الوحدة ٢ · مواقف يومية',
    lessons: [conv('at-a-restaurant'), conv('shopping'), listen('at-the-cafe'), read('a-morning-routine')],
  },
  {
    id: 'a1-m3',
    title: 'Module 3 · Past & Future Basics',
    titleAr: 'الوحدة ٣ · الماضي والمستقبل',
    lessons: [gr('past-simple'), gr('future-simple'), write('personal-introduction')],
  },
];

const a2Modules: Module[] = [
  {
    id: 'a2-m1',
    title: 'Module 1 · Telling Times & Stories',
    titleAr: 'الوحدة ١ · الأزمنة والحكايات',
    lessons: [gr('present-continuous'), gr('past-continuous'), gr('comparatives'), gr('superlatives')],
  },
  {
    id: 'a2-m2',
    title: 'Module 2 · Conversations That Work',
    titleAr: 'الوحدة ٢ · محادثات بتنجح',
    lessons: [conv('at-a-hotel'), conv('at-the-airport'), listen('airport-announcement'), listen('dictation-starter')],
  },
  {
    id: 'a2-m3',
    title: 'Module 3 · Reading & Writing',
    titleAr: 'الوحدة ٣ · قراءة وكتابة',
    lessons: [read('a-first-job-interview'), read('the-secret-garden-club'), write('informal-email')],
  },
  {
    id: 'a2-m4',
    title: 'Module 4 · Language in Use',
    titleAr: 'الوحدة ٤ · اللغة في الاستخدام',
    // Note: `comparatives` already appears in Module 1, and lesson ids must be
    // unique within a course (they are the progress primary key).
    lessons: [gr('prepositions'), gr('adverbs'), gr('conjunctions'), gr('articles')],
  },
];

const b1Modules: Module[] = [
  {
    id: 'b1-m1',
    title: 'Module 1 · Perfect Tenses',
    titleAr: 'الوحدة ١ · الأزمنة التامة',
    lessons: [gr('present-perfect'), gr('present-perfect-continuous'), gr('past-perfect'), gr('future-continuous')],
  },
  {
    id: 'b1-m2',
    title: 'Module 2 · Modal Control',
    titleAr: 'الوحدة ٢ · التحكم في الأفعال الناقصة',
    lessons: [gr('modal-verbs'), gr('conditionals'), gr('gerunds-infinitives'), gr('relative-clauses')],
  },
  {
    id: 'b1-m3',
    title: 'Module 3 · Work & Study English',
    titleAr: 'الوحدة ٣ · إنجليزي الشغل والدراسة',
    lessons: [read('a-professional-email'), listen('customer-service-call'), conv('job-interview'), write('formal-email')],
  },
  {
    id: 'b1-m4',
    title: 'Module 4 · Fluency Lab',
    titleAr: 'الوحدة ٤ · مختبر الطلاقة',
    lessons: [conv('at-university'), conv('workplace'), write('cv-workshop'), listen('job-interview-listening')],
  },
];

const b2Modules: Module[] = [
  {
    id: 'b2-m1',
    title: 'Module 1 · Complex Grammar',
    titleAr: 'الوحدة ١ · جرامر متقدم',
    lessons: [gr('reported-speech'), gr('active-passive'), gr('future-perfect'), gr('questions')],
  },
  {
    id: 'b2-m2',
    title: 'Module 2 · Professional Communication',
    titleAr: 'الوحدة ٢ · تواصل احترافي',
    lessons: [conv('business-meeting'), conv('customer-service'), write('short-report'), write('status-update')],
  },
  {
    id: 'b2-m3',
    title: 'Module 3 · Reading & Argument',
    titleAr: 'الوحدة ٣ · القراءة والحجج',
    lessons: [read('why-cities-make-us-faster'), read('the-rise-of-plain-language'), write('opinion-essay')],
  },
  {
    id: 'b2-m4',
    title: 'Module 4 · Advanced Listening',
    titleAr: 'الوحدة ٤ · استماع متقدم',
    lessons: [listen('job-interview-listening'), conv('traveling')],
  },
];

const c1Modules: Module[] = [
  {
    id: 'c1-m1',
    title: 'Module 1 · Precision & Register',
    titleAr: 'الوحدة ١ · الدقة والمستوى',
    lessons: [gr('advanced-sentences'), gr('punctuation'), gr('negation'), gr('superlatives')],
  },
  {
    id: 'c1-m2',
    title: 'Module 2 · Academic & Analytical English',
    titleAr: 'الوحدة ٢ · إنجليزي أكاديمي وتحليلي',
    lessons: [write('academic-paragraph'), read('the-power-of-small-teams'), read('the-rise-of-plain-language')],
  },
  {
    id: 'c1-m3',
    title: 'Module 3 · Professional Mastery',
    titleAr: 'الوحدة ٣ · إتقان مهني',
    lessons: [write('cover-letter'), conv('business-meeting'), listen('job-interview-listening')],
  },
];

const c2Modules: Module[] = [
  {
    id: 'c2-m1',
    title: 'Module 1 · Master Writer',
    titleAr: 'الوحدة ١ · الكاتب المحترف',
    lessons: [write('opinion-essay'), write('academic-paragraph'), write('short-report')],
  },
  {
    id: 'c2-m2',
    title: 'Module 2 · Master Reader',
    titleAr: 'الوحدة ٢ · القارئ المحترف',
    lessons: [read('why-cities-make-us-faster'), read('the-power-of-small-teams'), read('how-solar-panels-work')],
  },
  {
    id: 'c2-m3',
    title: 'Module 3 · Master Speaker',
    titleAr: 'الوحدة ٣ · المتحدث المحترف',
    lessons: [conv('business-meeting'), conv('job-interview'), listen('job-interview-listening')],
  },
];

const specialistCourses: Course[] = [
  courseMeta(
    'course-interview-english',
    'english-for-job-interviews',
    'English for Job Interviews',
    'إنجليزي لمقابلات العمل',
    'b1',
    '💼',
    'Answer confidently, tell better stories, ask sharper questions.',
    'جاوب بثقة، احكي قصص أحسن، واسأل أسئلة أذكى.',
    'A focused four-part program for anyone interviewing in English. You will build a personal answer bank, practise STAR stories, handle salary questions and rehearse a full mock interview with branching feedback.',
    'برنامج مركز من أربع وحدات لأي حد بيقابل بالإنجليزي. هتبني بنك إجابات شخصي وتتدرب على قصص STAR وتتعامل مع أسئلة الراتب وتعيش مقابلة تجريبية كاملة بتغذية راجعة.',
    ['Structure strong answers with STAR', 'Describe experience with numbers', 'Handle difficult questions politely', 'Ask questions that impress interviewers'],
    ['تنظم إجابات قوية بطريقة STAR', 'توصف خبرتك بأرقام', 'تتعامل مع الأسئلة الصعبة بأدب', 'تسأل أسئلة تعجب المحاوِر'],
    [
      {
        id: 'int-m1',
        title: 'Module 1 · Tell Me About Yourself',
        titleAr: 'الوحدة ١ · احكيلي عن نفسك',
        lessons: [read('a-first-job-interview'), conv('job-interview'), write('cover-letter')],
      },
      {
        id: 'int-m2',
        title: 'Module 2 · Strengths & Stories',
        titleAr: 'الوحدة ٢ · القوة والقصص',
        lessons: [
          { id: 'int-star', slug: 'star-stories', title: 'Build STAR stories', titleAr: 'ابني قصص STAR', kind: 'speaking', minutes: 25, xp: 30, content: {
            objectives: ['Turn experience into structured answers', 'Add measurable results'], objectivesAr: ['حوّل خبرتك لإجابات منظمة', 'ضيف نتائج قابلة للقياس'],
            blocks: [
              { type: 'text', en: 'STAR = Situation, Task, Action, Result. Interviewers remember stories, not adjectives. Keep each answer under two minutes.', ar: 'STAR = موقف، مهمة، تصرف، نتيجة. المحاوِرين بيفتكروا القصص مش الصفات. خلي كل إجابة أقل من دقيقتين.' },
              { type: 'example', en: 'S: Our store had no social media presence. T: I was asked to improve engagement. A: I created a posting calendar and replied to every comment. R: Weekly engagement rose by 35% in two months.', ar: 'موقف: محلنا مكنش عنده سوشيال ميديا. مهمة: اتحطيت مسؤول تحسين التفاعل. تصرف: عملت تقويم نشر ورديت على كل تعليق. نتيجة: التفاعل زاد ٣٥٪ في شهرين.' },
            ],
            prompt: { en: 'Write your own STAR answer in 90–140 words.', ar: 'اكتب إجابتك STAR في ٩٠–١٤٠ كلمة.' },
            exampleAnswer: 'In my last role, customer complaints were rising (Situation). I was asked to reduce response time (Task). I created a shared inbox, wrote five reply templates and trained two colleagues (Action). Response time fell from 24 hours to 4 hours and complaints dropped by 30% (Result).',
            checklist: ['Situation named', 'Task clear', 'Two or more actions', 'One measurable result'],
          } },
          listen('job-interview-listening'),
        ],
      },
      {
        id: 'int-m3',
        title: 'Module 3 · Mock Interview',
        titleAr: 'الوحدة ٣ · مقابلة تجريبية',
        lessons: [conv('business-meeting'), write('status-update')],
      },
    ],
    { featured: true, prerequisite: 'course-b1-intermediate' },
  ),
  courseMeta(
    'course-business-english',
    'english-for-business',
    'English for Business',
    'إنجليزي الأعمال',
    'b2',
    '📈',
    'Meetings, negotiation and reporting — without the buzzwords.',
    'اجتماعات وتفاوض وتقارير — من غير كلام فاضي.',
    'Learn the language of professional decisions: structuring meetings, disagreeing productively, writing short reports and negotiating in English with real dialogues and exercises.',
    'اتعلم لغة القرارات المهنية: تنظيم الاجتماعات والاختلاف البنّاء وكتابة التقارير القصيرة والتفاوض بالإنجليزي بحوارات وتمارين حقيقية.',
    ['Run and participate in meetings', 'Write reports busy managers will read', 'Negotiate politely and firmly', 'Email with a professional tone'],
    ['تدير وتشارك في اجتماعات', 'تكتب تقارير المديرين بيقرأها', 'تفاوض بأدب وحسم', 'تراسل بنبرة احترافية'],
    [
      { id: 'biz-m1', title: 'Module 1 · Meeting English', titleAr: 'الوحدة ١ · إنجليزي الاجتماعات', lessons: [conv('business-meeting'), write('status-update'), listen('customer-service-call')] },
      { id: 'biz-m2', title: 'Module 2 · Writing that Works', titleAr: 'الوحدة ٢ · كتابة فعّالة', lessons: [read('a-professional-email'), write('short-report'), gr('active-passive')] },
      { id: 'biz-m3', title: 'Module 3 · Persuasion & Numbers', titleAr: 'الوحدة ٣ · الإقناع والأرقام', lessons: [read('the-power-of-small-teams'), gr('conditionals'), write('opinion-essay')] },
    ],
    { featured: true, prerequisite: 'course-b1-intermediate' },
  ),
  courseMeta(
    'course-travel-english',
    'english-for-travel',
    'English for Travel',
    'إنجليزي السفر',
    'a2',
    '✈️',
    'Airports, hotels, directions and the confidence to ask again.',
    'مطارات وفنادق واتجاهات وثقة إنك تسأل تاني.',
    'A practical travel course built around real situations. Every lesson ends with a phrase you can actually say out loud on your next trip.',
    'كورس سفر عملي مبني على مواقف حقيقية. كل درس بينتهي بعبارة تقدر تقولها بصوت عالي في رحلتك الجاية.',
    ['Check in at hotels and airports', 'Ask for and confirm directions', 'Handle delays and problems', 'Talk about past trips'],
    ['تعمل check-in في الفندق والمطار', 'تسأل وتأكد الاتجاهات', 'تتعامل مع التأخير والمشاكل', 'تحكي عن رحلات فاتت'],
    [
      { id: 'trv-m1', title: 'Module 1 · Transport', titleAr: 'الوحدة ١ · المواصلات', lessons: [conv('at-the-airport'), listen('airport-announcement'), read('three-days-in-luxor')] },
      { id: 'trv-m2', title: 'Module 2 · Staying & Getting Around', titleAr: 'الوحدة ٢ · الإقامة والتنقل', lessons: [conv('at-a-hotel'), conv('traveling'), gr('prepositions')] },
      { id: 'trv-m3', title: 'Module 3 · Talking About Trips', titleAr: 'الوحدة ٣ · الكلام عن الرحلات', lessons: [gr('past-simple'), write('informal-email')] },
    ],
  ),
  courseMeta(
    'course-programmers-english',
    'english-for-programmers',
    'English for Programmers',
    'إنجليزي للمبرمجين',
    'b1',
    '👨‍💻',
    'Code reviews, standups, bugs and documentation in clear English.',
    'مراجعة كود وستاند أب وباجز وتوثيق بإنجليزي واضح.',
    'Built for developers who read English all day but freeze when they must speak. Covers standup updates, bug reports, code review comments, documentation and technical interviews.',
    'مبني للمطورين اللي بيقروا إنجليزي طول اليوم بس بيتلجم لما يتكلموا. بيغطي الستاند أب وبلاغات الباجز وتعليقات مراجعة الكود والتوثيق والمقابلات التقنية.',
    ['Give a clear daily update', 'Write actionable bug reports', 'Comment on code kindly and precisely', 'Explain technical decisions'],
    ['تعمل تحديث يومي واضح', 'تكتب بلاغ باج قابل للتنفيذ', 'تعلق على كود بلطف ودقة', 'تشرح قرارات تقنية'],
    [
      { id: 'prg-m1', title: 'Module 1 · Team Rituals', titleAr: 'الوحدة ١ · طقوس الفريق', lessons: [write('status-update'), conv('workplace'), listen('job-interview-listening')] },
      { id: 'prg-m2', title: 'Module 2 · Code Language', titleAr: 'الوحدة ٢ · لغة الكود', lessons: [gr('active-passive'), write('short-report'), read('the-rise-of-plain-language')] },
      { id: 'prg-m3', title: 'Module 3 · Tech Interview', titleAr: 'الوحدة ٣ · المقابلة التقنية', lessons: [conv('job-interview'), gr('conditionals')] },
    ],
    { prerequisite: 'course-a2-elementary' },
  ),
  courseMeta(
    'course-customer-service-english',
    'english-for-customer-service',
    'English for Customer Service',
    'إنجليزي خدمة العملاء',
    'a2',
    '🎧',
    'Calm, clear English for calls, chats and complaints.',
    'إنجليزي هادي وواضح للمكالمات والشات والشكاوى.',
    'Customer-facing English with branching call simulations. Learn to acknowledge, investigate, apologise and resolve — in that order.',
    'إنجليزي للتعامل مع العملاء بمحاكاة مكالمات متفرعة. اتعلم تعترف بالمشكلة وتستقصي وتعتذر وتحل، بالترتيب ده.',
    ['Open and close calls professionally', 'Acknowledge complaints without arguing', 'Offer clear options', 'Write short follow-up emails'],
    ['تفتح وتقفل المكالمات باحتراف', 'تستقبل الشكاوى من غير جدال', 'تقدم خيارات واضحة', 'تكتب إيميل متابعة قصير'],
    [
      { id: 'cs-m1', title: 'Module 1 · The Call', titleAr: 'الوحدة ١ · المكالمة', lessons: [conv('customer-service'), listen('customer-service-call')] },
      { id: 'cs-m2', title: 'Module 2 · Emails & Escalation', titleAr: 'الوحدة ٢ · الإيميلات والتصعيد', lessons: [write('formal-email'), gr('modal-verbs')] },
      { id: 'cs-m3', title: 'Module 3 · Keeping It Human', titleAr: 'الوحدة ٣ · خليها إنسانية', lessons: [conv('daily-conversation'), write('status-update')] },
    ],
  ),
  courseMeta(
    'course-university-english',
    'english-for-university',
    'English for University Students',
    'إنجليزي لطلاب الجامعة',
    'b1',
    '🏛️',
    'Lectures, essays, seminars and academic confidence.',
    'محاضرات ومقالات وحلقات نقاش وثقة أكاديمية.',
    'A bridge course for students moving from school English to academic English. Includes note-taking, seminar questions, paragraph structure and referencing basics.',
    'كورس انتقالي للطلاب من إنجليزي المدرسة للإنجليزي الأكاديمي. بيشمل تدوين الملاحظات وأسئلة السيمينار وبناء الفقرة وأساسيات التوثيق.',
    ['Follow a lecture and take notes', 'Ask useful questions in class', 'Write structured paragraphs', 'Summarise readings'],
    ['تتابع المحاضرة وتدوّن ملاحظات', 'تسأل أسئلة مفيدة في الفصل', 'تكتب فقرات منظمة', 'تلخص القراءات'],
    [
      { id: 'uni-m1', title: 'Module 1 · In Class', titleAr: 'الوحدة ١ · في الفصل', lessons: [conv('at-university'), listen('job-interview-listening')] },
      { id: 'uni-m2', title: 'Module 2 · Academic Writing', titleAr: 'الوحدة ٢ · الكتابة الأكاديمية', lessons: [write('academic-paragraph'), gr('reported-speech')] },
      { id: 'uni-m3', title: 'Module 3 · Reading Seminar', titleAr: 'الوحدة ٣ · قراءة السيمينار', lessons: [read('how-solar-panels-work'), write('short-report')] },
    ],
  ),
  courseMeta(
    'course-presentations-english',
    'english-for-presentations',
    'English for Presentations',
    'إنجليزي العروض التقديمية',
    'b2',
    '🎤',
    'Open, structure, signpost and handle questions with calm authority.',
    'افتح ونظّم ووجّه وأجاوب على الأسئلة بثقة هادية.',
    'Master the phrases that carry a presentation: signposting, emphasis, transitions and Q&A. Includes a full presentation planner and a checklist used by real trainers.',
    'اتقن العبارات اللي بتحمل العرض: التوجيه والتأكيد والانتقالات والأسئلة. بيشمل مخطط عرض كامل وقائمة مراجعة.',
    ['Open a presentation in 30 seconds', 'Signpost sections clearly', 'Handle hostile questions calmly', 'Close with a clear ask'],
    ['تفتح العرض في ٣٠ ثانية', 'توضح أقسام العرض', 'تتعامل مع الأسئلة الصعبة بهدوء', 'تختم بطلب واضح'],
    [
      { id: 'pres-m1', title: 'Module 1 · Structure', titleAr: 'الوحدة ١ · الهيكل', lessons: [write('status-update'), read('the-rise-of-plain-language')] },
      { id: 'pres-m2', title: 'Module 2 · Delivery', titleAr: 'الوحدة ٢ · الأداء', lessons: [conv('business-meeting'), gr('adverbs')] },
      { id: 'pres-m3', title: 'Module 3 · Q&A', titleAr: 'الوحدة ٣ · الأسئلة', lessons: [conv('job-interview'), write('opinion-essay')] },
    ],
  ),
  courseMeta(
    'course-academic-english',
    'academic-english',
    'Academic English',
    'الإنجليزي الأكاديمي',
    'c1',
    '🎓',
    'Read critically, write precisely, cite honestly.',
    'اقرأ بنقد، اكتب بدقة، ووثّق بأمانة.',
    'A C1-level academic strand: hedging, nominalisation, citation language, argument structure and critical reading. Built for graduate study and research writing.',
    'مسار أكاديمي بمستوى C1: لغة حذرة وتسمية ولغة استشهاد وبناء حجة وقراءة نقدية. مبني للدراسات العليا والكتابة البحثية.',
    ['Use academic hedging accurately', 'Build a defensible argument', 'Reference sources in text', 'Critique a reading fairly'],
    ['تستخدم الحذر الأكاديمي بدقة', 'تبني حجة قابلة للدفاع', 'توثّق المصادر داخل النص', 'تنقد قراءة بعدل'],
    [
      { id: 'acad-m1', title: 'Module 1 · Academic Style', titleAr: 'الوحدة ١ · الأسلوب الأكاديمي', lessons: [gr('advanced-sentences'), write('academic-paragraph')] },
      { id: 'acad-m2', title: 'Module 2 · Critical Reading', titleAr: 'الوحدة ٢ · القراءة النقدية', lessons: [read('the-power-of-small-teams'), read('why-cities-make-us-faster')] },
      { id: 'acad-m3', title: 'Module 3 · Research Writing', titleAr: 'الوحدة ٣ · الكتابة البحثية', lessons: [write('short-report'), gr('reported-speech')] },
    ],
  ),
  courseMeta(
    'course-professional-emails',
    'professional-email-writing',
    'Professional Email Writing',
    'كتابة الإيميلات الاحترافية',
    'b1',
    '✉️',
    'Short, clear, polite email — every time.',
    'إيميل قصير وواضح ومؤدب — كل مرة.',
    'Learn a repeatable email system: subject lines, openings, one clear request, deadlines and closings. Includes formal and informal versions and a tone checker exercise.',
    'اتعلم نظام إيميل قابل للتكرار: سطر الموضوع والافتتاحية وطلب واحد واضح والمواعيد والخاتمة. بيشمل نسخ رسمية وغير رسمية وتمرين فحص النبرة.',
    ['Write subject lines that get opened', 'Make one request per email', 'Sound polite without being wordy', 'Follow up without nagging'],
    ['تكتب سطر موضوع بيتفتح', 'تطلب طلب واحد في الإيميل', 'تبان مؤدب من غير إطالة', 'تتابع من غير إلحاح'],
    [
      { id: 'em-m1', title: 'Module 1 · The Structure', titleAr: 'الوحدة ١ · الهيكل', lessons: [read('a-professional-email'), write('formal-email')] },
      { id: 'em-m2', title: 'Module 2 · Tone', titleAr: 'الوحدة ٢ · النبرة', lessons: [gr('modal-verbs'), write('informal-email')] },
      { id: 'em-m3', title: 'Module 3 · Practice', titleAr: 'الوحدة ٣ · تدريب', lessons: [write('cover-letter'), write('status-update')] },
    ],
  ),
];

const kidsCourse: Course = {
  id: 'course-kids',
  slug: 'courseno-kids',
  title: 'COURSENO Kids · Complete Adventure',
  titleAr: 'كورسينو كيدز · المغامرة الكاملة',
  level: 'pre-a1',
  audience: 'kids',
  emoji: '🦉',
  tagline: '25 units, 125 activities, endless stars.',
  taglineAr: '٢٥ وحدة و١٢٥ نشاط ونجوم ملهاش نهاية.',
  description:
    'The complete COURSENO Kids path: alphabet, phonics, numbers, colours, animals and first conversations — taught through games, listening and stories with Coco the owl.',
  descriptionAr:
    'مسار كورسينو كيدز الكامل: الحروف والأصوات والأرقام والألوان والحيوانات وأول محادثات، بتعلم من خلال الألعاب والاستماع والقصص مع كوكو البومة.',
  objectives: ['Recognise and read the alphabet', 'Build 200+ picture words', 'Speak simple sentences', 'Enjoy learning English'],
  objectivesAr: ['يتعرف ويقرأ الحروف', 'يبني أكثر من ٢٠٠ كلمة بالصور', 'يتكلم جمل بسيطة', 'يستمتع بتعلم الإنجليزي'],
  modules: kidsUnits.map((u) => ({
    id: `kidsmod-${u.slug}`,
    title: `Unit ${u.number} · ${u.title}`,
    titleAr: `الوحدة ${u.number} · ${u.titleAr}`,
    lessons: u.lessons,
  })),
  published: true,
  certifies: true,
  hours: Math.round(kidsUnits.reduce((a, u) => a + u.lessons.reduce((b, l) => b + l.minutes, 0), 0) / 60),
  updatedAt: '2025-11-18T00:00:00.000Z',
};

export const courses: Course[] = [
  kidsCourse,
  courseMeta(
    'course-pre-a1-starter',
    'pre-a1-starter',
    'Pre-A1 · English Starter',
    'ما قبل A1 · بداية الإنجليزية',
    'pre-a1',
    '🌱',
    'Your very first English sentences — slowly, clearly, correctly.',
    'أول جمل إنجليزية ليك — ببطء ووضوح وصح.',
    'For absolute beginners. You will learn how English sentences work, introduce yourself, ask simple questions and read your first short story.',
    'للمبتدئين تمامًا. هتتعلم تركيب الجملة بالإنجليزي وتعرف بنفسك وتسأل أسئلة بسيطة وتقرأ أول قصة قصيرة.',
    ['Form basic sentences', 'Introduce yourself', 'Ask and answer simple questions', 'Read a short story'],
    ['تكوّن جمل بسيطة', 'تعرف بنفسك', 'تسأل وتجاوب أسئلة بسيطة', 'تقرأ قصة قصيرة'],
    preA1Modules,
    { featured: true },
  ),
  courseMeta('course-a1-beginner', 'a1-beginner', 'A1 · Beginner English', 'A1 · إنجليزي المبتدئين', 'a1', '🔑',
    'Everyday English for real situations.',
    'إنجليزي يومي لمواقف حقيقية.',
    'A1 takes you from single sentences to short conversations: ordering, shopping, talking about the past and the future.',
    'مستوى A1 بيوصلك من الجمل المفردة لمحادثات قصيرة: الطلب والتسوق والكلام عن الماضي والمستقبل.',
    ['Hold a short conversation', 'Use present and past tenses', 'Order and shop with confidence', 'Write a personal introduction'],
    ['تعمل محادثة قصيرة', 'تستخدم المضارع والماضي', 'تطلب وتتسوق بثقة', 'تكتب تعريف بنفسك'],
    a1Modules, { prerequisite: 'course-pre-a1-starter' }),
  courseMeta('course-a2-elementary', 'a2-elementary', 'A2 · Elementary English', 'A2 · الإنجليزي الأساسي', 'a2', '🗺️',
    'Travel, tell stories and handle daily life.',
    'سافر واحكي وأتعامل مع الحياة اليومية.',
    'A2 builds the confidence to survive and enjoy daily life in English: airports, hotels, comparisons, continuous tenses and informal writing.',
    'A2 بيبني الثقة للتعامل والاستمتاع بالحياة اليومية بالإنجليزي: المطارات والفنادق والمقارنات والأزمنة المستمرة والكتابة غير الرسمية.',
    ['Handle travel situations', 'Describe ongoing actions', 'Compare people and things', 'Write informal messages'],
    ['تتعامل مع مواقف السفر', 'توصف أفعال مستمرة', 'تقارن بين الناس والأشياء', 'تكتب رسائل غير رسمية'],
    a2Modules, { featured: true, prerequisite: 'course-a1-beginner' }),
  courseMeta('course-b1-intermediate', 'b1-intermediate', 'B1 · Intermediate English', 'B1 · الإنجليزي المتوسط', 'b1', '🚀',
    'Work, study and speak with real independence.',
    'اشتغل وادرس واتكلم باستقلال حقيقي.',
    'The independence level. Perfect tenses, modals, conditionals and the professional English you need for work and interviews.',
    'مستوى الاستقلال. الأزمنة التامة والأفعال الناقصة والشرطية والإنجليزي المهني اللي محتاجه للشغل والمقابلات.',
    ['Use perfect tenses accurately', 'Control modals and conditionals', 'Interview and email professionally', 'Understand longer dialogues'],
    ['تستخدم الأزمنة التامة بدقة', 'تتحكم في الأفعال الناقصة والشرطية', 'تعمل مقابلة وتراسل باحتراف', 'تفهم حوارات أطول'],
    b1Modules, { featured: true, prerequisite: 'course-a2-elementary' }),
  courseMeta('course-b2-upper', 'b2-upper-intermediate', 'B2 · Upper Intermediate', 'B2 · فوق المتوسط', 'b2', '💠',
    'Argue, negotiate and read demanding texts.',
    'ناقش وتفاوض واقرأ نصوص صعبة.',
    'At B2 the focus shifts to nuance: reported speech, passive voice, structured arguments, professional meetings and critical reading.',
    'عند B2 التركيز بيتحول للفروق الدقيقة: الكلام المنقول والمبني للمجهول والحجج المنظمة والاجتماعات المهنية والقراءة النقدية.',
    ['Report what people said', 'Write a structured opinion essay', 'Lead and join meetings', 'Read 700-word articles'],
    ['تنقل كلام الناس', 'تكتب مقال رأي منظم', 'تقود وتشارك في الاجتماعات', 'تقرأ مقالات ٧٠٠ كلمة'],
    b2Modules, { prerequisite: 'course-b1-intermediate' }),
  courseMeta('course-c1-advanced', 'c1-advanced', 'C1 · Advanced English', 'C1 · الإنجليزي المتقدم', 'c1', '🏆',
    'Precision, register and analytical writing.',
    'دقة ومستويات لغة وكتابة تحليلية.',
    'C1 for professionals and graduate students: advanced sentence construction, academic hedging, reports and high-stakes presentations.',
    'C1 للمهنيين وطلاب الدراسات العليا: بناء جمل متقدم وحذر أكاديمي وتقارير وعروض عالية المخاطر.',
    ['Write with academic precision', 'Control register and hedging', 'Read complex arguments critically', 'Present with authority'],
    ['تكتب بدقة أكاديمية', 'تتحكم في مستوى اللغة والحذر', 'تقرأ حجج معقدة بنقد', 'تعرض بسلطة معرفية'],
    c1Modules, { prerequisite: 'course-b2-upper' }),
  courseMeta('course-c2-proficiency', 'c2-proficiency', 'C2 · Proficiency', 'C2 · الإتقان', 'c2', '👑',
    'Near-native command for study, work and leadership.',
    'تحكم قريب من الناطقين الأصليين للدراسة والشغل والقيادة.',
    'C2 is a mastery studio rather than a textbook: you write, read, speak and revise at a professional standard with detailed rubrics.',
    'C2 ورشة إتقان مش كتاب: بتكتب وتقرأ وتتكلم وتعدّل بمعيار مهني مع معايير تفصيلية.',
    ['Write publishable analytical prose', 'Critique complex texts', 'Handle any professional conversation', 'Edit your own writing'],
    ['تكتب نثر تحليلي قابل للنشر', 'تنقد نصوص معقدة', 'تتعامل مع أي محادثة مهنية', 'تعدّل كتابتك بنفسك'],
    c2Modules, { prerequisite: 'course-c1-advanced' }),
  ...specialistCourses,
];

export const courseBySlug = Object.fromEntries(courses.map((c) => [c.slug, c]));
export const courseById = Object.fromEntries(courses.map((c) => [c.id, c]));

export function courseLessons(course: Course): { lesson: Lesson; module: Module }[] {
  return course.modules.flatMap((m) => m.lessons.map((lesson) => ({ lesson, module: m })));
}

export function findLesson(courseSlug: string, lessonId: string) {
  const c = courseBySlug[courseSlug];
  if (!c) return null;
  for (const m of c.modules) {
    const l = m.lessons.find((x) => x.id === lessonId || x.slug === lessonId);
    if (l) return { course: c, module: m, lesson: l };
  }
  return null;
}

export const adultCourses = courses.filter((c) => c.audience === 'adults');
