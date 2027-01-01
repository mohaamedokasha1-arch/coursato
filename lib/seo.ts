import type { Metadata } from 'next';

export function siteUrl() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  return raw.replace(/\/$/, '');
}

export function pageMeta(opts: {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
  type?: 'website' | 'article';
}): Metadata {
  const url = `${siteUrl()}${opts.path}`;
  const image = opts.image ?? `${siteUrl()}/opengraph-image`;
  return {
    title: opts.title,
    description: opts.description,
    alternates: {
      canonical: url,
      languages: {
        en: `${siteUrl()}/en${opts.path === '/' ? '' : opts.path}`,
        ar: `${siteUrl()}/ar${opts.path === '/' ? '' : opts.path}`,
        'x-default': url,
      },
    },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url,
      type: opts.type ?? 'website',
      siteName: 'COURSENO',
      images: [{ url: image, width: 1200, height: 630, alt: opts.title }],
      locale: 'en_GB',
      alternateLocale: ['ar_EG'],
    },
    twitter: { card: 'summary_large_image', title: opts.title, description: opts.description, images: [image] },
    robots: opts.noIndex ? { index: false, follow: false } : { index: true, follow: true },
  };
}

export function courseJsonLd(c: { title: string; description: string; slug: string; level: string; hours: number }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: c.title,
    description: c.description,
    url: `${siteUrl()}/courses/${c.slug}`,
    provider: { '@type': 'EducationalOrganization', name: 'COURSENO', url: siteUrl() },
    educationalLevel: c.level.toUpperCase(),
    inLanguage: ['en', 'ar'],
    isAccessibleForFree: true,
    timeRequired: `PT${Math.max(1, Math.round(c.hours))}H`,
  };
}

export function orgJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'COURSENO',
    alternateName: 'كورسينو',
    url: siteUrl(),
    slogan: 'Learn More. Speak Better. Go Further.',
    description: 'A bilingual English learning academy for kids, teens and adults, covering CEFR levels Pre-A1 to C2.',
    logo: `${siteUrl()}/icon.svg`,
    areaServed: ['EG', 'Worldwide'],
    knowsLanguage: ['en', 'ar'],
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${siteUrl()}${it.path}`,
    })),
  };
}
