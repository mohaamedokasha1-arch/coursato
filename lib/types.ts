// ─── Shared domain types ────────────────────────────────────────────
export type Locale = 'en' | 'ar';
export type Role = 'student' | 'parent' | 'instructor' | 'admin';
export type Audience = 'kids' | 'adults';
export type CEFR = 'pre-a1' | 'a1' | 'a2' | 'b1' | 'b2' | 'c1' | 'c2';

export type ExerciseType =
  | 'multiple-choice'
  | 'fill-blank'
  | 'sentence-order'
  | 'word-match'
  | 'correct-mistake'
  | 'translation'
  | 'spelling'
  | 'true-false';

export type Question = {
  id: string;
  type: ExerciseType;
  prompt: string;
  promptAr?: string;
  /** Options for choice-based tasks (already shuffled deterministically) */
  options?: string[];
  /** Accepted answers (first is the canonical correct answer) */
  answers: string[];
  /** Tokens for sentence-order (correct order) */
  tokens?: string[];
  explanation: string;
  explanationAr?: string;
  hint?: string;
  points?: number;
};

export type ExerciseSet = {
  id: string;
  title: string;
  titleAr?: string;
  instructions?: string;
  instructionsAr?: string;
  questions: Question[];
};

export type VocabWord = {
  id: string;
  en: string;
  ar: string;
  ipa?: string;
  syllables?: string;
  stress?: string;
  pos: string;
  emoji?: string;
  example: string;
  exampleAr: string;
  synonyms?: string[];
  antonyms?: string[];
  level: CEFR;
  category: string;
};

export type GrammarTopic = {
  id: string;
  slug: string;
  title: string;
  titleAr: string;
  level: CEFR;
  summary: string;
  summaryAr: string;
  explanation: string;
  explanationAr: string;
  rules: { en: string; ar: string }[];
  examples: { en: string; ar: string }[];
  mistakes: { wrong: string; right: string; note: string; noteAr: string }[];
  exercises: ExerciseSet;
  related?: string[];
};

export type ReadingMaterial = {
  id: string;
  slug: string;
  title: string;
  titleAr: string;
  level: CEFR;
  kind: 'story' | 'article' | 'conversation' | 'kids-story' | 'business' | 'travel' | 'science' | 'technology';
  audience: Audience;
  minutes: number;
  summary: string;
  summaryAr: string;
  text: string;
  textAr: string;
  vocab: { en: string; ar: string; ipa?: string }[];
  questions: Question[];
};

export type ConversationTurn = {
  id: string;
  speaker: string;
  speakerAr?: string;
  line: string;
  lineAr: string;
  /** choices offered to the learner; each leads to a branch */
  choices?: {
    text: string;
    textAr: string;
    next: string;
    quality: 'great' | 'ok' | 'poor';
    feedback: string;
    feedbackAr: string;
  }[];
  /** if no choices: learner listens and continues (listen & repeat turn) */
  listenOnly?: boolean;
  end?: boolean;
};

export type ConversationScenario = {
  id: string;
  slug: string;
  title: string;
  titleAr: string;
  level: CEFR;
  setting: string;
  settingAr: string;
  goal: string;
  goalAr: string;
  roles: { role: string; roleAr: string }[];
  turns: ConversationTurn[];
  vocab: { en: string; ar: string }[];
  tips: { en: string; ar: string }[];
};

export type LessonKind =
  | 'grammar'
  | 'vocabulary'
  | 'reading'
  | 'listening'
  | 'writing'
  | 'speaking'
  | 'pronunciation'
  | 'conversation'
  | 'review'
  | 'assessment'
  | 'custom';

export type Lesson = {
  id: string;
  slug: string;
  title: string;
  titleAr: string;
  kind: LessonKind;
  /** reference into content collections, e.g. "grammar:present-simple" */
  ref?: string;
  minutes: number;
  xp: number;
  /** for writing/speaking/custom lessons */
  content?: LessonContent;
  exercises?: Question[];
};

export type LessonContent = {
  objectives: string[];
  objectivesAr: string[];
  blocks: { type: 'text' | 'example' | 'tip' | 'table' | 'dialogue'; en: string; ar: string }[];
  prompt?: { en: string; ar: string };
  exampleAnswer?: string;
  checklist?: string[];
  wordlist?: VocabWord[];
  audioText?: string;
};

export type Module = {
  id: string;
  title: string;
  titleAr: string;
  description?: string;
  lessons: Lesson[];
};

export type Course = {
  id: string;
  slug: string;
  title: string;
  titleAr: string;
  level: CEFR;
  audience: Audience;
  emoji: string;
  tagline: string;
  taglineAr: string;
  description: string;
  descriptionAr: string;
  objectives: string[];
  objectivesAr: string[];
  modules: Module[];
  published: boolean;
  instructorId?: string;
  featured?: boolean;
  hours: number;
  certifies: boolean;
  prerequisite?: string;
  updatedAt: string;
};

export type KidsUnit = {
  id: string;
  slug: string;
  number: number;
  title: string;
  titleAr: string;
  emoji: string;
  ageGroup: '4-6' | '7-9' | '10-12' | 'all';
  color: string;
  intro: string;
  introAr: string;
  objectives: string[];
  objectivesAr: string[];
  words: VocabWord[];
  sentences: { en: string; ar: string }[];
  grammarTip?: { en: string; ar: string };
  lessons: Lesson[];
  quiz: Question[];
};

export type ListeningTrack = {
  id: string;
  slug: string;
  title: string;
  titleAr: string;
  level: CEFR;
  kind: 'dialogue' | 'monologue' | 'vocabulary' | 'dictation';
  lines: { speaker: string; text: string; textAr: string }[];
  questions: Question[];
  minutes: number;
  transcriptNote?: string;
};

export type WritingTask = {
  id: string;
  slug: string;
  title: string;
  titleAr: string;
  level: CEFR;
  type: 'sentence' | 'paragraph' | 'email-formal' | 'email-informal' | 'essay' | 'report' | 'cv' | 'cover-letter' | 'academic' | 'professional';
  prompt: string;
  promptAr: string;
  example: string;
  exampleAr?: string;
  vocabulary: string[];
  checklist: string[];
  minWords: number;
  maxWords: number;
  requiredKeywords?: string[];
  grammarFocus?: string;
  grammarRef?: string;
};

export type PlacementQuestion = {
  id: string;
  skill: 'grammar' | 'vocabulary' | 'reading' | 'listening';
  level: CEFR;
  prompt: string;
  promptAr?: string;
  passage?: string;
  options: string[];
  answerIndex: number;
  explanation: string;
  audioText?: string;
};

export type AchievementDef = {
  id: string;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  icon: string;
  xp: number;
  audience: Audience | 'all';
  criteria: { kind: 'lessons' | 'streak' | 'xp' | 'words' | 'units' | 'quizzes' | 'course'; value: number };
};

export type GameDef = {
  id: string;
  slug: string;
  title: string;
  titleAr: string;
  emoji: string;
  description: string;
  descriptionAr: string;
  engine: 'alphabet-order' | 'picture-match' | 'word-match' | 'memory' | 'missing-letters' | 'listen-choose' | 'word-puzzle' | 'drag-drop' | 'sentence-build' | 'vocab-challenge' | 'color-match' | 'number-count' | 'animal-match' | 'story-comprehension' | 'spelling' | 'say-it';
  unitTags: string[];
  ageGroup: string;
};

// ─── Persistence (local demo DB) ─────────────────────────────────────
export type PublicUser = {
  id: string;
  name: string;
  email: string;
  role: Role;
  locale: Locale;
  avatarColor: string;
  createdAt: string;
  level: CEFR | 'unknown';
  audience: Audience;
  parentId?: string;
  ageGroup?: string;
  goalMinutes?: number;
  bio?: string;
  demo?: boolean;
};

export type StoredUser = PublicUser & { passwordHash: string };

export type Enrollment = { userId: string; courseId: string; at: string };
export type LessonProgressRecord = {
  userId: string;
  courseId: string;
  lessonId: string;
  status: 'started' | 'completed';
  score?: number;
  total?: number;
  minutes: number;
  at: string;
};
export type VocabProgressRecord = {
  userId: string;
  wordId: string;
  status: 'learning' | 'known';
  reviews: number;
  nextDue: string;
  lastSeen: string;
};
export type QuizAttempt = {
  id: string;
  userId: string;
  kind: 'grammar' | 'lesson' | 'kids-unit' | 'placement' | 'reading' | 'listening' | 'vocab' | 'game' | 'conversation' | 'challenge';
  refId: string;
  score: number;
  total: number;
  at: string;
  answers?: { qid: string; correct: boolean; given: string }[];
};
export type ActivityRecord = {
  id: string;
  userId: string;
  type: string;
  label: string;
  labelAr: string;
  xp: number;
  minutes: number;
  at: string;
  href?: string;
};
export type UserAchievement = { userId: string; achievementId: string; at: string };
export type Certificate = {
  id: string;
  verifyId: string;
  userId: string;
  courseId: string;
  courseTitle: string;
  studentName: string;
  level: CEFR;
  issuedAt: string;
};
export type Notification = {
  id: string;
  userId: string;
  title: string;
  titleAr: string;
  body: string;
  bodyAr: string;
  kind: 'course' | 'achievement' | 'reminder' | 'announcement' | 'certificate';
  read: boolean;
  at: string;
  href?: string;
};
export type PlacementResult = {
  userId: string;
  level: CEFR;
  score: number;
  total: number;
  breakdown: Record<string, { correct: number; total: number }>;
  at: string;
  recommendedCourse: string;
};
/** Contact-form topics. Single source of truth shared by the form, the API enum
 *  and the danger zone, so the two cannot drift apart again. */
export const CONTACT_TOPICS = [
  'general',
  'billing',
  'technical',
  'kids',
  'certificate',
  'schools',
  'deletion',
] as const;

export type ContactTopic = (typeof CONTACT_TOPICS)[number];

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  at: string;
  handled: boolean;
};
export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  titleAr: string;
  excerpt: string;
  excerptAr: string;
  body: string;
  bodyAr: string;
  topic: string;
  author: string;
  readMinutes: number;
  publishedAt: string;
};
export type DailyMission = {
  userId: string;
  date: string;
  key: string;
  progress: number;
  target: number;
  xp: number;
  claimed: boolean;
};
export type ChildGoal = { parentId: string; childId: string; weeklyMinutes: number };

export type LocalDB = {
  version: number;
  seededAt: string;
  users: StoredUser[];
  courses: Course[];
  enrollments: Enrollment[];
  lessonProgress: LessonProgressRecord[];
  vocabProgress: VocabProgressRecord[];
  quizAttempts: QuizAttempt[];
  activity: ActivityRecord[];
  userAchievements: UserAchievement[];
  certificates: Certificate[];
  notifications: Notification[];
  placementResults: PlacementResult[];
  contactMessages: ContactMessage[];
  blogPosts: BlogPost[];
  missions: DailyMission[];
  childGoals: ChildGoal[];
  settings: {
    siteName: string;
    supportEmail: string;
    maintenance: boolean;
    announcement?: string;
    pricingNote?: string;
  };
};
