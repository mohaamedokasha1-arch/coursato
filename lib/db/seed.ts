import type { LocalDB, StoredUser } from '@/lib/types';
import { hashPassword } from '@/lib/auth';
import { todayISO } from '@/lib/utils';

/**
 * Seeds an empty local database with demo accounts and sample progress.
 * All demo accounts use the password below and are flagged `demo: true`.
 */
export const DEMO_PASSWORD = 'Courseno123';

function daysAgo(n: number) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString();
}

function isoDaysAgo(n: number) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().slice(0, 10);
}

let cachedHash: string | null = null;
function demoHash() {
  if (!cachedHash) cachedHash = hashPassword(DEMO_PASSWORD);
  return cachedHash;
}

export function makeSeedUsers(): StoredUser[] {
  const h = demoHash();
  const base = {
    passwordHash: h,
    locale: 'en' as const,
    createdAt: daysAgo(120),
    demo: true,
  };
  return [
    {
      ...base,
      id: 'user_student_sara',
      name: 'Sara Hassan',
      email: 'student@courseno.app',
      role: 'student',
      avatarColor: 'royal',
      level: 'a2',
      audience: 'adults',
      goalMinutes: 20,
      bio: 'Engineering student aiming for a scholarship interview in English.',
    },
    {
      ...base,
      id: 'user_student_kid',
      name: 'Youssef',
      email: 'youssef@courseno.app',
      role: 'student',
      avatarColor: 'sun',
      level: 'pre-a1',
      audience: 'kids',
      ageGroup: '7-9',
      parentId: 'user_parent_omar',
      goalMinutes: 15,
    },
    {
      ...base,
      id: 'user_student_kid2',
      name: 'Malak',
      email: 'malak@courseno.app',
      role: 'student',
      avatarColor: 'grape',
      level: 'pre-a1',
      audience: 'kids',
      ageGroup: '4-6',
      parentId: 'user_parent_omar',
      goalMinutes: 10,
    },
    {
      ...base,
      id: 'user_parent_omar',
      name: 'Omar Khaled',
      email: 'parent@courseno.app',
      role: 'parent',
      avatarColor: 'mint',
      level: 'b1',
      audience: 'adults',
      goalMinutes: 15,
      bio: 'Parent of two COURSENO Kids learners.',
    },
    {
      ...base,
      id: 'user_instructor_nour',
      name: 'Nour Adel',
      email: 'instructor@courseno.app',
      role: 'instructor',
      avatarColor: 'sky',
      level: 'c1',
      audience: 'adults',
      bio: 'CELTA-trained teacher. Adult courses and conversation practice.',
    },
    {
      ...base,
      id: 'user_admin',
      name: 'COURSENO Admin',
      email: 'admin@courseno.app',
      role: 'admin',
      avatarColor: 'coral',
      level: 'c1',
      audience: 'adults',
    },
  ];
}

export function seedDatabase(db: LocalDB) {
  const users = makeSeedUsers();
  db.users = users;
  if (!db.settings.pricingNote)
    db.settings.pricingNote = 'Core learning is free while COURSENO is in public beta.';
  db.seededAt = new Date().toISOString();

  const sara = users[0];
  const youssef = users[1];
  const malak = users[2];

  // ── Sara: enrolled and halfway through A2 ─────────────────────────
  const saraCourse = 'course-a2-elementary';
  db.enrollments.push({ userId: sara.id, courseId: saraCourse, at: daysAgo(28) });
  db.enrollments.push({ userId: sara.id, courseId: 'course-interview-english', at: daysAgo(12) });

  // These ids must match the real lesson ids generated in data/courses.ts
  // (A2 Module 1 grammar lessons + Module 2 conversations).
  const doneLessons = ['l-gr-present-continuous', 'l-gr-past-continuous', 'l-gr-comparatives', 'l-conv-at-a-hotel', 'l-conv-at-the-airport'];
  doneLessons.forEach((lessonId, i) => {
    db.lessonProgress.push({
      userId: sara.id,
      courseId: saraCourse,
      lessonId,
      status: 'completed',
      score: 4 + (i % 3),
      total: 6,
      minutes: 18 + i,
      at: daysAgo(20 - i * 3),
    });
    db.activity.push({
      id: `act_sara_${i}`,
      userId: sara.id,
      type: 'lesson',
      label: `Completed lesson ${lessonId}`,
      labelAr: `أكملت درس ${lessonId}`,
      xp: 20,
      minutes: 18 + i,
      at: daysAgo(20 - i * 3),
      href: '/learn',
    });
  });

  // Activity + streak over the last 6 days
  for (let d = 0; d < 6; d++) {
    db.activity.push({
      id: `act_sara_streak_${d}`,
      userId: sara.id,
      type: d % 2 === 0 ? 'grammar' : 'vocabulary',
      label: d % 2 === 0 ? 'Practised Present Perfect' : 'Reviewed 12 words',
      labelAr: d % 2 === 0 ? 'تدربت على المضارع التام' : 'راجعت ١٢ كلمة',
      xp: 15,
      minutes: 12,
      at: daysAgo(d),
      href: '/practice/grammar',
    });
  }

  const saraWords = ['word-improve', 'word-challenge', 'word-scholarship', 'word-interview', 'word-schedule', 'word-responsibility', 'word-opportunity', 'word-confident'];
  saraWords.forEach((wordId, i) => {
    db.vocabProgress.push({
      userId: sara.id,
      wordId,
      status: i < 5 ? 'known' : 'learning',
      reviews: 1 + (i % 4),
      nextDue: isoDaysAgo(-(i % 3)),
      lastSeen: daysAgo(i),
    });
  });

  db.quizAttempts.push({
    id: 'quiz_sara_1',
    userId: sara.id,
    kind: 'placement',
    refId: 'placement',
    score: 18,
    total: 30,
    at: daysAgo(30),
  });
  db.placementResults.push({
    userId: sara.id,
    level: 'a2',
    score: 18,
    total: 30,
    breakdown: {
      grammar: { correct: 7, total: 12 },
      vocabulary: { correct: 5, total: 8 },
      reading: { correct: 4, total: 6 },
      listening: { correct: 2, total: 4 },
    },
    at: daysAgo(30),
    recommendedCourse: saraCourse,
  });

  // ── Youssef: kid half-way through Unit 1 & 2 ──────────────────────
  db.enrollments.push({ userId: youssef.id, courseId: 'course-kids', at: daysAgo(40) });
  ['kids-alphabet-l1', 'kids-alphabet-l2', 'kids-phonics-l1'].forEach((lessonId, i) => {
    db.lessonProgress.push({
      userId: youssef.id,
      courseId: 'course-kids',
      lessonId,
      status: 'completed',
      score: 5,
      total: 5,
      minutes: 9,
      at: daysAgo(10 - i * 2),
    });
    db.activity.push({
      id: `act_youssef_${i}`,
      userId: youssef.id,
      type: 'kids-lesson',
      label: 'Finished a kids lesson',
      labelAr: 'أكمل درس في عالم الأطفال',
      xp: 15,
      minutes: 9,
      at: daysAgo(10 - i * 2),
      href: '/kids',
    });
  });
  for (let d = 0; d < 4; d++) {
    db.activity.push({
      id: `act_youssef_streak_${d}`,
      userId: youssef.id,
      type: 'kids-game',
      label: 'Played Alphabet Order',
      labelAr: 'لعب لعبة ترتيب الحروف',
      xp: 10,
      minutes: 6,
      at: daysAgo(d),
      href: '/kids/games',
    });
  }
  db.quizAttempts.push({
    id: 'quiz_youssef_1',
    userId: youssef.id,
    kind: 'kids-unit',
    refId: 'alphabet',
    score: 5,
    total: 5,
    at: daysAgo(8),
  });

  // ── Malak: just started ───────────────────────────────────────────
  db.enrollments.push({ userId: malak.id, courseId: 'course-kids', at: daysAgo(6) });
  db.activity.push({
    id: 'act_malak_1',
    userId: malak.id,
    type: 'kids-game',
    label: 'Colour Match',
    labelAr: 'لعبة مطابقة الألوان',
    xp: 10,
    minutes: 5,
    at: daysAgo(2),
    href: '/kids/games',
  });

  db.childGoals.push(
    { parentId: 'user_parent_omar', childId: youssef.id, weeklyMinutes: 90 },
    { parentId: 'user_parent_omar', childId: malak.id, weeklyMinutes: 60 },
  );

  db.userAchievements.push(
    { userId: sara.id, achievementId: 'ach-first-steps', at: daysAgo(28) },
    { userId: sara.id, achievementId: 'ach-streak-3', at: daysAgo(3) },
    { userId: sara.id, achievementId: 'ach-word-collector', at: daysAgo(9) },
    { userId: youssef.id, achievementId: 'ach-first-steps', at: daysAgo(10) },
    { userId: youssef.id, achievementId: 'ach-kids-star', at: daysAgo(6) },
    { userId: malak.id, achievementId: 'ach-first-steps', at: daysAgo(2) },
  );

  db.notifications.push(
    {
      id: 'notif_1',
      userId: sara.id,
      title: 'New lesson unlocked',
      titleAr: 'درس جديد متاح',
      body: 'Module 2 of A2 Elementary is now open on your path.',
      bodyAr: 'الوحدة الثانية من A2 متاحة الآن في مسارك.',
      kind: 'course',
      read: false,
      at: daysAgo(1),
      href: '/learn',
    },
    {
      id: 'notif_2',
      userId: sara.id,
      title: 'Keep your streak alive',
      titleAr: 'حافظ على سلسلة أيامك',
      body: 'You have practised 6 days in a row. One short lesson keeps it going.',
      bodyAr: 'اتدربت ٦ أيام متتالية. درس قصير واحد يكمل السلسلة.',
      kind: 'reminder',
      read: false,
      at: daysAgo(0),
      href: '/dashboard',
    },
    {
      id: 'notif_3',
      userId: 'user_parent_omar',
      title: 'Youssef finished Unit 2',
      titleAr: 'يوسف خلص الوحدة الثانية',
      body: 'Youssef completed the Phonics unit with 5/5 on the quiz.',
      bodyAr: 'يوسف أتم وحدة الأصوات بدرجة ٥/٥ في الكويز.',
      kind: 'achievement',
      read: false,
      at: daysAgo(2),
      href: '/parent',
    },
  );

  db.missions.push(
    { userId: sara.id, date: todayISO(), key: 'one-lesson', progress: 1, target: 1, xp: 20, claimed: false },
    { userId: sara.id, date: todayISO(), key: 'ten-words', progress: 4, target: 10, xp: 15, claimed: false },
    { userId: sara.id, date: todayISO(), key: 'one-quiz', progress: 0, target: 1, xp: 25, claimed: false },
    { userId: youssef.id, date: todayISO(), key: 'kids-game', progress: 1, target: 2, xp: 15, claimed: false },
    { userId: youssef.id, date: todayISO(), key: 'kids-word', progress: 3, target: 5, xp: 10, claimed: false },
  );
}
