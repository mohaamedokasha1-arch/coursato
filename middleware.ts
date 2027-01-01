import { NextResponse, type NextRequest } from 'next/server';
import { SESSION_COOKIE, homeForRole, readEdgeSession } from '@/lib/session-edge';

const LOCALE_COOKIE = 'courseno_locale';

/**
 * Route protection at the edge.
 *
 * Why this exists in addition to the guards inside each page: in the App Router a
 * `redirect()` thrown *after* a Server Component has started streaming cannot be
 * turned into a real 307. The client receives a 200 with an inlined
 * `NEXT_REDIRECT` and navigates from JS. That is unacceptable for role boundaries
 * — a non-admin should never receive the admin shell at all, and a crawler should
 * never index a private page as a 200.
 *
 * Running the same decision here, before the render starts, gives a genuine
 * 307/302 with no private HTML on the wire. The page-level guards stay as
 * defence in depth (they also look up the database; middleware only trusts its own
 * signature).
 *
 * This file must stay dependency-free: no `node:*`, no database imports.
 */

/** Adult learner areas that require a signed-in session. */
const PRIVATE = [
  '/dashboard',
  '/my-courses',
  '/learning-path',
  '/progress',
  '/my-vocabulary',
  '/achievements',
  '/history',
  '/certificates',
  '/profile',
  '/settings',
  '/notifications',
];

/** Every route here requires a session of some kind. Lessons are deliberately
 *  NOT here: every lesson is open to visitors as a public sample so the site has
 *  real content for people and for search engines. Progress still needs a
 *  session, and the page shows a join prompt instead of saving anything. */
const SESSION_REQUIRED = [...PRIVATE];

/** Children must not reach the adult learner area, but their own lessons stay
 *  open — hence two lists rather than one. */
const ADULTS_ONLY = [...PRIVATE];

/** Role-locked areas. Checked in order, first match wins. */
const ROLE_LOCKED: { prefix: string; allow: string[] }[] = [
  { prefix: '/admin', allow: ['admin'] },
  { prefix: '/instructor', allow: ['instructor', 'admin'] },
  { prefix: '/parent', allow: ['parent', 'admin'] },
];

const AUTH_PAGES = ['/login', '/register', '/forgot-password', '/reset-password'];

const matches = (pathname: string, prefix: string) => pathname === prefix || pathname.startsWith(`${prefix}/`);

export async function middleware(req: NextRequest) {
  const { search } = req.nextUrl;

  // 0. Real per-language URLs: /ar/... and /en/... carry the locale, set the
  //    cookie and rewrite to the same page without the prefix. That gives Google
  //    two crawlable URLs per page (with hreflang) instead of a cookie-only
  //    preference it can never see.
  const prefixed = req.nextUrl.pathname.match(/^\/(ar|en)(?=\/|$)(.*)$/);
  const locale = prefixed ? (prefixed[1] as 'ar' | 'en') : null;
  const pathname = prefixed ? prefixed[2] || '/' : req.nextUrl.pathname;

  const pass = () => {
    if (!locale) return NextResponse.next();
    const url = req.nextUrl.clone();
    url.pathname = pathname;
    const res = NextResponse.rewrite(url);
    res.cookies.set(LOCALE_COOKIE, locale, { path: '/', maxAge: 31536000, sameSite: 'lax' });
    return res;
  };
  const token = req.cookies.get(SESSION_COOKIE)?.value;
  const session = await readEdgeSession(token);

  // 1. Signed-in users have no business on the login/register screens.
  if (AUTH_PAGES.some((p) => matches(pathname, p)) && session) {
    const url = req.nextUrl.clone();
    url.pathname = homeForRole(session.role, session.aud);
    url.search = '';
    return NextResponse.redirect(url, 307);
  }

  const isPrivate = PRIVATE.some((p) => matches(pathname, p));
  const isAdultsOnly = ADULTS_ONLY.some((p) => matches(pathname, p));
  const needsSession = SESSION_REQUIRED.some((p) => matches(pathname, p));
  const lock = ROLE_LOCKED.find((l) => matches(pathname, l.prefix));

  // Public area and no role lock → nothing to guard.
  if (!needsSession && !lock) return pass();

  // 2. Anonymous visitors go to login and are returned here afterwards.
  if (!session) {
    const url = req.nextUrl.clone();
    url.pathname = '/login';
    url.search = '';
    url.searchParams.set('next', `${pathname}${search}`);
    return NextResponse.redirect(url, 307);
  }

  // 3. Children never enter the adult learner area (no dashboard of their own,
  //    no adult courses, history or certificates). Their own lessons stay open.
  if (isAdultsOnly && session.aud === 'kids') {
    const url = req.nextUrl.clone();
    url.pathname = '/kids';
    url.search = '';
    return NextResponse.redirect(url, 307);
  }

  // 4. Wrong role → send them to their own home, never to the page they asked for.
  if (lock && !lock.allow.includes(session.role)) {
    const url = req.nextUrl.clone();
    url.pathname = homeForRole(session.role, session.aud);
    url.search = '';
    return NextResponse.redirect(url, 307);
  }

  return pass();
}

export const config = {
  /*
   * Run on everything except static assets, images, the OG image (it renders a PNG
   * and must not be redirected), and API routes (they return JSON 401/403; a 307 to
   * an HTML login page would break `fetch` callers).
   */
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|icon.svg|opengraph-image|.*\\.(?:png|jpg|jpeg|svg|webp|ico|txt|xml)$).*)'],
};
