# COURSENO · كورسينو

**Learn More. Speak Better. Go Further.**

**Live site:** https://courseno.mohaamedokasha1.workers.dev

A bilingual (English + Arabic) English-learning academy for kids, teens and adults, covering CEFR
Pre-A1 → C2. Built with Next.js 15 App Router, React 19, TypeScript (strict) and Tailwind.
Learners can start from zero onboarding: no paid APIs, no analytics, no ads, and no external
services required.

```
npm install
npm run dev          # http://localhost:3000
```

That is the whole setup. On first request the app seeds a local JSON database with the full
curriculum and six demo accounts, and shows a yellow strip explaining that data is on this
server, not in the cloud.

---

## What is actually in here

| Area | What it does |
| --- | --- |
| **Courses** | 17 courses (Pre-A1 course, A1–C2 levels, 9 specialist courses such as Interviews, Business, Programming, Customer Service, Academic English) with 4 modules each and real lesson content. |
| **Lesson player** | Unified renderer for grammar, reading, listening, writing, conversation and vocabulary lessons, with completion recorded to `/api/progress`. |
| **Grammar Academy** | 32 topics: rule set, worked examples, common mistakes with corrections, and a quiz — every explanation in English *and* Arabic. |
| **Vocabulary** | 255 words with IPA, syllables, example sentences, categories, spaced-repetition review, dictionary pages and flashcards. |
| **Reading / Listening** | 11 readings with parallel Arabic text and comprehension questions; 7 listening tracks with transcripts and dictation. |
| **Search** | One box over the whole corpus — courses, grammar, words, readings, listening, conversations, games, levels, posts — answered by `/api/search` so the index never ships to the browser. |
| **Writing Studio** | 12 tasks (emails, essays, CV, reports) with a transparent rule-based report: length, sentences, capitals, punctuation, required phrases. It says on the page that it grades structure, not ideas. |
| **Speaking & Pronunciation** | Branching conversation simulations with written coaching per choice, plus a pronunciation lab using device speech synthesis, syllable breakdown, IPA and a self-assessment rubric. |
| **Placement test** | 30 weighted questions → CEFR estimate, skill breakdown (grammar / vocabulary / reading / listening) and a recommended course. Labelled an estimate, not a certificate. |
| **Kids** | 25 units × 5 lessons, 16 games on 16 engines (including a speaking game that needs no microphone), COCO the owl, no ads, no messaging, guardian-created profiles only. |
| **Progress & gamification** | XP with 10 level thresholds, streaks, 12 achievements, daily missions, activity history, weekly goals. |
| **Certificates** | Auto-issued at 100% course completion. Real PDF (pdf-lib), unique verification ID, public `/verify` lookup, owner-only download. |
| **Roles** | Student, parent (children + weekly goals + safety), instructor (courses, learners, quiz averages), admin (people, courses, messages, announcements, settings). Every mutation is re-checked server-side. |

## Demo accounts

Password for all: **`Courseno123`**

| Role | Email | Lands on |
| --- | --- | --- |
| Student | `student@courseno.app` | `/dashboard` |
| Kid | `youssef@courseno.app` · `malak@courseno.app` | `/kids` |
| Parent | `parent@courseno.app` | `/parent` |
| Instructor | `instructor@courseno.app` | `/instructor` |
| Admin | `admin@courseno.app` | `/admin` |

The login page has one-click buttons for each role (`POST /api/auth/demo`). Demo sign-in is
**disabled in production builds**; set `COURSENO_DEMO_ACCOUNTS=on` to re-enable it on a
staging box.

## Architecture

```
app/                 routes (App Router)
  (app)/             student area — dashboard, courses, progress, vocabulary, certificates
  (account)/         profile, settings, notifications
  api/               auth, progress, enroll, placement, missions, notifications,
                     parent/child, contact, admin, verify, certificates, account
  kids/              hub, units, games
  practice/          grammar, vocabulary, reading, listening, writing, speaking,
                     pronunciation, conversation, dictionary
components/          UI; `ui.tsx` holds Badge/ProgressBar/Stat/PageHeader/Toast/…
data/                curriculum as typed TS (courses, grammar, vocabulary, kids units,
                     readings, listening, conversations, writing, games, levels, blog)
lib/                 auth, db (local + queries), i18n, search, seo, pdf, utils
database/schema.sql  optional Postgres schema + RLS
docs/SUPABASE.md     how to switch storage backends
tests/run.ts         67-check content, security and SEO suite
middleware.ts        edge guard: real 307s for /admin, /instructor, /parent,
                     the adult learner area, and the auth screens
```

### Storage

Two modes, selected at boot by `lib/db/local.ts → storageMode()`:

- **local** (default) — `./.data/courseno.json`, single-process async mutex. Zero config.
- **cloud** — Supabase/Postgres when `NEXT_PUBLIC_SUPABASE_URL` and keys are present.
  Schema, RLS policies, triggers and reporting views live in
  [`database/schema.sql`](database/schema.sql); setup in [`docs/SUPABASE.md`](docs/SUPABASE.md).

Only `lib/db/queries.ts` knows which backend is live. UI, API routes and types are identical
in both modes.

### Auth

Own session system: scrypt password hashes with per-user salt, constant-time comparison, and a
signed HttpOnly `SameSite=Lax` cookie. The same token is verified twice, on purpose:
`middleware.ts` (Edge, Web Crypto) rejects a wrong role with a real 307 *before* any HTML is
streamed, and every page/route handler re-checks against the database. The page-level check
alone is not enough — a `redirect()` thrown after streaming starts arrives as a `200` with an
inlined `NEXT_REDIRECT`, which would hand a non-admin the admin shell and let crawlers index
private pages. Children never get an email/password of their own — a guardian creates the
profile after explicit consent, and the child sees no messaging, no public profile and no ads.

## Commands

```bash
npm run dev         # dev server on 0.0.0.0:3000
npm run build       # production build (prerenders 32 grammar, 11 stories, 24 vocab, 12 writing pages)
npm start           # serve the production build
npm run typecheck   # tsc --noEmit
npm test            # 64 content/security/SEO checks, no network needed
npm run lint        # next lint
```

`npm test` is the one to run before shipping. It fails on duplicate ids, dangling word or
topic references, answer keys missing from their options, unshuffled quiz UIs, missing
Arabic translations, non-RLS tables in the Supabase schema, missing metadata, a sitemap
that leaks private routes, middleware that stops guarding a role boundary, and links in
content that point at 404s. It caught seven real bugs in this build:

1. a duplicate lesson id inside the A2 course (progress keys would collide),
2. two grammar topics with English text in an Arabic field,
3. an unencodable `✓` that made every certificate download return 500,
4. a contact-form topic/enum mismatch that rejected five of six topics,
5. the danger zone posting a placeholder email that the API always refused,
6. role guards streaming a `200` + client-side redirect instead of a real 307,
7. children reaching the adult learner area through the same streaming gap.

## Design tokens

Navy / royal / sky / sun / coral / grape / mint on `ink` neutrals; `shadows.card|lift|pop|kids`.
CEFR order is `pre-a1 → c2`; XP thresholds `[0,100,250,500,900,1500,2300,3400,4800,6500]`.
Display font Plus Jakarta Sans, Arabic Cairo, kids Baloo 2 — all self-hosted via
`@fontsource`, so the app renders identically without network access.

Brand lines: **EN** "Learn More. Speak Better. Go Further." · **AR** "اتعلم أكتر، اتكلم بثقة، وحقق طموحك."

## Honesty rules baked into the product

- Placement results are labelled **estimates**, because nothing here assesses speaking.
- Writing feedback reports structure and explicitly **does not judge ideas**.
- Pronunciation is **not auto-scored**; it ships model audio and a self-assessment rubric.
- Certificates certify **course completion** and say so on the PDF.
- The storage banner states where data lives instead of implying "cloud".
- The pricing page separates **what is free today** from **what is only planned**.

## Deploying

Any Node host that can run `next start` (Vercel, Fly, a VPS, Docker). Set:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain      # canonical URLs, sitemap, OG, certificate links
COURSENO_DEMO_ACCOUNTS=off                    # keep demo logins off in production
# optional: NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY / SUPABASE_SERVICE_ROLE_KEY
```

Sitemap and robots are generated (`/sitemap.xml`, `/robots.txt`); the social card is rendered
at `/opengraph-image` (1200×630) from a bundled font, so it works on an air-gapped host.

The local JSON store is **not** suitable for multi-instance deployments — switch to Supabase
(or any Postgres via the same query layer) before scaling horizontally.

## Licence

Course content, COCO the owl and the COURSENO name are the project's own. Personal study is
free; republishing, resale or training commercial models on the content is not.
