import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/seo';

/**
 * App-authenticated areas (/dashboard, /admin, /parent, /instructor, /learn,
 * /profile, /settings …) are intentionally absent: they redirect anonymous
 * crawlers, so listing them would only create soft 404s.
 */
export default function robots(): MetadataRoute.Robots {
  const base = siteUrl();
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/',
          '/dashboard',
          '/my-courses',
          '/learning-path',
          '/progress',
          '/my-vocabulary',
          '/achievements',
          '/history',
          '/history/',
          '/certificates',
          '/certificates/',
          '/profile',
          '/settings',
          '/notifications',
          '/learn/',
          '/parent',
          '/instructor',
          '/admin',
          '/search',
          '/login',
          '/forgot-password',
          '/reset-password',
        ],
      },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
