import { cookies } from 'next/headers';
import { LOCALE_COOKIE, Locale, isLocale } from '@/lib/i18n';

export { LOCALE_COOKIE };

export function ensureLocale(v: string | undefined | null): Locale {
  return isLocale(v) ? v : 'en';
}

/** Server-side locale read — used by server components that render prose. */
export async function serverLocale(): Promise<Locale> {
  const store = await cookies();
  return ensureLocale(store.get(LOCALE_COOKIE)?.value);
}

/** Pick the localized string. */
export function pick(locale: Locale, en: string, ar?: string) {
  return locale === 'ar' ? ar || en : en;
}
