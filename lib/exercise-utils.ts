import type { ExerciseSet, Question, ExerciseType } from '@/lib/types';

/**
 * Compact authoring format for exercises.
 *  - `o` options + `a` index  → multiple choice
 *  - `a` string only          → typed answer (fill-blank / translation / spelling)
 *  - `t` overrides the inferred type
 */
export type QRow = {
  p: string;
  pa?: string;
  o?: string[];
  a?: number | string;
  answers?: string[];
  tokens?: string[];
  e: string;
  ea?: string;
  t?: ExerciseType;
  h?: string;
};

export function makeQuestions(key: string, rows: QRow[]): Question[] {
  return rows.map((r, i) => {
    const id = `${key}-q${i + 1}`;
    if (r.tokens) {
      return {
        id,
        type: r.t ?? 'sentence-order',
        prompt: r.p,
        promptAr: r.pa,
        tokens: r.tokens,
        answers: r.answers ?? [r.tokens.join(' ')],
        explanation: r.e,
        explanationAr: r.ea,
        hint: r.h,
        points: 1,
      };
    }
    if (typeof r.a === 'number') {
      const options = r.o ?? [];
      return {
        id,
        type: r.t ?? 'multiple-choice',
        prompt: r.p,
        promptAr: r.pa,
        options,
        answers: [options[r.a] ?? ''],
        explanation: r.e,
        explanationAr: r.ea,
        hint: r.h,
        points: 1,
      };
    }
    return {
      id,
      type: r.t ?? 'fill-blank',
      prompt: r.p,
      promptAr: r.pa,
      answers: (r.a ?? '').split('|').map((s) => s.trim()),
      explanation: r.e,
      explanationAr: r.ea,
      hint: r.h,
      points: 1,
    };
  });
}

export function makeSet(key: string, title: string, titleAr: string, rows: QRow[], instructions?: string): ExerciseSet {
  return {
    id: `set-${key}`,
    title,
    titleAr,
    instructions: instructions ?? 'Choose or type the correct answer. You get instant feedback with an explanation.',
    questions: makeQuestions(key, rows),
  };
}

/** Build tokens for a sentence-ordering question. */
export function orderQ(key: string, words: string[], ar: string, explanation: string): Question {
  return {
    id: `${key}-order`,
    type: 'sentence-order',
    prompt: 'Put the words in the correct order.',
    promptAr: 'رتب الكلمات بالترتيب الصحيح.',
    tokens: words,
    answers: [words.join(' ')],
    explanation,
    explanationAr: ar,
    points: 1,
  };
}
