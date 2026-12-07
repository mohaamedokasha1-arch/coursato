import type { Locale } from '@/lib/i18n';

/** Returns the right string for the active locale with an English fallback. */
export function lx(locale: Locale, en: string, ar?: string | null) {
  return locale === 'ar' ? ar || en : en;
}
