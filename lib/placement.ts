import type { CEFR } from '@/lib/types';
import { placementQuestions, placementWeight, PLACEMENT_MAX_SCORE } from '@/data/placement';

export type PlacementComputation = {
  score: number;
  maxScore: number;
  percent: number;
  level: CEFR;
  breakdown: Record<'grammar' | 'vocabulary' | 'reading' | 'listening', { correct: number; total: number; percent: number }>;
  strengths: string[];
  weaknesses: string[];
  recommendedCourse: string;
  bandIndex: number;
};

const SKILL_LABEL = {
  grammar: { en: 'Grammar', ar: 'الجرامر' },
  vocabulary: { en: 'Vocabulary', ar: 'المفردات' },
  reading: { en: 'Reading', ar: 'القراءة' },
  listening: { en: 'Listening', ar: 'الاستماع' },
} as const;

export const skillLabel = (s: keyof typeof SKILL_LABEL, locale: 'en' | 'ar') => SKILL_LABEL[s][locale];

/**
 * Deterministic CEFR estimation.
 * Each question carries a difficulty weight; the weighted percentage maps
 * to a band. We never assign a level randomly.
 */
export function computePlacement(answers: (number | null)[]): PlacementComputation {
  let score = 0;
  const skillTotals: Record<string, { correct: number; total: number }> = {
    grammar: { correct: 0, total: 0 },
    vocabulary: { correct: 0, total: 0 },
    reading: { correct: 0, total: 0 },
    listening: { correct: 0, total: 0 },
  };
  let highestCorrectBand = 0;
  const bandWeights = [1, 2, 3, 4, 5];

  placementQuestions.forEach((q, i) => {
    const w = placementWeight(i);
    const isCorrect = answers[i] === q.answerIndex;
    if (isCorrect) {
      score += w;
      const bandIdx = i < 6 ? 0 : i < 12 ? 1 : i < 19 ? 2 : i < 25 ? 3 : 4;
      highestCorrectBand = Math.max(highestCorrectBand, bandIdx);
    }
    skillTotals[q.skill].total += 1;
    if (isCorrect) skillTotals[q.skill].correct += 1;
  });

  const percent = Math.round((score / PLACEMENT_MAX_SCORE) * 100);

  // Bands: weighted percent → CEFR. Additional gate: you must answer at
  // least one question correctly at a band to be placed above the one below.
  let bandIndex = percent >= 88 ? 6 : percent >= 74 ? 5 : percent >= 58 ? 4 : percent >= 40 ? 3 : percent >= 24 ? 2 : percent >= 12 ? 1 : 0;
  bandIndex = Math.min(bandIndex, highestCorrectBand + 1);

  const levels: CEFR[] = ['pre-a1', 'a1', 'a2', 'b1', 'b2', 'c1', 'c2'];
  const level = levels[bandIndex];

  const breakdown = Object.fromEntries(
    Object.entries(skillTotals).map(([k, v]) => [
      k,
      { correct: v.correct, total: v.total, percent: v.total ? Math.round((v.correct / v.total) * 100) : 0 },
    ]),
  ) as PlacementComputation['breakdown'];

  const entries = Object.entries(breakdown) as [keyof typeof breakdown, { correct: number; total: number; percent: number }][];
  const strengths = entries.filter(([, v]) => v.total > 0 && v.percent >= 70).map(([k]) => SKILL_LABEL[k].en);
  const weaknesses = entries.filter(([, v]) => v.total > 0 && v.percent < 60).map(([k]) => SKILL_LABEL[k].en);

  const recommendedCourse =
    level === 'pre-a1'
      ? 'course-pre-a1-starter'
      : level === 'a1'
        ? 'course-a1-beginner'
        : level === 'a2'
          ? 'course-a2-elementary'
          : level === 'b1'
            ? 'course-b1-intermediate'
            : level === 'b2'
              ? 'course-b2-upper-intermediate'
              : level === 'c1'
                ? 'course-c1-advanced'
                : 'course-c2-proficiency';

  return {
    score,
    maxScore: PLACEMENT_MAX_SCORE,
    percent,
    level,
    breakdown,
    strengths,
    weaknesses: weaknesses.length ? weaknesses : ['None — keep reviewing all skills'],
    recommendedCourse,
    bandIndex,
  };
}

export const PLACEMENT_DISCLAIMER =
  'This placement test estimates your CEFR level from grammar, vocabulary, reading and listening only. A full assessment also needs speaking and writing with a teacher, so treat this result as a starting point, not a final grade.';
