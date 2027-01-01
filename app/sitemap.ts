import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/seo';
import { courses, courseLessons } from '@/data/courses';
import { grammarTopics } from '@/data/grammar';
import { readingMaterials } from '@/data/reading';
import { listeningTracks } from '@/data/listening';
import { conversationScenarios } from '@/data/conversations';
import { writingTasks } from '@/data/writing';
import { kidsUnits } from '@/data/kids-units';
import { games } from '@/data/games';
import { levelGuides } from '@/data/levels';
import { blogPosts } from '@/data/blog';
import { STAGES, SUBJECTS, unitsFor } from '@/lib/curriculum';

const base = siteUrl();

// Fixed sitemap date. Bump this when the public content actually changes.
// (A per-request timestamp made every URL look modified on every fetch,
// so Google ignored lastmod entirely.)
const LAST_MODIFIED = new Date('2026-12-08T00:00:00.000Z');

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string, priority: number, freq: MetadataRoute.Sitemap[number]['changeFrequency'] = 'weekly') => ({
    url: `${base}${path}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: freq,
    priority,
  });

  return [
    // Lessons — open samples for visitors and crawlers
    ...courses.flatMap((c) =>
      courseLessons(c).map(({ lesson }) => url(`/learn/${c.id}/${lesson.id}`, 0.5, 'monthly')),
    ),
    // School curriculum: stage → grade → subject → lesson
    url('/curriculum', 0.95, 'weekly'),
    ...STAGES.map((st) => url(`/curriculum/${st.id}`, 0.85, 'weekly')),
    ...STAGES.flatMap((st) =>
      st.grades.flatMap((g) => [
        url(`/curriculum/${st.id}/${g.id}`, 0.8, 'weekly'),
        ...SUBJECTS.flatMap((sub) => {
          const units = unitsFor(g.id, sub.id);
          if (!units.length) return [];
          return [
            url(`/curriculum/${st.id}/${g.id}/${sub.id}`, 0.7, 'weekly'),
            ...units.flatMap((u) =>
              u.lessons.map((l) => url(`/curriculum/${st.id}/${g.id}/${sub.id}/${l.id}`, 0.6, 'monthly')),
            ),
          ];
        }),
      ]),
    ),
    // Core public pages
    url('/', 1, 'daily'),
    url('/courses', 0.95, 'daily'),
    url('/practice', 0.95, 'weekly'),
    url('/kids', 0.9, 'weekly'),
    url('/levels', 0.85, 'monthly'),
    url('/adults', 0.8, 'monthly'),
    url('/about', 0.6, 'monthly'),
    url('/pricing', 0.7, 'monthly'),
    url('/faq', 0.6, 'monthly'),
    url('/blog', 0.7, 'weekly'),
    url('/resources', 0.7, 'monthly'),
    url('/challenges', 0.6, 'weekly'),
    url('/placement-test', 0.85, 'monthly'),
    url('/verify', 0.5, 'monthly'),
    url('/contact', 0.4, 'yearly'),
    url('/privacy', 0.2, 'yearly'),
    url('/terms', 0.2, 'yearly'),
    url('/register', 0.5, 'yearly'),

    // Catalogue
    ...courses.map((c) => url(`/courses/${c.slug}`, 0.8)),

    // Academies
    url('/practice/grammar', 0.8),
    url('/practice/vocabulary', 0.8),
    url('/practice/reading', 0.8),
    url('/practice/listening', 0.8),
    url('/practice/writing', 0.75),
    url('/practice/speaking', 0.75),
    url('/practice/pronunciation', 0.7),
    url('/practice/conversation', 0.8),

    // Content
    ...grammarTopics.map((t) => url(`/practice/grammar/${t.slug}`, 0.7)),
    ...readingMaterials.map((r) => url(`/stories/${r.slug}`, 0.65)),
    ...listeningTracks.map((t) => url(`/practice/listening/${t.slug}`, 0.6)),
    ...conversationScenarios.map((c) => url(`/practice/conversation/${c.slug}`, 0.6)),
    ...writingTasks.map((w) => url(`/practice/writing/${w.slug}`, 0.6)),
    ...levelGuides.map((l) => url(`/levels/${l.id}`, 0.7, 'monthly')),

    // Kids
    ...kidsUnits.map((u) => url(`/kids/unit/${u.slug}`, 0.6)),
    url('/kids/games', 0.6),
    ...games.map((g) => url(`/kids/games/${g.slug}`, 0.5)),

    // Blog
    ...blogPosts.map((p) => url(`/blog/${p.slug}`, 0.6, 'monthly')),
  ];
}
