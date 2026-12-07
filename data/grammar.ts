import { grammarFoundations } from '@/data/grammar-foundations';
import { grammarTenses } from '@/data/grammar-tenses';
import { grammarAdvanced } from '@/data/grammar-advanced';
import type { GrammarTopic } from '@/lib/types';

/** Grammar Academy index — 34 structured topics, foundations → advanced. */
export const grammarTopics: GrammarTopic[] = [...grammarFoundations, ...grammarTenses, ...grammarAdvanced];

export const grammarBySlug = Object.fromEntries(grammarTopics.map((t) => [t.slug, t]));

export const grammarTopicsByLevel = grammarTopics.reduce<Record<string, GrammarTopic[]>>((acc, t) => {
  (acc[t.level] ??= []).push(t);
  return acc;
}, {});

export const grammarCurriculumList = [
  'Sentence Structure', 'Parts of Speech', 'Nouns', 'Pronouns', 'Articles', 'Adjectives', 'Adverbs',
  'Prepositions', 'Conjunctions', 'Verbs', 'Present Simple', 'Present Continuous', 'Present Perfect',
  'Present Perfect Continuous', 'Past Simple', 'Past Continuous', 'Past Perfect', 'Future Simple',
  'Future Continuous', 'Future Perfect', 'Modal Verbs', 'Active & Passive Voice', 'Conditionals',
  'Reported Speech', 'Relative Clauses', 'Gerunds & Infinitives', 'Questions', 'Negation',
  'Comparatives', 'Superlatives', 'Punctuation', 'Advanced Sentence Construction',
];
