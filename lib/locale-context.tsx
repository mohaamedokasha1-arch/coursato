'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { LOCALE_COOKIE, Locale, dirFor, isLocale, translate } from '@/lib/i18n';

type Ctx = {
  locale: Locale;
  dir: 'ltr' | 'rtl';
  setLocale: (l: Locale) => void;
  toggle: () => void;
  t: (key: string, params?: Record<string, string | number>) => string;
};

const LocaleContext = createContext<Ctx | null>(null);

export function LocaleProvider({
  initialLocale,
  children,
}: {
  initialLocale: Locale;
  children: React.ReactNode;
}) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);
  const pathname = usePathname();
  const router = useRouter();

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
    // Server components render prose with the cookie locale; without this the page
    // flips to RTL but keeps the old language's text until a manual reload.
    router.refresh();
  }, [router]);

  // Apply <html lang/dir> and font family without a reload.
  useEffect(() => {
    const html = document.documentElement;
    html.lang = locale === 'ar' ? 'ar-EG' : 'en';
    html.dir = dirFor(locale);
    try {
      localStorage.setItem('courseno_locale', locale);
    } catch {}
  }, [locale]);

  // Client-side preference wins over a stale server cookie on first mount.
  useEffect(() => {
    try {
      const stored = localStorage.getItem('courseno_locale');
      if (isLocale(stored) && stored !== locale) {
        document.cookie = `${LOCALE_COOKIE}=${stored}; path=/; max-age=31536000; samesite=lax`;
        setLocaleState(stored);
      }
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Announce route changes for screen readers.
  useEffect(() => {
    const el = document.getElementById('route-announcer');
    if (el) el.textContent = document.title;
  }, [pathname]);

  const value = useMemo<Ctx>(
    () => ({
      locale,
      dir: dirFor(locale),
      setLocale,
      toggle: () => setLocale(locale === 'en' ? 'ar' : 'en'),
      t: (key, params) => translate(locale, key, params),
    }),
    [locale, setLocale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useI18n(): Ctx {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error('useI18n must be used inside <LocaleProvider>');
  return ctx;
}
