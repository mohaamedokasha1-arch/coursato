import { NextResponse } from 'next/server';
import { searchDocs } from '@/lib/search';

/**
 * Search endpoint.
 *
 * The corpus (255 words, 32 grammar topics, 17 courses, 25 kids units …) used to
 * be imported straight into the client component, which shipped ~98 kB of
 * curriculum data to every visitor of /search. Moving the index behind this route
 * cuts the page to the size of its UI while keeping ranking in one place.
 *
 * Stateless and cacheable, so no session is required.
 */
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = (searchParams.get('q') ?? '').slice(0, 120);
  const limit = Math.min(Math.max(Number(searchParams.get('limit')) || 60, 1), 200);

  const hits = searchDocs(q, limit);

  return NextResponse.json(
    {
      query: q,
      total: hits.length,
      hits: hits.map(({ id, kind, title, titleAr, note, noteAr, href, level }) => ({
        id,
        kind,
        title,
        titleAr,
        note,
        noteAr,
        href,
        level,
      })),
    },
    {
      headers: {
        // Same results for the same query; cache briefly at the edge.
        'Cache-Control': 'public, max-age=60, s-maxage=300, stale-while-revalidate=600',
      },
    },
  );
}
