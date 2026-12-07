import type { GrammarTopic, CEFR } from '@/lib/types';
import { makeSet, QRow } from '@/lib/exercise-utils';

type Row = {
  id: string;
  title: string;
  titleAr: string;
  level: CEFR;
  summary: string;
  summaryAr: string;
  en: string;
  ar: string;
  rules: [string, string][];
  examples: [string, string][];
  mistakes: [string, string, string, string][];
  q: QRow[];
  related?: string[];
};

export function topic(r: Row): GrammarTopic {
  const t: GrammarTopic = {
    id: `grammar-${r.id}`,
    slug: r.id,
    title: r.title,
    titleAr: r.titleAr,
    level: r.level,
    summary: r.summary,
    summaryAr: r.summaryAr,
    explanation: r.en,
    explanationAr: r.ar,
    rules: r.rules.map(([en, ar]) => ({ en, ar })),
    examples: r.examples.map(([en, ar]) => ({ en, ar })),
    mistakes: r.mistakes.map(([wrong, right, note, noteAr]) => ({ wrong, right, note, noteAr })),
    exercises: makeSet(`gr-${r.id}`, `${r.title} — practice`, `${r.titleAr} — تدريب`, r.q),
    related: r.related,
  };
  return t;
}
