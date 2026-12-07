# Supabase (optional cloud storage)

COURSENO runs with **zero configuration**. Out of the box it persists everything to
`./.data/courseno.json` on the machine that runs the app, and the header shows a yellow
"local demo mode" strip so nobody is misled about where their data lives.

Connecting Supabase switches that same storage layer to Postgres. Nothing in the UI or
the API routes changes — `lib/db/local.ts` exposes `storageMode()` and the query helpers in
`lib/db/queries.ts` are the only place that knows which backend is live.

---

## 1. Create the project

1. Create a project at [supabase.com](https://supabase.com) (free tier is enough).
2. Wait for the database to finish provisioning.
3. Copy three values from **Project Settings → API**:
   - `Project URL`
   - `anon public` key
   - `service_role` key (server-only — never expose this to the browser)

## 2. Run the schema

Open **SQL Editor → New query**, paste the whole of [`database/schema.sql`](../database/schema.sql)
and run it. It is idempotent: re-running it will not drop data.

The script creates:

| Group | Tables |
| --- | --- |
| Identity | `users` (with `guardian_id` for child profiles) |
| Catalogue | `courses` (JSONB modules, `built_in` flag) |
| Learning | `enrollments`, `lesson_progress`, `quiz_attempts`, `vocab_progress`, `activity`, `user_achievements`, `certificates`, `placement_results`, `daily_missions` |
| Family | `child_goals` |
| Operations | `contact_messages`, `site_settings`, `blog_posts` |

Plus helper functions (`can_read_learner`, `is_staff`, `is_admin`), integrity triggers
(quiz score bounds, admin-account guard, `updated_at`) and two reporting views
(`admin_daily_activity`, `course_completion`).

## 3. Environment variables

Add to `.env.local` (never commit it — it is already git-ignored):

```bash
NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOi...
```

Restart the dev server. The yellow storage strip disappears because
`storageMode()` now returns `'cloud'`.

> **Why both keys?** The anon key is safe to ship to a browser and is protected by the RLS
> policies in the schema. The service-role key bypasses RLS and is used **only** by API
> routes on the server, after the session has been verified. One leaked anon key gets an
> attacker nothing beyond the published catalogue.

## 4. Seed the demo content

The seed lives in `lib/db/seed.ts` and is written against the local store, so the simplest
path to a populated cloud instance is:

1. Run the app locally with Supabase configured (the seed runs on first boot).
2. Confirm the demo accounts exist in **Table Editor → users**.

Demo accounts (password `Courseno123`):

| Role | Email | Lands on |
| --- | --- | --- |
| Student | `student@courseno.app` | `/dashboard` |
| Kid | `youssef@courseno.app` | `/kids` |
| Kid | `malak@courseno.app` | `/kids` |
| Parent | `parent@courseno.app` | `/parent` |
| Instructor | `instructor@courseno.app` | `/instructor` |
| Admin | `admin@courseno.app` | `/admin` |

Or POST `/api/auth/demo` with `{"role":"admin"}` to sign in without a password. Demo sign-in is
**disabled in production builds** (`demoAuthAllowed()` in `lib/auth.ts`) unless you opt in
explicitly with `COURSENO_DEMO_ACCOUNTS=on`.

## 5. How RLS is applied

Supabase's PostgREST connection has no idea which of our users is calling, because
COURSENO uses its own session cookie rather than Supabase Auth. API routes therefore set a
per-request session variable before querying:

```sql
select set_config('app.user_id', 'user_student_sara', true);  -- true = transaction-local
```

Policies then read it via `current_setting('app.user_id', true)`. If it is unset, every
policy evaluates to `false` — a missing session is a closed door, not an open one.

| Table | Read | Write |
| --- | --- | --- |
| `users` | self, guardian → own children, staff → all | self (role immutable), admin → all |
| `courses` | published, or staff | admin only |
| `lesson_progress`, `quiz_attempts`, `vocab_progress`, `activity`, `enrollments`, `user_achievements`, `placement_results`, `daily_missions` | self, guardian → children, staff | insert only as yourself |
| `certificates` | owner, guardian, staff (public verification goes through `/api/verify`) | admin |
| `notifications` | recipient only | recipient (mark read) |
| `child_goals` | guardian, admin | guardian, admin |
| `contact_messages` | admin | any visitor (insert) |
| `site_settings` | everyone | admin |
| `blog_posts` | published, or admin | admin |

The API route layer re-checks the role on every mutating request (`requireAdmin()` in
`app/api/admin/route.ts` is the pattern), so RLS is a second line of defence rather than the
only one.

## 6. Verifying the policies actually work

Run these in the SQL editor, which uses the service role and therefore proves nothing.
To test RLS, use the **anon key** from a script:

```bash
curl "$SUPABASE_URL/rest/v1/lesson_progress?select=*" \
  -H "apikey: $ANON_KEY" -H "Authorization: Bearer $ANON_KEY"
# → []  (no session variable set → policy false)
```

Then, from a server route that has verified the session, the same query with
`set_config('app.user_id', …)` returns only that learner's rows.

Automated checks live in `tests/schema.test.ts` (structural: every learner table has RLS
enabled, every policy references `app.user_id`, no policy uses `using (true)` on a private
table).

## 7. Migration notes

- **Storage mode is decided at boot.** Changing env vars requires a restart.
- **Switching local ↔ cloud does not migrate data.** Export
  `.data/courseno.json` if you need to move it; the shapes match the table columns.
- **Deleting a user** cascades to every learner table, so a GDPR-style deletion is a single
  `delete from users where id = …` — but the app intentionally routes that through the admin
  console with a confirmation step.
- **Backups**: on the free tier, rely on Supabase's daily backups; for anything real, enable
  PITR in **Settings → Database**.

## 8. Troubleshooting

| Symptom | Cause | Fix |
| --- | --- | --- |
| Yellow storage strip still visible | env vars not read | restart `npm run dev` |
| `permission denied for table users` | query ran without `app.user_id` | call `set_config` inside the same transaction |
| `new row violates row-level security` on register | inserting a user before the session exists | registration uses the service role, which is correct |
| Duplicate `verify_id` | certificate already issued | `/api/certificates` returns the existing row instead of minting a second one |
