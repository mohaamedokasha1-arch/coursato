'use client';

import Link from 'next/link';
import { Logo } from '@/components/brand/Logo';
import { useI18n } from '@/lib/locale-context';

const cols = [
  {
    title: 'footer.explore',
    links: [
      { label: 'nav.kids', href: '/kids' },
      { label: 'nav.adults', href: '/adults' },
      { label: 'nav.curriculum', href: '/curriculum' },
      { label: 'nav.courses', href: '/courses' },
      { label: 'home.levelsTitle', href: '/levels' },
      { label: 'nav.pricing', href: '/pricing' },
    ],
  },
  {
    title: 'footer.learn',
    links: [
      { label: 'practice.grammar', href: '/practice/grammar' },
      { label: 'practice.vocabulary', href: '/practice/vocabulary' },
      { label: 'practice.reading', href: '/practice/reading' },
      { label: 'practice.listening', href: '/practice/listening' },
      { label: 'practice.conversation', href: '/practice/conversation' },
      { label: 'practice.dictionary', href: '/practice/dictionary' },
      { label: 'practice.challenges', href: '/challenges' },
      { label: 'practice.resources', href: '/resources' },
    ],
  },
  {
    title: 'footer.company',
    links: [
      { label: 'nav.about', href: '/about' },
      { label: 'nav.blog', href: '/blog' },
      { label: 'nav.contact', href: '/contact' },
      { label: 'home.faq', href: '/faq' },
      { label: 'cert.verify', href: '/verify' },
    ],
  },
  {
    title: 'footer.legal',
    links: [
      { label: 'footer.privacy', href: '/privacy' },
      { label: 'footer.terms', href: '/terms' },
      { label: 'nav.login', href: '/login' },
      { label: 'nav.register', href: '/register' },
    ],
  },
] as const;

export function Footer() {
  const { t, locale } = useI18n();
  return (
    <footer className="border-t border-navy-800 bg-navy-950 text-white/70">
      <div className="container-x py-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <Logo locale={locale} invert />
            <p className="mt-4 max-w-xs text-[13px] leading-6 text-white/60">{locale === 'ar' ? t('brand.slogan') : t('brand.slogan')}</p>
            <p className="mt-3 max-w-xs text-xs leading-5 text-white/40">{t('footer.madeIn')}</p>
            <div className="mt-5 flex items-center gap-2">
              <span className="rounded-full border border-white/15 px-2.5 py-1 text-[10px] font-bold tracking-wide text-white/60">CEFR PRE-A1 → C2</span>
              <span className="rounded-full border border-white/15 px-2.5 py-1 text-[10px] font-bold tracking-wide text-white/60">EN · AR</span>
            </div>
          </div>
          {cols.map((col) => (
            <nav key={col.title} aria-label={t(col.title)}>
              {/* h2, not h3: the footer is a top-level region of every page, and
                  h3 here skipped a level directly under the page <h1>. */}
              <h2 className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-white/40">{t(col.title)}</h2>
              <ul className="mt-2 space-y-0.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="inline-block py-1 text-[13px] font-medium text-white/65 transition hover:text-white">
                      {t(l.label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} COURSENO. {t('footer.rights')}</p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-white/30">{locale === 'ar' ? 'مواقعنا' : 'Our sites'}</span>
            <a href="https://piclizer.pages.dev" target="_blank" rel="noopener noreferrer" className="transition hover:text-white">Piclizer</a>
            <a href="https://nemo-live-kora.mohaamedokasha1.workers.dev" target="_blank" rel="noopener noreferrer" className="transition hover:text-white">NEMO كورة</a>
            <a href="https://cinema-elarab.pages.dev" target="_blank" rel="noopener noreferrer" className="transition hover:text-white">سينما العرب</a>
          </div>
          <p>{t('footer.built')}</p>
        </div>
      </div>
    </footer>
  );
}
