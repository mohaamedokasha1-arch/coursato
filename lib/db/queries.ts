import 'server-only';
import type {
  ActivityRecord,
  Certificate,
  ChildGoal,
  ContactMessage,
  DailyMission,
  Enrollment,
  LessonProgressRecord,
  LocalDB,
  Notification,
  PlacementResult,
  PublicUser,
  QuizAttempt,
  StoredUser,
  UserAchievement,
  VocabProgressRecord,
} from '@/lib/types';
import { readDB, transact, newId } from '@/lib/db/local';
import { seedDatabase } from '@/lib/db/seed';
import { getSession, toPublicUser } from '@/lib/auth';
import { courses } from '@/data/courses';
import { achievementById, buildDailyMissions, newlyEarned } from '@/data/achievements';
import { todayISO, daysBetween, xpToLevel } from '@/lib/utils';
import { allWords } from '@/data/vocabulary';

const seed = seedDatabase;

export const db = () => readDB(seed);
export const tx = transact;

/* ── Users ──────────────────────────────────────────────────────── */
export async function findUserByEmail(email: string): Promise<StoredUser | null> {
  const data = await db();
  const e = email.trim().toLowerCase();
  return data.users.find((u) => u.email.toLowerCase() === e) ?? null;
}

export async function findUserById(id: string): Promise<StoredUser | null> {
  const data = await db();
  return data.users.find((u) => u.id === id) ?? null;
}

export async function currentUser(): Promise<PublicUser | null> {
  const session = await getSession();
  if (!session) return null;
  const u = await findUserById(session.uid);
  return u ? toPublicUser(u) : null;
}

export async function requireUser(): Promise<PublicUser> {
  const u = await currentUser();
  if (!u) throw new Error('UNAUTHENTICATED');
  return u;
}

export async function listUsers(): Promise<PublicUser[]> {
  const data = await db();
  return data.users.map(toPublicUser);
}

/* ── Content lookups that include user-created courses ──────────── */
export async function getAllCourses() {
  const data = await db();
  const custom = data.courses ?? [];
  return [...courses, ...custom];
}

export async function getCourseById(id: string) {
  const all = await getAllCourses();
  return all.find((c) => c.id === id) ?? null;
}

/* ── Progress ───────────────────────────────────────────────────── */
export async function getUserProgress(userId: string) {
  const data = await db();
  return {
    enrollments: data.enrollments.filter((e) => e.userId === userId),
    lessons: data.lessonProgress.filter((l) => l.userId === userId),
    vocab: data.vocabProgress.filter((v) => v.userId === userId),
    quizzes: data.quizAttempts.filter((q) => q.userId === userId),
    activity: data.activity.filter((a) => a.userId === userId).sort((a, b) => b.at.localeCompare(a.at)),
    achievements: data.userAchievements.filter((a) => a.userId === userId),
    certificates: data.certificates.filter((c) => c.userId === userId),
    notifications: data.notifications.filter((n) => n.userId === userId).sort((a, b) => b.at.localeCompare(a.at)),
    placement: data.placementResults.filter((p) => p.userId === userId).sort((a, b) => b.at.localeCompare(a.at)),
  };
}

export type DerivedStats = {
  xp: number;
  streak: number;
  completedLessons: number;
  totalMinutes: number;
  weeklyMinutes: number;
  wordsLearned: number;
  quizAverage: number;
  quizCount: number;
  perfectQuizzes: number;
  unitsDone: number;
  level: number;
  levelPct: number;
  nextLevelXp: number;
  weekly: { date: string; minutes: number; xp: number }[];
  todayMinutes: number;
};

export async function getStats(userId: string): Promise<DerivedStats> {
  const p = await getUserProgress(userId);
  const xp = p.activity.reduce((a, r) => a + r.xp, 0);
  const totalMinutes = p.activity.reduce((a, r) => a + r.minutes, 0);

  const days = new Set(p.activity.map((a) => a.at.slice(0, 10)));
  let streak = 0;
  const today = todayISO();
  const yesterday = todayISO(new Date(Date.now() - 86_400_000));
  let cursor = days.has(today) ? today : days.has(yesterday) ? yesterday : null;
  while (cursor && days.has(cursor)) {
    streak++;
    const d = new Date(cursor + 'T00:00:00Z');
    d.setUTCDate(d.getUTCDate() - 1);
    cursor = d.toISOString().slice(0, 10);
  }

  const week: { date: string; minutes: number; xp: number }[] = [];
  for (let i = 6; i >= 0; i--) {
    const date = todayISO(new Date(Date.now() - i * 86_400_000));
    const rows = p.activity.filter((a) => a.at.slice(0, 10) === date);
    week.push({ date, minutes: rows.reduce((a, r) => a + r.minutes, 0), xp: rows.reduce((a, r) => a + r.xp, 0) });
  }

  const quizCount = p.quizzes.filter((q) => q.kind !== 'placement').length;
  const quizAverage = quizCount
    ? Math.round(
        (p.quizzes.filter((q) => q.kind !== 'placement').reduce((a, q) => a + (q.total ? q.score / q.total : 0), 0) / quizCount) * 100,
      )
    : 0;
  const perfectQuizzes = p.quizzes.filter((q) => q.total > 0 && q.score === q.total).length;

  const kidsDone = new Set(
    p.lessons
      .filter((l) => l.status === 'completed' && l.lessonId.startsWith('kids-') && l.lessonId.endsWith('-l5'))
      .map((l) => l.lessonId.slice(0, l.lessonId.lastIndexOf('-l'))),
  );
  const unitsDone = kidsDone.size;

  const { level, pct: levelPct, next } = xpToLevel(xp);

  return {
    xp,
    streak,
    completedLessons: p.lessons.filter((l) => l.status === 'completed').length,
    totalMinutes,
    weeklyMinutes: week.reduce((a, d) => a + d.minutes, 0),
    wordsLearned: p.vocab.filter((v) => v.status === 'known').length,
    quizAverage,
    quizCount,
    perfectQuizzes,
    unitsDone,
    level,
    levelPct,
    nextLevelXp: next,
    weekly: week,
    todayMinutes: week[week.length - 1]?.minutes ?? 0,
  };
}

export async function courseProgressFor(userId: string, courseId: string) {
  const data = await db();
  const course = (await getCourseById(courseId));
  if (!course) return { done: 0, total: 0, pct: 0 };
  const doneIds = new Set(
    data.lessonProgress.filter((l) => l.userId === userId && l.courseId === courseId && l.status === 'completed').map((l) => l.lessonId),
  );
  const total = course.modules.reduce((a, m) => a + m.lessons.length, 0);
  const done = course.modules.reduce((a, m) => a + m.lessons.filter((l) => doneIds.has(l.id)).length, 0);
  return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
}

/* ── Mutations (all server-side, all validated by callers) ──────── */
export async function recordActivity(input: {
  userId: string;
  type: string;
  label: string;
  labelAr: string;
  xp: number;
  minutes: number;
  href?: string;
}): Promise<{ xp: number; newAchievements: UserAchievement[]; missions: DailyMission[] }> {
  return tx(seed, (data) => {
    const at = new Date().toISOString();
    const rec: ActivityRecord = { id: newId('act'), userId: input.userId, type: input.type, label: input.label, labelAr: input.labelAr, xp: input.xp, minutes: input.minutes, at, href: input.href };
    data.activity.push(rec);

    // Missions: progress by kind
    const today = todayISO();
    let missions = data.missions.filter((m) => m.userId === input.userId && m.date === today);
    if (!missions.length) {
      const user = data.users.find((u) => u.id === input.userId);
      const audience = user?.audience ?? 'adults';
      missions = buildDailyMissions(input.userId, audience, today);
      data.missions.push(...missions);
    }
    for (const m of missions) {
      if (m.claimed) continue;
      if (m.key === 'one-lesson' && input.type.includes('lesson')) m.progress = Math.min(m.target, m.progress + 1);
      if (m.key === 'one-quiz' && input.type.includes('quiz')) m.progress = Math.min(m.target, m.progress + 1);
      if (m.key === 'kids-game' && input.type.includes('game')) m.progress = Math.min(m.target, m.progress + 1);
      if (m.key === 'fifteen-minutes') m.progress = Math.min(m.target, m.progress + input.minutes);
      if (m.key === 'ten-words' || m.key === 'kids-word') m.progress = Math.min(m.target, m.progress + (input.type === 'vocabulary' ? 5 : 0));
    }

    const newAch = checkAchievements(data, input.userId);
    return { xp: input.xp, newAchievements: newAch, missions };
  });
}

function checkAchievements(data: LocalDB, userId: string): UserAchievement[] {
  const lessons = data.lessonProgress.filter((l) => l.userId === userId && l.status === 'completed').length;
  const words = data.vocabProgress.filter((v) => v.userId === userId && v.status === 'known').length;
  const perfect = data.quizAttempts.filter((q) => q.userId === userId && q.total > 0 && q.score === q.total).length;
  const units = new Set(
    data.lessonProgress.filter((l) => l.userId === userId && l.lessonId.startsWith('kids-') && l.lessonId.endsWith('-l5') && l.status === 'completed').map((l) => l.lessonId.split('-l')[0]),
  ).size;

  const activity = data.activity.filter((a) => a.userId === userId);
  const days = new Set(activity.map((a) => a.at.slice(0, 10)));
  let streak = 0;
  let cursor = todayISO();
  if (!days.has(cursor)) {
    const y = todayISO(new Date(Date.now() - 86_400_000));
    cursor = days.has(y) ? y : '';
  }
  while (cursor && days.has(cursor)) {
    streak++;
    const d = new Date(cursor + 'T00:00:00Z');
    d.setUTCDate(d.getUTCDate() - 1);
    cursor = d.toISOString().slice(0, 10);
  }

  // Courses completed
  let coursesDone = 0;
  const enrolled = new Set(data.enrollments.filter((e) => e.userId === userId).map((e) => e.courseId));
  for (const cid of enrolled) {
    const c = courses.find((x) => x.id === cid);
    if (!c) continue;
    const total = c.modules.reduce((a, m) => a + m.lessons.length, 0);
    const doneIds = new Set(data.lessonProgress.filter((l) => l.userId === userId && l.courseId === cid && l.status === 'completed').map((l) => l.lessonId));
    const done = c.modules.reduce((a, m) => a + m.lessons.filter((l) => doneIds.has(l.id)).length, 0);
    if (total > 0 && done === total) coursesDone++;
  }

  const earned = data.userAchievements.filter((a) => a.userId === userId).map((a) => a.achievementId);
  const newly = newlyEarned({ lessonCount: lessons, streak, wordCount: words, quizzesPerfect: perfect, unitsDone: units, coursesDone, earned });
  const at = new Date().toISOString();
  const rows = newly.map((a) => ({ userId, achievementId: a.id, at }));
  data.userAchievements.push(...rows);
  for (const a of newly) {
    data.notifications.push({
      id: newId('notif'),
      userId,
      title: `Achievement unlocked: ${a.title}`,
      titleAr: `إنجاز جديد: ${a.titleAr}`,
      body: a.description,
      bodyAr: a.descriptionAr,
      kind: 'achievement',
      read: false,
      at,
      href: '/achievements',
    });
  }
  return rows;
}

export async function enroll(userId: string, courseId: string): Promise<{ ok: true; already: boolean }> {
  return tx(seed, (data) => {
    const exists = data.enrollments.some((e) => e.userId === userId && e.courseId === courseId);
    if (!exists) {
      data.enrollments.push({ userId, courseId, at: new Date().toISOString() });
    }
    return { ok: true as const, already: exists };
  });
}

export async function completeLesson(input: {
  userId: string;
  admin?: boolean;
  courseId: string;
  lessonId: string;
  minutes: number;
  xp: number;
  score?: number;
  total?: number;
  label: string;
  labelAr: string;
}): Promise<{ ok: true; certificate?: Certificate; newAchievements: UserAchievement[] }> {
  return tx(seed, (data) => {
    const at = new Date().toISOString();
    const existing = data.lessonProgress.find((l) => l.userId === input.userId && l.courseId === input.courseId && l.lessonId === input.lessonId);
    const wasCompleted = existing?.status === 'completed';
    if (existing) {
      existing.status = 'completed';
      existing.score = input.score ?? existing.score;
      existing.total = input.total ?? existing.total;
      existing.at = at;
    } else {
      data.lessonProgress.push({
        userId: input.userId,
        courseId: input.courseId,
        lessonId: input.lessonId,
        status: 'completed',
        score: input.score,
        total: input.total,
        minutes: input.minutes,
        at,
      });
    }
    const alreadyLogged = data.activity.some((a) => a.userId === input.userId && a.type === `lesson:${input.lessonId}`);
    if (!existing && !alreadyLogged) {
      data.activity.push({
        id: newId('act'),
        userId: input.userId,
        type: `lesson:${input.lessonId}`,
        label: input.label,
        labelAr: input.labelAr,
        xp: input.xp,
        minutes: input.minutes,
        at,
        href: `/learn/${input.courseId}/${input.lessonId}`,
      });
    }
    // enroll implicitly
    if (!data.enrollments.some((e) => e.userId === input.userId && e.courseId === input.courseId)) {
      data.enrollments.push({ userId: input.userId, courseId: input.courseId, at });
    }

    // Missions: a freshly completed lesson counts toward the daily lesson and minutes
    if (!wasCompleted) {
      const today = todayISO();
      let missions = data.missions.filter((m) => m.userId === input.userId && m.date === today);
      if (!missions.length) {
        const u = data.users.find((x) => x.id === input.userId);
        missions = buildDailyMissions(input.userId, u?.audience ?? 'adults', today);
        data.missions.push(...missions);
      }
      for (const m of missions) {
        if (m.claimed) continue;
        if (m.key === 'one-lesson') m.progress = Math.min(m.target, m.progress + 1);
        if (m.key === 'fifteen-minutes') m.progress = Math.min(m.target, m.progress + input.minutes);
      }
    }

    const newAch = checkAchievements(data, input.userId);

    // Certificate issuance on genuine 100% completion
    let certificate: Certificate | undefined;
    const course = courses.find((c) => c.id === input.courseId);
    if (course && course.certifies) {
      const total = course.modules.reduce((a, m) => a + m.lessons.length, 0);
      const doneIds = new Set(data.lessonProgress.filter((l) => l.userId === input.userId && l.courseId === input.courseId && l.status === 'completed').map((l) => l.lessonId));
      const done = course.modules.reduce((a, m) => a + m.lessons.filter((l) => doneIds.has(l.id)).length, 0);
      const already = data.certificates.find((c) => c.userId === input.userId && c.courseId === input.courseId);
      if (total > 0 && done === total && !already) {
        const user = data.users.find((u) => u.id === input.userId);
        const verifyId = `CRT-${input.userId.slice(-4).toUpperCase()}-${Date.now().toString(36).toUpperCase().slice(-6)}`;
        certificate = {
          id: newId('cert'),
          verifyId,
          userId: input.userId,
          courseId: course.id,
          courseTitle: course.title,
          studentName: user?.name ?? 'COURSENO Learner',
          level: course.level,
          issuedAt: at,
        };
        data.certificates.push(certificate);
        data.notifications.push({
          id: newId('notif'),
          userId: input.userId,
          title: 'Certificate issued',
          titleAr: 'شهادة جديدة',
          body: `You completed ${course.title}. Download your certificate.`,
          bodyAr: `أتممت ${course.titleAr}. حمّل شهادتك.`,
          kind: 'certificate',
          read: false,
          at,
          href: '/certificates',
        });
      }
    }
    return { ok: true as const, certificate, newAchievements: newAch };
  });
}

export async function saveQuizAttempt(input: {
  userId: string;
  kind: QuizAttempt['kind'];
  refId: string;
  score: number;
  total: number;
  answers?: QuizAttempt['answers'];
}): Promise<void> {
  await tx(seed, (data) => {
    data.quizAttempts.push({ id: newId('quiz'), ...input, at: new Date().toISOString() });
    const today = todayISO();
    let missions = data.missions.filter((m) => m.userId === input.userId && m.date === today);
    if (!missions.length) {
      const u = data.users.find((x) => x.id === input.userId);
      missions = buildDailyMissions(input.userId, u?.audience ?? 'adults', today);
      data.missions.push(...missions);
    }
    for (const m of missions) {
      if (m.claimed) continue;
      if (m.key === 'one-quiz') m.progress = Math.min(m.target, m.progress + 1);
    }
    checkAchievements(data, input.userId);
  });
}

export async function setWordProgress(userId: string, wordId: string, status: 'learning' | 'known'): Promise<VocabProgressRecord> {
  return tx(seed, (data) => {
    const now = new Date();
    const today = todayISO();
    let missions = data.missions.filter((m) => m.userId === userId && m.date === today);
    if (!missions.length) {
      const u = data.users.find((x) => x.id === userId);
      missions = buildDailyMissions(userId, u?.audience ?? 'adults', today);
      data.missions.push(...missions);
    }
    for (const m of missions) {
      if (m.claimed) continue;
      if (m.key === 'ten-words' || m.key === 'kids-word') m.progress = Math.min(m.target, m.progress + 1);
    }
    const existing = data.vocabProgress.find((v) => v.userId === userId && v.wordId === wordId);
    const intervals = [1, 2, 4, 7, 15, 30];
    if (existing) {
      existing.status = status;
      existing.reviews += 1;
      const idx = Math.min(existing.reviews, intervals.length - 1);
      const due = new Date(now);
      due.setDate(due.getDate() + intervals[idx]);
      existing.nextDue = due.toISOString().slice(0, 10);
      existing.lastSeen = now.toISOString();
      return existing;
    }
    const due = new Date(now);
    due.setDate(due.getDate() + (status === 'known' ? 4 : 1));
    const rec: VocabProgressRecord = {
      userId,
      wordId,
      status,
      reviews: 1,
      nextDue: due.toISOString().slice(0, 10),
      lastSeen: now.toISOString(),
    };
    data.vocabProgress.push(rec);
    return rec;
  });
}

export async function savePlacementResult(result: Omit<PlacementResult, 'at'>): Promise<void> {
  await tx(seed, (data) => {
    data.placementResults.push({ ...result, at: new Date().toISOString() });
    const user = data.users.find((u) => u.id === result.userId);
    if (user) user.level = result.level;
    data.quizAttempts.push({
      id: newId('quiz'),
      userId: result.userId,
      kind: 'placement',
      refId: 'placement',
      score: result.score,
      total: result.total,
      at: new Date().toISOString(),
    });
  });
}

export async function markNotificationsRead(userId: string): Promise<void> {
  await tx(seed, (data) => {
    for (const n of data.notifications) if (n.userId === userId) n.read = true;
  });
}

export async function addNotification(n: Omit<Notification, 'id' | 'at' | 'read'>): Promise<void> {
  await tx(seed, (data) => {
    data.notifications.push({ ...n, id: newId('notif'), read: false, at: new Date().toISOString() });
  });
}

export async function claimMission(userId: string, key: string): Promise<{ ok: boolean; xp: number }> {
  return tx(seed, (data) => {
    const m = data.missions.find((x) => x.userId === userId && x.date === todayISO() && x.key === key);
    if (!m || m.claimed || m.progress < m.target) return { ok: false, xp: 0 };
    m.claimed = true;
    data.activity.push({
      id: newId('act'),
      userId,
      type: 'mission',
      label: 'Daily mission claimed',
      labelAr: 'مهمة يومية اتقبضت',
      xp: m.xp,
      minutes: 0,
      at: new Date().toISOString(),
      href: '/dashboard',
    });
    return { ok: true, xp: m.xp };
  });
}

export async function getMissions(userId: string): Promise<DailyMission[]> {
  const data = await db();
  const today = todayISO();
  let list = data.missions.filter((m) => m.userId === userId && m.date === today);
  if (!list.length) {
    const user = data.users.find((u) => u.id === userId);
    const fresh = buildDailyMissions(userId, user?.audience ?? 'adults', today);
    await tx(seed, (d) => {
      if (!d.missions.some((m) => m.userId === userId && m.date === today)) d.missions.push(...fresh);
    });
    list = fresh;
  }
  return list;
}

export async function listChildren(parentId: string): Promise<PublicUser[]> {
  const data = await db();
  return data.users.filter((u) => u.parentId === parentId && u.id !== parentId).map(toPublicUser);
}

export async function createChild(parentId: string, input: { name: string; age: number; email: string; passwordHash: string }): Promise<PublicUser> {
  return tx(seed, (data) => {
    const id = newId('user');
    const child: StoredUser = {
      id,
      name: input.name,
      email: input.email.toLowerCase(),
      passwordHash: input.passwordHash,
      role: 'student',
      locale: 'en',
      avatarColor: 'sun',
      createdAt: new Date().toISOString(),
      level: 'pre-a1',
      audience: 'kids',
      ageGroup: input.age <= 6 ? '4-6' : input.age <= 9 ? '7-9' : '10-12',
      parentId,
      goalMinutes: 15,
    };
    data.users.push(child);
    data.enrollments.push({ userId: id, courseId: 'course-kids', at: new Date().toISOString() });
    data.childGoals.push({ parentId, childId: id, weeklyMinutes: 60 });
    return toPublicUser(child);
  });
}

export async function setChildGoal(parentId: string, childId: string, weeklyMinutes: number) {
  await tx(seed, (data) => {
    const g = data.childGoals.find((x) => x.parentId === parentId && x.childId === childId);
    if (g) g.weeklyMinutes = weeklyMinutes;
    else data.childGoals.push({ parentId, childId, weeklyMinutes });
  });
}

export async function getChildGoals(parentId: string): Promise<ChildGoal[]> {
  const data = await db();
  return data.childGoals.filter((g) => g.parentId === parentId);
}

export async function saveContactMessage(input: Omit<ContactMessage, 'id' | 'at' | 'handled'>): Promise<void> {
  await tx(seed, (data) => {
    data.contactMessages.push({ ...input, id: newId('msg'), at: new Date().toISOString(), handled: false });
  });
}

export async function getContactMessages(): Promise<ContactMessage[]> {
  const data = await db();
  return [...data.contactMessages].sort((a, b) => b.at.localeCompare(a.at));
}

export async function getSettings() {
  const data = await db();
  return data.settings;
}

export async function updateSettings(patch: Partial<LocalDB['settings']>) {
  await tx(seed, (data) => {
    data.settings = { ...data.settings, ...patch };
  });
}

export async function getAllActivity(limit = 100) {
  const data = await db();
  return [...data.activity].sort((a, b) => b.at.localeCompare(a.at)).slice(0, limit);
}

export async function getAllCertificates(): Promise<Certificate[]> {
  const data = await db();
  return [...data.certificates].sort((a, b) => b.issuedAt.localeCompare(a.issuedAt));
}

export async function findCertificate(verifyId: string): Promise<Certificate | null> {
  const data = await db();
  return data.certificates.find((c) => c.verifyId.toUpperCase() === verifyId.trim().toUpperCase()) ?? null;
}

export async function getCertificateForUser(verifyId: string, userId: string) {
  const c = await findCertificate(verifyId);
  if (!c) return null;
  return c.userId === userId ? c : null;
}

export async function dashboardData(userId: string) {
  const [p, stats, missions] = await Promise.all([getUserProgress(userId), getStats(userId), getMissions(userId)]);
  const enrolledCourses = await Promise.all(
    p.enrollments.map(async (e) => {
      const course = await getCourseById(e.courseId);
      return course ? { course, progress: await courseProgressFor(userId, e.courseId), at: e.at } : null;
    }),
  );
  const earnedAchievements = p.achievements
    .map((a) => ({ ...a, def: achievementById[a.achievementId] }))
    .filter((a) => a.def);

  // Recommend next lesson across enrolled courses: first incomplete in EACH course, pick the most relevant
  const nextLessons: { courseId: string; courseTitle: string; courseTitleAr: string; lessonId: string; lessonTitle: string; lessonTitleAr: string; minutes: number }[] = [];
  for (const e of p.enrollments) {
    const course = await getCourseById(e.courseId);
    if (!course) continue;
    const doneIds = new Set(p.lessons.filter((l) => l.courseId === e.courseId && l.status === 'completed').map((l) => l.lessonId));
    for (const m of course.modules) {
      const lesson = m.lessons.find((l) => !doneIds.has(l.id));
      if (lesson) {
        nextLessons.push({
          courseId: course.id,
          courseTitle: course.title,
          courseTitleAr: course.titleAr,
          lessonId: lesson.id,
          lessonTitle: lesson.title,
          lessonTitleAr: lesson.titleAr,
          minutes: lesson.minutes,
        });
        break;
      }
    }
  }

  // "words due today" for spaced repetition
  const dueWords = p.vocab.filter((v) => v.nextDue <= todayISO()).map((v) => allWords.find((w) => w.id === v.wordId)).filter(Boolean);

  return { progress: p, stats, missions, enrolledCourses: enrolledCourses.filter(Boolean) as Exclude<(typeof enrolledCourses)[number], null>[], achievements: earnedAchievements, nextLessons, dueWords };
}

export async function weeklyActiveUsers() {
  const data = await db();
  const week = new Set(data.activity.filter((a) => daysBetween(a.at.slice(0, 10), todayISO()) <= 7).map((a) => a.userId));
  return week.size;
}

export async function lastNDaysActivity(n = 14) {
  const data = await db();
  const out: { date: string; lessons: number; xp: number; minutes: number }[] = [];
  for (let i = n - 1; i >= 0; i--) {
    const date = todayISO(new Date(Date.now() - i * 86_400_000));
    const rows = data.activity.filter((a) => a.at.slice(0, 10) === date);
    out.push({ date, lessons: rows.filter((r) => r.type.includes('lesson')).length, xp: rows.reduce((a, r) => a + r.xp, 0), minutes: rows.reduce((a, r) => a + r.minutes, 0) });
  }
  return out;
}
