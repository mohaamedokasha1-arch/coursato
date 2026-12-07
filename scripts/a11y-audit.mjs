#!/usr/bin/env node
/**
 * Accessibility audit against a running server.
 *
 *   npm run build && npm start &
 *   node scripts/a11y-audit.mjs [baseUrl]
 *
 * Checks the failures that actually ship in a hand-built app: unnamed controls,
 * images without alt text, inputs without labels, missing/duplicated <h1>, and a
 * document element without lang/dir. It is deliberately static-HTML only: no
 * browser, no dependencies, no network beyond the server under test.
 *
 * Exit code is 1 if anything is wrong, so it can gate a deploy.
 */
const base = (process.argv[2] ?? 'http://localhost:3000').replace(/\/$/, '');

const PAGES = [
  '/',
  '/about',
  '/adults',
  '/blog',
  '/blog/present-perfect-explained-for-arabic-speakers',
  '/challenges',
  '/contact',
  '/courses',
  '/courses/a2-elementary',
  '/faq',
  '/kids',
  '/kids/games',
  '/kids/games/say-it',
  '/kids/games/memory-cards',
  '/kids/unit/animals',
  '/levels',
  '/levels/a2',
  '/placement-test',
  '/practice',
  '/practice/grammar/present-perfect',
  '/practice/listening/morning-routine',
  '/practice/vocabulary',
  '/practice/writing/formal-email',
  '/pricing',
  '/privacy',
  '/resources',
  '/search',
  '/stories/three-days-in-luxor',
  '/terms',
  '/verify',
];

const problems = [];

function check(url, html, label) {
  const where = `${url}${label ? ` [${label}]` : ''}`;

  // Controls need an accessible name (text content or aria-label/labelledby).
  for (const m of html.matchAll(/<(button|a)\b([^>]*)>([\s\S]*?)<\/\1>/g)) {
    const [, tag, attrs, inner] = m;
    if (/aria-label=|aria-labelledby=|title=/.test(attrs)) continue;
    const text = inner.replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, ' ').trim();
    if (!text && !/role="img"|aria-hidden="true"/.test(inner)) problems.push(`${where}: <${tag}> without an accessible name`);
  }

  // Images need alt text.
  for (const m of html.matchAll(/<img\b([^>]*)>/g)) {
    if (!/alt=/.test(m[1])) problems.push(`${where}: <img> without alt`);
  }

  // Inputs need an accessible name: an explicit <label for>, a wrapping <label>
  // (implicit labelling — valid and common for checkboxes), or aria-label.
  for (const m of html.matchAll(/<input\b([^>]*)>/g)) {
    const a = m[1];
    const index = m.index ?? 0;
    if (/type="hidden"/.test(a) || /aria-label=|aria-labelledby=/.test(a)) continue;
    const id = /id="([^"]+)"/.exec(a)?.[1];
    if (id && html.includes(`for="${id}"`)) continue;
    // Implicit label: the nearest <label> opens after the previous </label> and
    // closes after this input.
    const before = html.lastIndexOf('<label', index);
    const after = html.lastIndexOf('</label>', index);
    const closesAfter = html.indexOf('</label>', index);
    if (before > after && closesAfter > index) continue;
    problems.push(`${where}: input#${id ?? '?'} has no label`);
  }

  // Exactly one h1 per page.
  const h1 = (html.match(/<h1\b/g) ?? []).length;
  if (h1 !== 1) problems.push(`${where}: ${h1} <h1> element(s)`);

  // Document language and direction.
  const htmlTag = /<html\b([^>]*)>/.exec(html)?.[1] ?? '';
  if (!/\blang=/.test(htmlTag)) problems.push(`${where}: <html> missing lang`);
  if (!/\bdir=/.test(htmlTag)) problems.push(`${where}: <html> missing dir`);
}

for (const path of PAGES) {
  let res;
  try {
    res = await fetch(base + path, { redirect: 'manual' });
  } catch (err) {
    problems.push(`${path}: could not fetch (${err.code ?? err.message})`);
    continue;
  }
  if (res.status !== 200) {
    problems.push(`${path}: HTTP ${res.status} (expected 200)`);
    continue;
  }
  const html = await res.text();
  check(path, html, 'en');

  // Re-check the Arabic shell: RTL must not break the document element.
  const ar = await fetch(base + path, { headers: { Cookie: 'courseno_locale=ar' }, redirect: 'manual' });
  if (ar.status === 200) {
    const arHtml = await ar.text();
    if (!/<html[^>]*dir="rtl"/.test(arHtml)) problems.push(`${path} [ar]: <html> is not dir="rtl"`);
    check(path, arHtml, 'ar');
  }
}

console.log(`Scanned ${PAGES.length} pages in English and Arabic at ${base}`);
if (problems.length) {
  // Deduplicate: the same missing alt can appear twice (en + ar) for one widget.
  const unique = [...new Set(problems)];
  console.log(`\n${unique.length} problem(s):`);
  for (const p of unique) console.log(`  ✗ ${p}`);
  process.exit(1);
}
console.log('No accessibility problems found.');
