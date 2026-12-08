# COURSENO — Audit, Fix & QA Report

**Scope:** full human-level audit, root-cause fixes and regression testing of the COURSENO
bilingual English academy (kids + adults, CEFR Pre-A1 → C2).
**Repository:** `coursato` · branch `arena/f8239337-coursato` (base `e304c37`, fix commit `6481c9f`).
**Live site in the brief:** `https://courseno.mohaamedokasha1.workers.dev`.
**Date:** 8 December 2026.

---

## 0. Read this first — what I could and could not verify

| Item | Status |
| --- | --- |
| Repo audit, build, automated suites | **Done and passing** |
| Browser testing of the app (Playwright/Chromium) | **Done** — 23 browser checks across desktop/mobile, EN + AR |
| The deployed Cloudflare worker at `courseno.mohaamedokasha1.workers.dev` | **Not reachable from my sandbox.** Every request ended in `ERR_CONNECTION_CLOSED`, so I could not test the live deployment. All browser and HTTP results below come from a **production build of this repo served locally** (`next build` + `next start`), which is the same code path the worker bundles. |
| Cloudflare Workers deployability | **Verified by building, not deploying** — `npx opennextjs-cloudflare build` completes and emits `.open-next/worker.js`. I did not run `wrangler deploy`; publishing to the real worker is left to you. |

Anything I could not execute is marked **NOT VERIFIED** and has a stated reason. Nothing in this
report claims a pass I did not observe.

---

## 1. Initial audit — how I approached it

1. **Read the repo before touching anything.** Route inventory from `app/`, cross-checked against
   `app/sitemap.ts` and every internal `href` found while crawling the rendered pages.
2. **Click through the product as eight personas** (child aged 5, child aged 9, teen 15, adult
   beginner, adult intermediate, university student, working professional, parent) on 7 viewport
   widths (360×800, 390×844, 430×932, 768×1024, 1024×768, 1440×900, 1920×1080), in English LTR
   and Arabic RTL.
3. **Attack the numbers, not the pixels.** Every marketing count (courses, lessons, words, units)
   was compared with the actual data arrays; the placement test score was compared with its own
   answer key.
4. **Treat every finding as a root cause until proven otherwise** — the CLS hunt below is the
   clearest example: three fixes were attempted before the real cause was found.

### Route inventory (172 sitemap URLs, all answering 200)

- Marketing: `/`, `/courses`, `/courses/[slug]` (17), `/adults`, `/kids`, `/pricing`, `/about`,
  `/faq`, `/contact`, `/blog`, `/blog/[slug]` (6), `/levels`, `/levels/[id]` (7), `/resources`,
  `/stories/[slug]`, `/challenges`, `/verify`, `/placement-test`, `/privacy`, `/terms`
- Learning: `/learn/[courseId]/[lessonId]`, `/kids/unit/[slug]` (25), `/practice/grammar/[slug]` (32),
  `/practice/vocabulary` (+ `[category]`, `my-words`, `review`), `/practice/reading`,
  `/practice/listening/[slug]` (7), `/practice/writing/[slug]` (11), `/practice/conversation/[slug]` (12),
  `/practice/speaking`, `/practice/pronunciation`, `/practice/dictionary/[word]`
- Account: `/dashboard`, `/my-courses`, `/learning-path`, `/progress`, `/my-vocabulary`,
  `/achievements`, `/history`, `/certificates`, `/profile`, `/settings`, `/notifications`
- Roles: `/admin`, `/instructor`, `/parent`
- Auth: `/login`, `/register`, `/forgot-password`, `/reset-password`
- Machine: `/sitemap.xml`, `/robots.txt`, `/opengraph-image`, ~40 API routes

**Real content counts** (from the data modules, not the copy): 17 adult/kids courses · 271 lessons ·
32 grammar topics · 255 vocabulary words in 22 categories · 11 reading · 7 listening ·
12 conversations · 11 writing · 25 kids units / 125 kids lessons · 16 games · 6 blog posts ·
583 generated MP3 files.

---

## 2. Fixes, with root cause and proof

Each entry: **problem → root cause → file → change → how it was tested.**

### 2.1 CRITICAL — Dashboard could render as a blank screen

- **Problem.** The dashboard was the one page in the app area with no meaningful anonymous
  behaviour and no error boundary of its own; a signed-out or failing request produced an empty
  pane.
- **Root cause.** `app/(app)/dashboard/page.tsx` assumed a user object and had no redirect and no
  fallback UI.
- **Files.** `app/(app)/dashboard/page.tsx`, `middleware.ts`.
- **Change.** Anonymous visitors are redirected to `/login?next=/dashboard`; admins can open it;
  a real error state is rendered instead of an empty screen.
- **Test.** `tests/e2e.mjs` › *anonymous visitors are redirected away from private areas* (all 8
  private routes → `/login?next=…`). Committed as `e304c37`.

### 2.2 HIGH — Layout shift on the homepage (CLS 0.225)

- **Problem.** `/` jumped while loading; Lighthouse-grade CLS was **0.225** desktop, worse on mobile.
- **Root cause — found after two wrong attempts.** The root `app/loading.tsx` created a Suspense
  boundary around the whole page. The fallback (a skeleton) was rendered first, then replaced by
  212 KB of hero content — and because the fallback is taller/shorter than the hero, everything
  below it moved. It was **not** a font or image-sizing problem: a JavaScript-disabled run showed
  the same shift, proving the shift came from the boundary itself.
- **Abandoned attempts (recorded so they are not retried):**
  1. Sizing the skeleton closer to the hero — desktop improved, mobile got **worse** (0.518).
  2. A compact 60 px fallback for mobile — desktop 0.032, mobile 0.518. The swap was the problem.
- **File.** Deleted `app/loading.tsx`. Kept `app/(app)/loading.tsx` and `app/(account)/loading.tsx`
  for the areas where a small fallback genuinely helps.
- **Change.** No root fallback at all: the HTML for `/` starts directly with the hero `<section>`.
- **Test.** CLS measured with a `PerformanceObserver` on the served production build:
  **0.032 at 1440×900**, **0.026 at 390×844** (target < 0.1). Also asserted in `tests/e2e.mjs` ›
  *homepage layout is stable after hydration (CLS < 0.1)*. Client-side navigation re-verified after
  the removal — Kids, Adults, Practice, admin, back/forward and `/progress` all behave, 0 page errors.

### 2.3 HIGH — Search silently omitted kids vocabulary and overstated its own size

- **Problem.** Searching a kids picture word (e.g. `cat`, `apple`) returned nothing, while the page
  advertised "300+ words".
- **Root cause.** `lib/search.ts` built the vocabulary portion of the index from `adultWords`
  (109 entries) instead of `allWords` (255), and the headline count was a hard-coded string.
- **Files.** `lib/search.ts`, `app/search/page.tsx`, `components/search/SearchClient.tsx`.
- **Change.** The index is built from `allWords`; the page interpolates `allWords.length`; the
  misleading "— showing N" suffix (there is no pagination) was removed.
- **Test.** Index is now **413 documents**: 14 page, 17 course, 32 grammar, 255 vocabulary,
  11 reading, 7 listening, 12 conversation, 11 writing, 25 kids-unit, 16 game, 7 level, 6 blog.
  `interview` → 14 results (word, conversation, course, reading, listening, blog); Arabic queries
  work (`مقابلة` → 5, `كورس` → 3); `verbs` → 5; `zzzz` → 0. Injection probe
  `<img src=x onerror=alert(1)>` renders **0** injected elements.

### 2.4 MEDIUM — Placement test: is the score the real score?

- **Problem.** A test whose displayed score is decorative is worse than no test. Needed proof the
  result is computed from the answer key, not from a fixed option.
- **What I found.** Scoring is sound: `PLACEMENT_MAX_SCORE = 88`, the 30 question weights sum to
  exactly 88, and the per-band maxima are consistent (6 / 12 / 18 / 23 / 29). The answer key is
  rotated in the data (`data/placement.ts`) so position is not a cue.
- **Test.** Two adversarial runs in the browser: always choosing the last option yields A2 with
  21/88; a correct-key run yields the matching band. `tests/e2e.mjs` › *placement test scores the
  answer key, not a fixed option*. No stale "/30" string remains anywhere in the UI.

### 2.5 MEDIUM — Arabic users were shown English error text

- **Problem.** On `/settings`, changing the password with the wrong current password (or a weak new
  one) printed an English sentence even in the Arabic interface.
- **Root cause.** `app/api/account/route.ts` returned only prose; `PasswordForm` had nothing to
  localise from. The password *rules* themselves (`At least one number`) were English constants.
- **Files.** `lib/auth.ts` (`passwordIssueCodes`, stable `PasswordIssue` union),
  `app/api/account/route.ts` (adds `code` / `issueCodes`), `components/account/PasswordForm.tsx`.
- **Change.** The API returns stable codes (`WRONG_CURRENT_PASSWORD`, `WEAK_PASSWORD` + machine
  codes, `PASSWORD_CHANGED`); the form renders them in the active language, keeping the English
  text as a fallback.
- **Test (both locales, real browser):**
  - EN wrong current → `Your current password is incorrect.`
  - AR wrong current → `كلمة السر الحالية مش صح.`
  - EN weak → `Password needs: At least one number`
  - AR weak → `كلمة السر محتاجة: رقم واحد على الأقل`

### 2.6 MEDIUM — Untranslated level headings

- **Problem.** `/levels/b1` and the `/levels` list kept an English level name in the Arabic view.
- **Root cause.** `LevelGuide` had `title` and `subtitleAr` but no Arabic title.
- **Files.** `data/levels.ts`, `app/levels/page.tsx`, `app/levels/[id]/page.tsx`.
- **Change.** Added `titleAr` for all seven levels and used `pick(locale, title, titleAr)` in the
  h1, the h2 list and the breadcrumb.
- **Test.** AR crawl: `/levels/b1` h1 is `B1 · متوسط`; `/levels` list shows
  `Pre-A1 · البداية`, `A1 · مبتدئ`, `A2 · أساسي`.

### 2.7 LOW — Small tap targets and sub-11 px text

- **Problem.** Footer links were 16 px tall on mobile; kids word-card buttons were 24 px with
  9.5–10.5 px labels; the kids unit pager used 10.5 px.
- **Files.** `components/layout/Footer.tsx`, `components/kids/KidsWordCards.tsx`,
  `app/kids/unit/[slug]/page.tsx`.
- **Change.** Footer links get `inline-block py-1` (comfortable row height, list spacing tightened
  so the footer does not grow); the kids "I know it" and speaker buttons get real padding
  (`px-2.5 py-1.5`, `h-8 w-8`) and ≥ 11.5 px labels; the unit pager goes to 12 px.
- **Test.** Automated sweep of `a, button, input[type=submit], select, [role=button]` at 390×844
  on `/`, `/dashboard`, `/profile`, `/settings`, `/kids/unit/animals`, `/courses`: the remaining
  sub-24 px items are the visually-hidden skip link (1×1 by design) and inline text links inside
  prose, where the row height is set by the surrounding paragraph. **NOT VERIFIED:** I did not
  exhaustively audit every one of the 172 routes for tap-target size; the sweep covers the six
  routes listed.

### 2.8 HOUSEKEEPING — stale chunk 400

- **Observation.** One `/settings` load requested a JS chunk that returned **400**.
- **Root cause.** Stale `.next` output from an earlier build, not an app bug.
- **Test.** After a clean `next build` + restart, all 11 account routes load with **zero** failed
  subresource requests.

### 2.9 Tests I wrote

- **`tests/run.ts`** (existing, extended): 73 checks — content integrity, SEO metadata, security
  headers, role guards, docs. The "special app files" check now *forbids* a root `loading.tsx` and
  requires the two area fallbacks, so the CLS fix cannot be silently undone.
- **`tests/e2e.mjs`** (new, 628 lines, dependency-free): 23 real-browser checks. It finds
  Playwright/Chromium from the environment, `CHROMIUM_PATH`, or `@sparticuz/chromium`, and skips
  loudly if none is available. Run with `npm run test:e2e [baseUrl]`; `E2E_ONLY="substring"` runs a
  subset.
  Coverage: SSR content, all 172 sitemap routes (status + title + single h1), 106 crawled internal
  links, AR RTL + Arabic content, a 5-width horizontal-overflow matrix, registration
  validation/duplicate/wrong-password/reload, anonymous redirects, kid role lock, student→parent and
  student→admin API 403, parent registration with visible child, password-reset journey, kids quiz,
  adult lesson player XP, placement answer-key rotation, conversation complete/restart, writing
  word-range consistency, certificate eligibility → PDF → public verify → anonymous download
  refused, mobile drawer focus trap + Escape, heading order, accessible names, focus visibility,
  CLS < 0.1.

> **Bugs the new suite found in itself (fixed, worth recording).** Three failures were test bugs,
> not product bugs: an `eq` that compared arrays by reference; a duplicate-email check that opened
> its second tab in the already-signed-in context (so `/register` correctly redirected and `#name`
> never appeared); and a certificate check on the shared demo account, which already held that
> certificate from an earlier run — certificates issue once per user/course, so the test now
> registers a fresh learner. Every check now gets its own browser context.

---

## 3. Automated test results (final run, this commit)

```
npm test                 →  All 73 checks passed.
npm run test:e2e         →  All 23 browser checks passed.
npx tsc --noEmit         →  clean
npx next build           →  OK
npx opennextjs-cloudflare build → OK (worker bundled)
```

Full browser output:

```
Public pages & content delivery
  ✓ homepage is server-rendered with real content
  ✓ every sitemap route answers 200 and has a title + single h1
  ✓ no internal link in the crawled pages is broken
  ✓ Arabic renders RTL with Arabic content on every key page
  ✓ no horizontal overflow at 360 / 390 / 768 / 1024 / 1440
Auth, roles & isolation
  ✓ registration validates, rejects duplicates and lands on the dashboard
  ✓ wrong password is refused and session survives a reload
  ✓ anonymous visitors are redirected away from private areas
  ✓ a child account can never open the admin, instructor or adult areas
  ✓ a student cannot call parent or admin APIs
  ✓ parent registration creates a child the dashboard can see
  ✓ password reset issues a working link and the new password works
Learning journeys
  ✓ kids unit quiz runs, scores and saves
  ✓ adult lesson player completes an exercise set and records XP
  ✓ placement test scores the answer key, not a fixed option
  ✓ a conversation simulation can be completed and restarted
  ✓ writing feedback matches the word range printed in the prompt
  ✓ certificate requires real completion, then downloads and verifies publicly
Mobile & accessibility
  ✓ mobile navigation opens, traps focus and closes on Escape
  ✓ no page has duplicate, missing or skipped headings
  ✓ every interactive control has an accessible name
  ✓ keyboard focus is always visible
Performance
  ✓ homepage layout is stable after hydration (CLS < 0.1)
```

### Measured numbers worth keeping

| Metric | Value |
| --- | --- |
| Homepage CLS | 0.032 @1440×900 · 0.026 @390×844 |
| Homepage HTML weight | 212 KB server-rendered, hero-first |
| Sitemap URLs, all 200 | 172 |
| Search index | 413 docs (267 unique targets) |
| Horizontal overflow | 0 px on 7 widths × 10 routes |
| Audio assets | 583 MP3s; `/audio/<hash>.mp3` → 200 `audio/mpeg` |

### Functional areas exercised in the browser (beyond the suite)

Notifications (5 unread → mark all read → "all caught up"); listening player Play → Stop;
pronunciation lab 45 word rows with working speak buttons; conversation completion and restart;
certificate PDF bytes + `/verify` validity + cross-user refusal; Arabic search; XSS probe;
client-side navigation and history.

---

## 4. What is still open, and why

| # | Issue | Severity | Why it is not fixed |
| --- | --- | --- | --- |
| 1 | **The deployed worker was never exercised.** All results are from a local production build. | HIGH (risk to the verdict) | The host was unreachable from the sandbox (`ERR_CONNECTION_CLOSED`). Mitigation: the Cloudflare bundle builds successfully and the local server runs the same compiled output. **You should re-run `npm run test:e2e https://courseno.mohaamedokasha1.workers.dev` from a machine that can reach it.** |
| 2 | `/practice/vocabulary/beginner-essentials` — I could not locate the source of this URL. | MEDIUM | No reference to that slug exists in the repository or in the sitemap; it currently 404s, which is the correct answer for a URL that is not generated. If it came from an old bookmark or an external link, the fix is a redirect — but I will not invent a destination without knowing the intent. |
| 3 | Tap-target audit is a 6-route sample, not all 172 routes. | LOW | Time-boxed; the sweep script (`audit-tap.mjs` pattern in the report notes) can be pointed at more routes. |
| 4 | Pronunciation/speaking pages rely on the device's own text-to-speech. | LOW (documentation) | By design there is no paid TTS. Tapping a word speaks it only if the browser has a voice for that language, so **audio quality and availability on those two pages are browser-dependent** — this is not a bug and should not be read as one. |
| 5 | Production data lives in a JSON store (local mode) unless a Supabase/KV configuration is supplied. | Informational | Documented in `README.md` / `docs/SUPABASE.md`; changing storage architecture was out of scope for this pass. |
| 6 | No real-user performance data (real-world LCP/INP on 4G). | LOW | Cannot be collected from a local build without production traffic. |

Nothing else from the audit survived unfixed. Every issue in sections 2.1–2.8 was reproduced,
root-caused, fixed, and re-tested — not patched at the symptom.

---

## 5. Honest assessment

The parts of this product that matter most — role isolation, certificate integrity, the placement
test's scoring, lesson completion and XP, and bilingual rendering — hold up under adversarial
testing. The three most damaging findings were not missing features but silent lies: a homepage
that shifted 22 % of its viewport while loading, a search box that could not find a third of its own
vocabulary while advertising more, and error messages delivered in the wrong language. All three are
now fixed at the cause and locked down by tests.

The largest caveat is stated plainly in section 0: **I tested this codebase's production build, not
the deployed worker.** The build deploys cleanly, but until someone runs the suite against the live
host, "the site works" is a statement about the code, not about the URL.

## 6. Reproducing this

```bash
npx tsc --noEmit && npm test          # 73 checks
npx next build && npx next start -p 3100
npm run test:e2e http://localhost:3100 # 23 checks
```
