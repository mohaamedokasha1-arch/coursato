import type { AchievementDef, DailyMission } from '@/lib/types';

export const achievements: AchievementDef[] = [
  { id: 'ach-first-steps', title: 'First Steps', titleAr: 'أول خطوة', description: 'Complete your first lesson.', descriptionAr: 'أكمل درسك الأول.', icon: '🌱', xp: 20, audience: 'all', criteria: { kind: 'lessons', value: 1 } },
  { id: 'ach-focus-five', title: 'Getting Serious', titleAr: 'بقيت جدّي', description: 'Complete 5 lessons.', descriptionAr: 'أكمل ٥ دروس.', icon: '📚', xp: 50, audience: 'all', criteria: { kind: 'lessons', value: 5 } },
  { id: 'ach-twenty-lessons', title: 'Committed Learner', titleAr: 'متعلم ملتزم', description: 'Complete 20 lessons.', descriptionAr: 'أكمل ٢٠ درس.', icon: '🎯', xp: 120, audience: 'all', criteria: { kind: 'lessons', value: 20 } },
  { id: 'ach-streak-3', title: 'Three-Day Streak', titleAr: 'سلسلة ٣ أيام', description: 'Practise three days in a row.', descriptionAr: 'اتدرب ٣ أيام على التوالي.', icon: '🔥', xp: 30, audience: 'all', criteria: { kind: 'streak', value: 3 } },
  { id: 'ach-streak-7', title: 'Week Warrior', titleAr: 'محارب الأسبوع', description: 'Practise seven days in a row.', descriptionAr: 'اتدرب ٧ أيام على التوالي.', icon: '⚡', xp: 80, audience: 'all', criteria: { kind: 'streak', value: 7 } },
  { id: 'ach-streak-30', title: 'Habit Master', titleAr: 'سيد العادة', description: 'Practise thirty days in a row.', descriptionAr: 'اتدرب ٣٠ يوم على التوالي.', icon: '🏅', xp: 300, audience: 'adults', criteria: { kind: 'streak', value: 30 } },
  { id: 'ach-word-collector', title: 'Word Collector', titleAr: 'جامع الكلمات', description: 'Learn 10 vocabulary words.', descriptionAr: 'اتعلم ١٠ كلمات.', icon: '🔤', xp: 40, audience: 'adults', criteria: { kind: 'words', value: 10 } },
  { id: 'ach-vocab-50', title: 'Vocabulary Builder', titleAr: 'باني المفردات', description: 'Learn 50 vocabulary words.', descriptionAr: 'اتعلم ٥٠ كلمة.', icon: '🧱', xp: 150, audience: 'adults', criteria: { kind: 'words', value: 50 } },
  { id: 'ach-quiz-ace', title: 'Quiz Ace', titleAr: 'بطل الكويزات', description: 'Score 100% on five quizzes.', descriptionAr: 'حقق ١٠٠٪ في خمس كويزات.', icon: '🎖️', xp: 100, audience: 'adults', criteria: { kind: 'quizzes', value: 5 } },
  { id: 'ach-kids-star', title: 'Star Collector', titleAr: 'جامع النجوم', description: 'Finish a kids unit.', descriptionAr: 'خلص وحدة أطفال.', icon: '⭐', xp: 50, audience: 'kids', criteria: { kind: 'units', value: 1 } },
  { id: 'ach-kids-grammar', title: 'Coco’s Star Helper', titleAr: 'نجم مساعد كوكو', description: 'Finish five kids units.', descriptionAr: 'خلّص ٥ وحدات أطفال.', icon: '🦉', xp: 120, audience: 'kids', criteria: { kind: 'units', value: 5 } },
  { id: 'ach-course-finisher', title: 'Course Finisher', titleAr: 'مكمّل الدورات', description: 'Complete a full course.', descriptionAr: 'أكمل دورة كاملة.', icon: '🏆', xp: 250, audience: 'all', criteria: { kind: 'course', value: 1 } },
];

export const achievementById = Object.fromEntries(achievements.map((a) => [a.id, a]));

/** Evaluate which achievement definitions a learner has newly earned. */
export function newlyEarned(opts: {
  lessonCount: number;
  streak: number;
  wordCount: number;
  quizzesPerfect: number;
  unitsDone: number;
  coursesDone: number;
  earned: string[];
}): AchievementDef[] {
  const has = new Set(opts.earned);
  const check: Record<AchievementDef['criteria']['kind'], number> = {
    lessons: opts.lessonCount,
    streak: opts.streak,
    xp: 0,
    words: opts.wordCount,
    units: opts.unitsDone,
    quizzes: opts.quizzesPerfect,
    course: opts.coursesDone,
  };
  return achievements.filter((a) => !has.has(a.id) && check[a.criteria.kind] >= a.criteria.value);
}

export type MissionTemplate = {
  key: string;
  title: string;
  titleAr: string;
  target: number;
  xp: number;
  audience: 'kids' | 'adults';
  kind: 'lesson' | 'words' | 'quiz' | 'minutes' | 'game';
};

export const missionTemplates: MissionTemplate[] = [
  { key: 'one-lesson', title: 'Complete 1 lesson', titleAr: 'أكمل درس واحد', target: 1, xp: 20, audience: 'adults', kind: 'lesson' },
  { key: 'ten-words', title: 'Review 10 words', titleAr: 'راجع ١٠ كلمات', target: 10, xp: 15, audience: 'adults', kind: 'words' },
  { key: 'one-quiz', title: 'Finish 1 quiz', titleAr: 'خلّص كويز واحد', target: 1, xp: 25, audience: 'adults', kind: 'quiz' },
  { key: 'fifteen-minutes', title: 'Study for 15 minutes', titleAr: 'ذاكر ١٥ دقيقة', target: 15, xp: 20, audience: 'adults', kind: 'minutes' },
  { key: 'kids-game', title: 'Play 2 games', titleAr: 'العب لعبتين', target: 2, xp: 15, audience: 'kids', kind: 'game' },
  { key: 'kids-word', title: 'Learn 5 new words', titleAr: 'اتعلم ٥ كلمات جديدة', target: 5, xp: 10, audience: 'kids', kind: 'words' },
  { key: 'kids-lesson', title: 'Finish 1 kids lesson', titleAr: 'خلّص درس واحد', target: 1, xp: 15, audience: 'kids', kind: 'lesson' },
];

export function buildDailyMissions(userId: string, audience: 'kids' | 'adults', date: string): DailyMission[] {
  const pool = missionTemplates.filter((m) => m.audience === audience);
  return pool.slice(0, 3).map((m) => ({
    userId,
    date,
    key: m.key,
    progress: 0,
    target: m.target,
    xp: m.xp,
    claimed: false,
  }));
}
