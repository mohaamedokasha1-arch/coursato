/**
 * Search vocabulary shared between the server index and the client UI.
 *
 * Kept separate from `lib/search.ts` on purpose: that module imports every piece
 * of curriculum data (255 words, 32 grammar topics, all courses …), so importing
 * it from a 'use client' component would ship ~98 kB of content to the browser.
 * This file has no data imports and is safe on both sides of the boundary.
 */

export type SearchKind =
  | 'course'
  | 'grammar'
  | 'vocabulary'
  | 'reading'
  | 'listening'
  | 'conversation'
  | 'writing'
  | 'kids-unit'
  | 'game'
  | 'level'
  | 'blog'
  | 'page';

export const KIND_LABEL: Record<SearchKind, { en: string; ar: string }> = {
  course: { en: 'Course', ar: 'دورة' },
  grammar: { en: 'Grammar', ar: 'جرامر' },
  vocabulary: { en: 'Word', ar: 'كلمة' },
  reading: { en: 'Reading', ar: 'قراءة' },
  listening: { en: 'Listening', ar: 'استماع' },
  conversation: { en: 'Conversation', ar: 'محادثة' },
  writing: { en: 'Writing', ar: 'كتابة' },
  'kids-unit': { en: 'Kids unit', ar: 'وحدة أطفال' },
  game: { en: 'Game', ar: 'لعبة' },
  level: { en: 'Level guide', ar: 'دليل مستوى' },
  blog: { en: 'Blog', ar: 'مدونة' },
  page: { en: 'Page', ar: 'صفحة' },
};

export function labelFor(kind: SearchKind, locale: 'en' | 'ar'): string {
  return KIND_LABEL[kind][locale];
}

/** One rendered result. Mirrors the server's SearchHit minus the internal score. */
export type SearchHit = {
  id: string;
  kind: SearchKind;
  title: string;
  titleAr: string;
  note: string;
  noteAr: string;
  href: string;
  level?: string;
};

export type SearchResponse = {
  query: string;
  total: number;
  hits: SearchHit[];
};
