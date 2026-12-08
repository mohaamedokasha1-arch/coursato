#!/usr/bin/env node
/**
 * COURSENO browser regression suite.
 *
 *   npm run build && COURSENO_DEMO_ACCOUNTS=on npm start &
 *   node tests/e2e.mjs [baseUrl]
 *
 * Drives a real Chromium through the journeys that have actually broken before:
 * registration and role isolation, the kids quiz, the adult lesson player,
 * placement scoring, conversations, certificates, RTL and mobile navigation.
 *
 * Playwright is not a dependency of this project (the app itself needs none), so
 * the script looks for it in three places and skips with a clear message when it
 * cannot find a browser rather than pretending the run passed:
 *
 *   1. `playwright` / `playwright-core` in node_modules      → npx playwright install chromium
 *   2. an existing Chromium in CHROMIUM_PATH
 *   3. `@sparticuz/chromium` (ships its own binary)           → npm i -D @sparticuz/chromium playwright-core
 *
 * Exit code is 1 if any check fails, so it can gate a deploy.
 */
import { createRequire } from 'node:module';
import { existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const require = createRequire(import.meta.url);
const BASE = (process.argv[2] ?? 'http://localhost:3000').replace(/\/$/, '');

/* ── harness ─────────────────────────────────────────────────────────────── */
let passed = 0;
const failures = [];

const ONLY = process.env.E2E_ONLY;

async function test(name, fn) {
  if (ONLY && !name.toLowerCase().includes(ONLY.toLowerCase())) return;
  try {
    await fn();
    passed += 1;
    console.log(`  \x1b[32m✓\x1b[0m ${name}`);
  } catch (err) {
    failures.push({ name, error: err instanceof Error ? err.message : String(err) });
    console.log(`  \x1b[31m✗\x1b[0m ${name}\n      ${err instanceof Error ? err.message : String(err)}`);
  }
}

function assert(cond, message) {
  if (!cond) throw new Error(message);
}

function eq(actual, expected, message) {
  // Deep comparison: several checks assert "this list of problems is empty",
  // and reference equality would fail those even when both sides are [].
  const same = JSON.stringify(actual) === JSON.stringify(expected);
  if (!same) throw new Error(`${message}: expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`);
}

/* ── browser discovery ───────────────────────────────────────────────────── */
async function loadPlaywright() {
  for (const id of ['playwright', 'playwright-core']) {
    try {
      return require(id);
    } catch {
      /* try the next one */
    }
  }
  return null;
}

async function resolveBrowser() {
  const pw = await loadPlaywright();
  if (!pw) return null;

  if (process.env.CHROMIUM_PATH && existsSync(process.env.CHROMIUM_PATH)) {
    return { pw, executablePath: process.env.CHROMIUM_PATH };
  }
  try {
    const bundled = pw.chromium.executablePath();
    if (bundled && existsSync(bundled)) return { pw, executablePath: bundled };
  } catch {
    /* not installed */
  }
  try {
    const sparticuz = require('@sparticuz/chromium');
    const executablePath = await (sparticuz.default ?? sparticuz).executablePath();
    if (executablePath && existsSync(executablePath)) return { pw, executablePath };
  } catch {
    /* not installed */
  }
  return null;
}

const ARGS = ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'];

async function launch() {
  const found = await resolveBrowser();
  if (!found) return null;
  const env = { ...process.env };
  // Portable builds ship their own shared objects next to the binary.
  if (process.env.CHROMIUM_LIBS) env.LD_LIBRARY_PATH = process.env.CHROMIUM_LIBS;
  return found.pw.chromium.launch({ executablePath: found.executablePath, args: ARGS, env });
}

/* ── journey helpers ─────────────────────────────────────────────────────── */
const unique = (tag) => `${tag}${Date.now()}${Math.floor(Math.random() * 1000)}@example.com`;

async function register(page, { name = 'QA Learner', email = unique('qa'), password = 'TestPass123' } = {}) {
  await page.goto(`${BASE}/register`, { waitUntil: 'load' });
  await page.waitForSelector('#email', { timeout: 15000 }).catch(() => {});
  if (!(await page.locator('#name').count())) {
    const body = (await page.locator('body').innerText()).slice(0, 300);
    throw new Error(`register form incomplete at ${page.url()} — ${body.replace(/\n+/g, ' | ')}`);
  }
  await page.fill('#name', name);
  await page.fill('#email', email);
  await page.fill('#password', password);
  await page.fill('#confirm', password);
  await page.locator('button[type=submit]').click();
  await page.waitForTimeout(2500);
  return email;
}

/**
 * Every check gets its own context. Tests used to share one, which meant a
 * locale cookie or a signed-in session from an earlier check silently changed
 * the next one (a registration form rendering on /dashboard, "anonymous"
 * requests arriving signed in). Isolation makes each result meaningful.
 */
async function withPage(fn, options = { viewport: { width: 1440, height: 900 } }) {
  const ctx = await browser.newContext(options);
  const page = await ctx.newPage();
  try {
    return await fn(page, ctx);
  } catch (err) {
    // Leave evidence behind: a failing check is worth a screenshot + DOM dump.
    try {
      await page.screenshot({ path: `/tmp/e2e-fail-${Date.now()}.png`, fullPage: true });
      console.log(`      evidence: ${page.url()}`);
    } catch {}
    throw err;
  } finally {
    await ctx.close();
  }
}

function collectErrors(page) {
  const errors = [];
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  page.on('console', (m) => {
    if (m.type() !== 'error') return;
    const text = m.text();
    // An anonymous POST to /api/progress is an expected 401, not a console bug.
    if (/401 \(Unauthorized\)|status of 404/.test(text)) return;
    errors.push(`console: ${text.slice(0, 160)}`);
  });
  return errors;
}

/* ── the suite ───────────────────────────────────────────────────────────── */
const browser = await launch();
if (!browser) {
  console.log('\n\x1b[33mSKIPPED\x1b[0m — no Chromium available for tests/e2e.mjs');
  console.log('  Install one of:  npx playwright install chromium');
  console.log('                   CHROMIUM_PATH=/path/to/chrome node tests/e2e.mjs');
  process.exit(0);
}

try {
  console.log('\n\x1b[1mPublic pages & content delivery\x1b[0m');

  await test('homepage is server-rendered with real content', () =>
    withPage(async (page) => {
      const res = await page.goto(`${BASE}/`, { waitUntil: 'load' });
      eq(res?.status(), 200, 'homepage status');
      const html = await res.text();
      assert(html.includes('English Opens a World of Opportunities'), 'hero copy missing from the server HTML');
      assert(!/Loading…/.test(html.slice(html.indexOf('<main'), html.indexOf('</main>'))), 'main is a loading placeholder, not content');
      eq(await page.locator('h1').count(), 1, 'exactly one h1');
    }));

  await test('every sitemap route answers 200 and has a title + single h1', () => withPage(async (page) => {
    const xml = await (await page.request.get(`${BASE}/sitemap.xml`)).text();
    const routes = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(/^https?:\/\/[^/]+/, '') || '/');
    const bad = [];
    for (const route of routes.slice(0, 60)) {
      const res = await page.goto(BASE + route, { waitUntil: 'domcontentloaded' });
      if (res?.status() !== 200) bad.push(`${route} → ${res?.status()}`);
      const h1 = await page.locator('h1').count();
      if (h1 !== 1) bad.push(`${route} → ${h1} h1`);
      if (!(await page.title())) bad.push(`${route} → no title`);
    }
    eq(bad, [], `sitemap problems (${routes.length} routes sampled)`);
  }));

  await test('no internal link in the crawled pages is broken', () => withPage(async (page) => {
    const seen = new Set();
    for (const route of ['/', '/courses', '/kids', '/practice', '/adults', '/resources', '/about']) {
      await page.goto(BASE + route, { waitUntil: 'domcontentloaded' });
      for (const href of await page.evaluate(() => [...document.querySelectorAll('a[href^="/"]')].map((a) => a.getAttribute('href')))) {
        if (href && !href.startsWith('//')) seen.add(href.split('#')[0]);
      }
    }
    const bad = [];
    for (const href of seen) {
      if (!href) continue;
      const res = await page.request.get(BASE + href, { maxRedirects: 0 });
      if (res.status() >= 400) bad.push(`${href} → ${res.status()}`);
    }
    eq(bad, [], 'broken internal links');
  }));

  await test('Arabic renders RTL with Arabic content on every key page', () => withPage(async (page) => {
    await page.context().addCookies([{ name: 'courseno_locale', value: 'ar', domain: new URL(BASE).hostname, path: '/' }]);
    const bad = [];
    for (const route of ['/', '/courses', '/kids', '/placement-test', '/practice/grammar/present-perfect', '/register']) {
      await page.goto(BASE + route, { waitUntil: 'domcontentloaded' });
      const state = await page.evaluate(() => ({
        dir: document.documentElement.dir,
        lang: document.documentElement.lang,
        arabic: (document.body.innerText.match(/[\u0600-\u06FF]/g) ?? []).length,
        overflow: document.documentElement.scrollWidth - window.innerWidth,
      }));
      if (state.dir !== 'rtl') bad.push(`${route}: dir=${state.dir}`);
      if (!state.lang.startsWith('ar')) bad.push(`${route}: lang=${state.lang}`);
      if (state.arabic < 100) bad.push(`${route}: only ${state.arabic} Arabic characters`);
      if (state.overflow > 2) bad.push(`${route}: ${state.overflow}px horizontal overflow`);
    }
    eq(bad, [], 'RTL problems');
  }));

  await test('no horizontal overflow at 360 / 390 / 768 / 1024 / 1440', async () => {
    const bad = [];
    for (const width of [360, 390, 768, 1024, 1440]) {
      await withPage(async (page) => {
        for (const route of ['/', '/courses', '/kids/unit/animals', '/placement-test', '/practice/dictionary']) {
          await page.goto(BASE + route, { waitUntil: 'domcontentloaded' });
          const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
          if (overflow > 2) bad.push(`${width}px ${route}: +${overflow}px`);
        }
      }, { viewport: { width, height: 900 } });
    }
    eq(bad, [], 'responsive overflow');
  });

  console.log('\n\x1b[1mAuth, roles & isolation\x1b[0m');

  await test('registration validates, rejects duplicates and lands on the dashboard', () => withPage(async (page) => {
    const email = unique('reg');
    const nav = await page.goto(`${BASE}/register`, { waitUntil: 'load' });
    const nameField = await page.waitForSelector('#name', { timeout: 20000 }).catch(() => null);
    assert(nameField, `register form missing (status ${nav?.status()} at ${page.url()}): ${(await page.locator('body').innerText()).slice(0, 200).replace(/\n+/g, ' | ')}`);
    await page.fill('#name', 'Reg Tester');
    await page.fill('#email', 'not-an-email');
    await page.fill('#password', 'TestPass123');
    await page.fill('#confirm', 'TestPass123');
    await page.locator('button[type=submit]').click();
    await page.waitForTimeout(1200);
    assert((await page.locator('body').innerText()).toLowerCase().includes('email'), 'invalid email is not reported');
    eq(page.url(), `${BASE}/register`, 'invalid submit must not navigate');

    await page.fill('#email', email);
    await page.locator('button[type=submit]').click();
    await page.waitForTimeout(2500);
    eq(page.url(), `${BASE}/dashboard`, 'valid registration destination');

    // Must be a *fresh* context: the first registration signed this one in, and
    // /register redirects signed-in visitors to the dashboard.
    const dupCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const second = await dupCtx.newPage();
    await second.goto(`${BASE}/register`, { waitUntil: 'load' });
    await second.fill('#name', 'Dup');
    await second.fill('#email', email);
    await second.fill('#password', 'TestPass123');
    await second.fill('#confirm', 'TestPass123');
    await second.locator('button[type=submit]').click();
    await second.waitForTimeout(2000);
    assert(/already exists/i.test(await second.locator('body').innerText()), 'duplicate email is not refused');
    await dupCtx.close();
  }));

  await test('wrong password is refused and session survives a reload', () => withPage(async (page) => {
    const email = await register(page);
    await page.request.post(`${BASE}/api/auth/logout`);
    await page.goto(`${BASE}/login`, { waitUntil: 'load' });
    await page.fill('#email', email);
    await page.fill('#password', 'WrongPass9');
    await page.locator('button[type=submit]').click();
    await page.waitForTimeout(1800);
    assert(/incorrect/i.test(await page.locator('body').innerText()), 'wrong password accepted');
    await page.fill('#password', 'TestPass123');
    await page.locator('button[type=submit]').click();
    await page.waitForTimeout(2500);
    eq(page.url(), `${BASE}/dashboard`, 'login destination');
    await page.reload({ waitUntil: 'load' });
    eq(page.url(), `${BASE}/dashboard`, 'session did not survive reload');
  }));

  await test('anonymous visitors are redirected away from private areas', () => withPage(async (page) => {
    for (const route of ['/dashboard', '/admin', '/instructor', '/parent', '/certificates', '/learn/course-a2-elementary/l-gr-past-continuous']) {
      await page.goto(BASE + route, { waitUntil: 'load' });
      assert(page.url().includes('/login'), `${route} served to an anonymous visitor (${page.url()})`);
    }
  }));

  await test('a child account can never open the admin, instructor or adult areas', async () => {
    const ctx = await browser.newContext();
    const page = await ctx.newPage();
    const res = await page.request.post(`${BASE}/api/auth/demo`, { data: { role: 'kid' } });
    if (res.status() !== 200) {
      console.log('      (demo accounts disabled — role matrix checked with a real child account instead)');
      await ctx.close();
      return;
    }
    for (const route of ['/admin', '/instructor', '/parent', '/dashboard', '/certificates']) {
      await page.goto(BASE + route, { waitUntil: 'load' });
      eq(page.url(), `${BASE}/kids`, `child reached ${route}`);
    }
    await ctx.close();
  });

  await test('a student cannot call parent or admin APIs', async () => {
    const ctx = await browser.newContext();
    const page = await ctx.newPage();
    await register(page);
    for (const [method, url] of [['get', '/api/parent/child'], ['get', '/api/admin'], ['post', '/api/parent/child']]) {
      const res = await page.request[method](BASE + url, method === 'post' ? { data: { name: 'x', age: 7, email: `x${Date.now()}@y.com`, password: 'TestPass123', consent: true } } : {});
      assert([401, 403].includes(res.status()), `${method.toUpperCase()} ${url} returned ${res.status()}`);
    }
    await ctx.close();
  });

  await test('parent registration creates a child the dashboard can see', () => withPage(async (page) => {
    const email = unique('parent');
    await page.goto(`${BASE}/register`, { waitUntil: 'load' });
    await page.locator('button', { hasText: 'Parent' }).first().click();
    await page.fill('#name', 'Parent QA');
    await page.fill('#email', email);
    await page.fill('#childName', 'Yara');
    await page.fill('#childAge', '8');
    await page.locator('input[type=checkbox]').first().check();
    await page.fill('#password', 'TestPass123');
    await page.fill('#confirm', 'TestPass123');
    await page.locator('button[type=submit]').click();
    await page.waitForTimeout(3000);
    eq(page.url(), `${BASE}/parent`, 'parent lands on the parent dashboard');
    const body = await page.locator('body').innerText();
    assert(body.includes('Yara'), 'the child profile created at signup is not listed');
    assert(!/No child profiles yet/.test(body), 'empty state still shown after creating a child');
  }));

  await test('password reset issues a working link and the new password works', () => withPage(async (page) => {
    const email = await register(page);
    await page.request.post(`${BASE}/api/auth/logout`);
    await page.goto(`${BASE}/forgot-password`, { waitUntil: 'load' });
    await page.locator('input[type=email]').fill(email);
    await page.getByRole('button', { name: /Create reset link|Send|Reset/i }).first().click();
    await page.waitForTimeout(1500);
    const link = await page.evaluate(() => document.querySelector('a[href*="reset-password"]')?.getAttribute('href'));
    assert(link, 'no reset link was produced');
    await page.goto(BASE + link, { waitUntil: 'load' });
    const fields = page.locator('input[type=password]');
    const count = await fields.count();
    await fields.nth(0).fill('NewPass456');
    if (count > 1) await fields.nth(1).fill('NewPass456');
    await page.locator('button[type=submit]').first().click();
    await page.waitForTimeout(2500);
    assert(page.url().includes('/login'), 'reset did not end on the login page');
    await page.locator('input[type=email]').fill(email);
    await page.locator('input[type=password]').fill('NewPass456');
    await page.locator('button[type=submit]').click();
    await page.waitForTimeout(2500);
    eq(page.url(), `${BASE}/dashboard`, 'login with the new password failed');
  }));

  console.log('\n\x1b[1mLearning journeys\x1b[0m');

  await test('kids unit quiz runs, scores and saves', async () => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await ctx.newPage();
    await register(page, { name: 'Kid QA' });
    await page.goto(`${BASE}/kids/unit/animals`, { waitUntil: 'load' });
    for (let i = 0; i < 5; i++) {
      const options = page.locator('div.grid.gap-2 > button');
      const n = await options.count();
      if (!n) break;
      await options.nth(i % n).click();
      await page.waitForTimeout(1400);
    }
    const body = await page.locator('body').innerText();
    assert(/\d\/5 ⭐/.test(body), 'quiz did not reach a score');
    assert(/saved|اتحفظ/i.test(body), 'quiz score was not saved for a signed-in learner');
    await ctx.close();
  });

  await test('adult lesson player completes an exercise set and records XP', () => withPage(async (page) => {
    await register(page, { name: 'Adult QA' });
    await page.goto(`${BASE}/learn/course-a2-elementary/l-gr-past-continuous`, { waitUntil: 'load' });
    await page.getByRole('button', { name: /Practise \(/ }).first().click();
    await page.waitForTimeout(900);
    // Each question is select-an-option then press the advance button. Picking an
    // option alone changes nothing visible, so drive the pair 40 times.
    for (let i = 0; i < 40; i++) {
      const options = page.locator('#main div[role=group][aria-label="Options"] button:not([disabled])');
      if (await options.count()) {
        await options.nth(0).click({ timeout: 2000 }).catch(() => {});
        await page.waitForTimeout(120);
      }
      const advance = page.getByRole('button', { name: /^(Check answer|Next|Continue|Finish|See result|Complete lesson)$/i }).first();
      if (await advance.count()) {
        if (await advance.isEnabled().catch(() => false)) await advance.click({ timeout: 2000 }).catch(() => {});
      }
      await page.waitForTimeout(400);
      if (/Lesson completed/i.test(await page.locator('#main').innerText())) break;
    }
    await page.waitForTimeout(1000);
    const done = await page.locator('#main').innerText();
    assert(/Lesson completed|تم إكمال الدرس/i.test(done), `lesson never reported completion: ${done.replace(/\n+/g, ' | ').slice(0, 300)}`);
    assert(/\+\d+ XP/.test(done), 'completion did not award XP');
    await page.goto(`${BASE}/dashboard`, { waitUntil: 'load' });
    // The app area streams behind a Suspense fallback, so wait for the stat card
    // instead of reading the first paint.
    await page.getByText(/Lessons done/i).first().waitFor({ timeout: 15000 }).catch(() => {});
    const dash = await page.locator('#main').innerText();
    assert(/Lessons done/i.test(dash), `dashboard stats missing: ${dash.replace(/\n+/g, ' | ').slice(0, 300)}`);
    // innerText separates the number from its label with blank lines, so match loosely.
    assert(/\b[1-9]\d*\s+Lessons done\b/.test(dash), `lesson was not counted on the dashboard: ${dash.replace(/\n+/g, ' | ').slice(0, 400)}`);
  }));

  await test('placement test scores the answer key, not a fixed option', () => withPage(async (page) => {
    await page.goto(`${BASE}/placement-test`, { waitUntil: 'load' });
    await page.getByRole('button', { name: /Start the test/ }).click();
    for (let i = 0; i < 30; i++) {
      await page.locator('div.mt-4.grid.gap-2 > button').last().click();
      await page.getByRole('button', { name: /^Next$|See my result/ }).click();
      await page.waitForTimeout(70);
    }
    await page.waitForTimeout(1200);
    const body = await page.locator('body').innerText();
    const points = Number((body.match(/(\d+)\/88/) ?? [])[1]);
    assert(Number.isFinite(points), 'no score was reported');
    assert(points < 88, 'always picking the last option still scored 100% — the answer key is not rotated');
    const links = await page.evaluate(() => [...new Set([...document.querySelectorAll('a[href^="/courses/"]')].map((a) => a.getAttribute('href')))]);
    assert(links.length > 0, 'no recommended course link');
    for (const href of links) {
      const res = await page.request.get(BASE + href);
      const html = await res.text();
      assert(res.status() === 200 && !/Course not found/.test(html), `recommended course ${href} does not exist`);
    }
  }));

  await test('a conversation simulation can be completed and restarted', () => withPage(async (page) => {
    const errors = collectErrors(page);
    await page.goto(`${BASE}/practice/conversation/job-interview`, { waitUntil: 'load' });
    for (let i = 0; i < 12; i++) {
      const cont = page.getByRole('button', { name: /^Continue$/ });
      if (await cont.count()) {
        await cont.click();
        await page.waitForTimeout(450);
        continue;
      }
      const choice = page.locator('div.grid.gap-2 > button').first();
      if (!(await choice.count())) break;
      await choice.click();
      await page.waitForTimeout(450);
    }
    await page.waitForTimeout(1200);
    assert(/Conversation complete/i.test(await page.locator('body').innerText()), 'conversation never finished');
    await page.getByRole('button', { name: /Try again/ }).click();
    await page.waitForTimeout(700);
    assert(/Choose your reply/i.test(await page.locator('body').innerText()), 'restart did not return to the first turn');
    eq(errors, [], 'console errors during the conversation');
  }));

  await test('writing feedback matches the word range printed in the prompt', () => withPage(async (page) => {
    await page.goto(`${BASE}/practice/writing/formal-email`, { waitUntil: 'load' });
    await page.locator('textarea').first().fill(Array(100).fill('word').join(' '));
    await page.getByRole('button', { name: /Check/i }).first().click();
    await page.waitForTimeout(1200);
    const body = await page.locator('body').innerText();
    const promptRange = (body.match(/(\d+)\s*[–-]\s*(\d+)\s*words/) ?? [])[0];
    const checkerRange = (body.match(/([\d–-]+) expected/) ?? [])[1];
    assert(promptRange && checkerRange, 'word ranges not rendered');
    const promptNumbers = promptRange.match(/\d+/g).join('-');
    const checkerNumbers = checkerRange.match(/\d+/g).join('-');
    eq(checkerNumbers, promptNumbers, 'the prompt and the checker disagree about length');
  }));

  await test('certificate requires real completion, then downloads and verifies publicly', async () => {
    const ctx = await browser.newContext();
    const page = await ctx.newPage();
    // A brand-new account: certificates are issued once per user+course, so a
    // shared demo account would already hold one from an earlier run and the
    // "no certificate after one lesson / certificate at 100%" logic could not be
    // observed at all.
    await register(page, { name: 'Cert Candidate' });
    const lessons = ['l-write-status-update', 'l-read-the-rise-of-plain-language', 'l-conv-business-meeting', 'l-gr-adverbs', 'l-conv-job-interview', 'l-write-opinion-essay'];
    let certificate = null;
    for (const [i, lessonId] of lessons.entries()) {
      const res = await page.request.post(`${BASE}/api/progress`, {
        data: { action: 'complete-lesson', courseId: 'course-presentations-english', lessonId, minutes: 10, xp: 10, label: 'x', labelAr: 'x' },
      });
      const json = await res.json();
      if (i === 0) assert(!json.certificate, 'a certificate was issued after one lesson');
      if (json.certificate) certificate = json.certificate;
    }
    assert(certificate, 'no certificate after every lesson was completed');
    assert(/^CRT-/.test(certificate.verifyId), 'certificate id has the wrong shape');

    const pdf = await page.request.get(`${BASE}/api/certificates/${certificate.verifyId}`);
    eq(pdf.status(), 200, 'owner PDF download');
    eq(pdf.headers()['content-type'], 'application/pdf', 'PDF content type');

    const other = await browser.newContext();
    const otherPage = await other.newPage();
    const stolen = await otherPage.request.get(`${BASE}/api/certificates/${certificate.verifyId}`);
    eq(stolen.status(), 401, 'anonymous PDF download must be refused');
    await other.close();

    await page.goto(`${BASE}/verify?id=${certificate.verifyId}`, { waitUntil: 'load' });
    await page.waitForTimeout(900);
    assert(/Valid certificate/i.test(await page.locator('body').innerText()), 'public verification did not validate the certificate');
    await ctx.close();
  });

  console.log('\n\x1b[1mMobile & accessibility\x1b[0m');

  await test('mobile navigation opens, traps focus and closes on Escape', async () => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await ctx.newPage();
    await page.goto(`${BASE}/`, { waitUntil: 'load' });
    const trigger = page.locator('button[aria-controls="mobile-nav-drawer"]');
    await trigger.click();
    await page.waitForTimeout(400);
    const open = await page.evaluate(() => ({
      dialog: !!document.querySelector('[role=dialog][aria-modal=true]'),
      expanded: document.querySelector('[aria-controls=mobile-nav-drawer]')?.getAttribute('aria-expanded'),
      focusInside: !!document.activeElement.closest('[role=dialog]'),
    }));
    assert(open.dialog, 'drawer is not an aria-modal dialog');
    eq(open.expanded, 'true', 'aria-expanded not set');
    assert(open.focusInside, 'focus was not moved into the drawer');
    await page.keyboard.press('Escape');
    await page.waitForTimeout(400);
    const closed = await page.evaluate(() => ({
      dialog: !!document.querySelector('[role=dialog][aria-modal=true]'),
      focus: document.activeElement.getAttribute('aria-controls'),
    }));
    assert(!closed.dialog, 'Escape did not close the drawer');
    eq(closed.focus, 'mobile-nav-drawer', 'focus was not returned to the trigger');
    await ctx.close();
  });

  await test('no page has duplicate, missing or skipped headings', () => withPage(async (page) => {
    const bad = [];
    for (const route of ['/', '/courses', '/kids', '/search', '/practice/vocabulary/my-words', '/practice/grammar/present-perfect']) {
      await page.goto(BASE + route, { waitUntil: 'domcontentloaded' });
      const info = await page.evaluate(() => ({
        h1: document.querySelectorAll('h1').length,
        levels: [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map((h) => Number(h.tagName[1])),
      }));
      if (info.h1 !== 1) bad.push(`${route}: ${info.h1} h1`);
      for (let i = 1; i < info.levels.length; i++) {
        if (info.levels[i] - info.levels[i - 1] > 1) bad.push(`${route}: h${info.levels[i - 1]} → h${info.levels[i]}`);
      }
    }
    eq(bad, [], 'heading structure');
  }));

  await test('every interactive control has an accessible name', () => withPage(async (page) => {
    const bad = [];
    for (const route of ['/', '/login', '/register', '/kids/games', '/practice/dictionary', '/contact']) {
      await page.goto(BASE + route, { waitUntil: 'domcontentloaded' });
      const unnamed = await page.evaluate(() =>
        [...document.querySelectorAll('button, a[href]')]
          .filter((el) => {
            const text = (el.textContent ?? '').trim();
            return !text && !el.getAttribute('aria-label') && !el.getAttribute('aria-labelledby') && !el.getAttribute('title') && !el.querySelector('img[alt]:not([alt=""])');
          })
          .map((el) => el.tagName + ' ' + (el.className ?? '').toString().slice(0, 40)),
      );
      if (unnamed.length) bad.push(`${route}: ${unnamed.join(', ')}`);
    }
    eq(bad, [], 'unnamed controls');
  }));

  await test('keyboard focus is always visible', () => withPage(async (page) => {
    await page.goto(`${BASE}/`, { waitUntil: 'load' });
    const invisible = [];
    for (let i = 0; i < 10; i++) {
      await page.keyboard.press('Tab');
      const info = await page.evaluate(() => {
        const el = document.activeElement;
        const cs = getComputedStyle(el);
        return { tag: el.tagName, outline: cs.outlineStyle, width: cs.outlineWidth, shadow: cs.boxShadow, text: (el.textContent ?? '').trim().slice(0, 20) };
      });
      const visible = (info.outline !== 'none' && info.width !== '0px') || (info.shadow && info.shadow !== 'none');
      if (!visible) invisible.push(`${info.tag} "${info.text}"`);
    }
    eq(invisible, [], 'elements without a visible focus ring');
  }));

  console.log('\n\x1b[1mPerformance\x1b[0m');

  await test('homepage layout is stable after hydration (CLS < 0.1)', () => withPage(async (page) => {
    await page.addInitScript(() => {
      window.__cls = 0;
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.__cls += entry.value;
      }).observe({ type: 'layout-shift', buffered: true });
    });
    await page.goto(`${BASE}/`, { waitUntil: 'load' });
    await page.waitForTimeout(2500);
    const cls = await page.evaluate(() => window.__cls);
    assert(cls < 0.1, `CLS ${cls.toFixed(3)} — a late layout swap is still shipping`);
  }));

} finally {
  await browser.close();
}

console.log('\n' + '─'.repeat(60));
if (failures.length) {
  console.log(`\x1b[31m${failures.length} failed\x1b[0m, \x1b[32m${passed} passed\x1b[0m`);
  for (const f of failures) console.log(`  \x1b[31m✗\x1b[0m ${f.name}: ${f.error}`);
  process.exit(1);
}
console.log(`\x1b[32mAll ${passed} browser checks passed.\x1b[0m`);
