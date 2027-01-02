import type { Metadata, Viewport } from 'next';
import { cookies } from 'next/headers';
import './globals.css';
import { LocaleProvider } from '@/lib/locale-context';
import { Header } from '@/components/layout/Header';
import { ChunkReload } from '@/components/system/ChunkReload';
import { Footer } from '@/components/layout/Footer';
import { LOCALE_COOKIE, ensureLocale } from '@/lib/server-locale';
import { orgJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { currentUser, getUserProgress } from '@/lib/db/queries';
import { siteUrl } from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: 'كورسينو | تعلّم الإنجليزي خطوة بخطوة — منصة إنجليزي مجانية بالعربي',
    template: '%s · كورسينو',
  },
  description:
    'كورسينو منصة إنجليزي مجانية بالعربي للطلبة والكبار: دروس تفاعلية، قواعد وكلمات، محادثة، اختبار تحديد مستوى، وشهادة بعد كل مستوى — من A1 لـ C2.',
  applicationName: 'COURSENO',
  keywords: ['تعلم الإنجليزية', 'دروس إنجليزي مجانية', 'شرح قواعد إنجليزي بالعربي', 'إنجليزي ثانوية عامة', 'إنجليزي للكبار', 'كورسينو', 'English learning', 'learn English', 'CEFR'],
  authors: [{ name: 'COURSENO' }],
  openGraph: {
    type: 'website',
    siteName: 'COURSENO',
    title: 'كورسينو | تعلّم الإنجليزي خطوة بخطوة',
    description: 'منصة إنجليزي مجانية بالعربي: دروس وقواعد وكلمات ومحادثة واختبار مستوى.',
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
  return (
    <html lang={locale === 'ar' ? 'ar-EG' : 'en'} dir={locale === 'ar' ? 'rtl' : 'ltr'} suppressHydrationWarning>
      <body>
        <ChunkReload />
        <JsonLd data={orgJsonLd()} />
        <LocaleProvider initialLocale={locale}>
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
