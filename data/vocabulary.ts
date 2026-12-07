import { coreWordEntries } from '@/data/vocabulary-core';
import { kidsWords } from '@/data/vocabulary-kids';
import type { VocabWord } from '@/lib/types';

export { vocabCategories, kidsWords, kidsWordsByCategory } from '@/data/vocabulary-kids';

/** Adult/general vocabulary (word-* ids) */
export const adultWords: VocabWord[] = coreWordEntries;

/** Everything in the dictionary, adult + kids picture words. */
export const allWords: VocabWord[] = [...coreWordEntries, ...kidsWords];

export const wordById = Object.fromEntries(allWords.map((w) => [w.id, w]));

export const wordsByCategory = allWords.reduce<Record<string, VocabWord[]>>((acc, w) => {
  (acc[w.category] ??= []).push(w);
  return acc;
}, {});

/** Daily vocabulary pick — deterministic per calendar day so it is stable. */
export function wordOfTheDay(date = new Date()): VocabWord {
  const seed = Number(date.toISOString().slice(0, 10).replace(/-/g, ''));
  return adultWords[seed % adultWords.length];
}

export const ADULT_CATEGORY_IDS = Array.from(new Set(adultWords.map((w) => w.category)));
