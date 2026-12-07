import type { Metadata, Viewport } from 'next';
import { cookies } from 'next/headers';
import './globals.css';
import { LocaleProvider } from '@/lib/locale-context';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { StorageNotice } from '@/components/layout/StorageNotice';
import { LOCALE_COOKIE, ensureLocale } from '@/lib/server-locale';
import { orgJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { currentUser, getUserProgress } from '@/lib/db/queries';
import { storageMode } from '@/lib/db/local';
import { siteUrl } from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: 'COURSENO — English Learning Academy | Learn More. Speak Better. Go Further.',
    template: '%s · COURSENO',
  },
  description:
    'COURSENO is a bilingual English learning academy for kids, teens and adults. Interactive lessons, CEFR levels Pre-A1 to C2, grammar and vocabulary academies, conversation practice and certificates.',
  applicationName: 'COURSENO',
  keywords: ['English learning', 'learn English', 'تعلم الإنجليزية', 'CEFR', 'kids English', 'English academy', 'كورسينو'],
  authors: [{ name: 'COURSENO' }],
  openGraph: {
    type: 'website',
    siteName: 'COURSENO',
    title: 'COURSENO — Learn More. Speak Better. Go Further.',
    description: 'A complete bilingual English academy for kids, teens and adults.',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'COURSENO English Learning Academy' }],
  },
  twitter: { card: 'summary_large_image', title: 'COURSENO', description: 'Learn More. Speak Better. Go Further.' },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: '/icon.svg',
  },
  robots: { index: true, follow: true },
  alternates: { canonical: '/', languages: { en: '/', ar: '/' } },
};

export const viewport: Viewport = {
  themeColor: '#142744',
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light',
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const store = await cookies();
  const locale = ensureLocale(store.get(LOCALE_COOKIE)?.value);
  const user = await currentUser();
  let unread = 0;
  if (user) {
    const p = await getUserProgress(user.id);
    unread = p.notifications.filter((n) => !n.read).length;
  }
  const mode = storageMode();

  return (
    <html lang={locale === 'ar' ? 'ar-EG' : 'en'} dir={locale === 'ar' ? 'rtl' : 'ltr'} suppressHydrationWarning>
      <body>
        <JsonLd data={orgJsonLd()} />
        <LocaleProvider initialLocale={locale}>
          <StorageNotice mode={mode} />
          <Header user={user} unread={unread} />
          <main id="main" tabIndex={-1}>
            {children}
          </main>
          <Footer />
          <div id="route-announcer" aria-live="polite" className="sr-only" />
          <noscript>
            <div className="bg-sun-100 p-4 text-center text-sm font-semibold text-sun-900">
              JavaScript is disabled. Lessons and exercises work best with JavaScript enabled.
            </div>
          </noscript>
        </LocaleProvider>
      </body>
    </html>
  );
}
