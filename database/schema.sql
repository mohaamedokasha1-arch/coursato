-- ═══════════════════════════════════════════════════════════════════════════
-- COURSENO — Supabase / Postgres schema + Row Level Security
-- Run this once in the Supabase SQL editor (or `supabase db push`).
--
-- Design notes
--  • The app works with zero configuration on local JSON storage
--    (lib/db/local.ts). This schema is the *optional* cloud backend that
--    lib/db/local.ts selects when SUPABASE_* env vars are present.
--  • Authentication stays in the app's own session system (lib/auth.ts,
--    scrypt password hashes, HttpOnly cookie). Supabase Auth is deliberately
--    NOT used: children never hold their own credentials and RLS policies key
--    off the application user id, not auth.uid().
--  • Every table that holds learner data is readable only by its owner, by the
--    guardian who created the child profile, or by an instructor/admin who
--    needs it for teaching. Writes go through the API routes, which re-check
--    the role server-side; RLS is the second line of defence.
-- ═══════════════════════════════════════════════════════════════════════════

create extension if not exists "pgcrypto";

-- ─── Enums ────────────────────────────────────────────────────────────────
do $$ begin
  create type user_role as enum ('student', 'parent', 'instructor', 'admin');
exception when duplicate_object then null; end $$;

do $$ begin
  create type cefr_level as enum ('pre-a1', 'a1', 'a2', 'b1', 'b2', 'c1', 'c2');
exception when duplicate_object then null; end $$;

do $$ begin
  create type audience as enum ('kids', 'adults');
exception when duplicate_object then null; end $$;

-- ─── Identity ─────────────────────────────────────────────────────────────
create table if not exists users (
  id            text primary key,
  name          text        not null check (char_length(name) between 2 and 80),
  email         text        not null unique check (position('@' in email) > 1),
  password_hash text        not null,
  role          user_role   not null default 'student',
  avatar_color  text        not null default 'royal',
  age_group     text,
  level         cefr_level  not null default 'a1',
  guardian_id   text        references users(id) on delete cascade,
  bio           text,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  -- A child profile must belong to a guardian; non-children must not.
  constraint child_needs_guardian check (
    (guardian_id is null) or (role = 'student')
  ),
  constraint no_self_guardian check (guardian_id is distinct from id)
);
create index if not exists users_guardian_idx on users (guardian_id);
create index if not exists users_role_idx on users (role);

-- ─── Catalogue ────────────────────────────────────────────────────────────
create table if not exists courses (
  id             text primary key,
  slug           text        not null unique,
  title          text        not null,
  title_ar       text        not null,
  level          cefr_level  not null,
  audience       audience    not null,
  emoji          text        not null default '📘',
  tagline        text        not null,
  tagline_ar     text        not null,
  description    text        not null,
  description_ar text        not null,
  objectives     jsonb       not null default '[]'::jsonb,
  objectives_ar  jsonb       not null default '[]'::jsonb,
  modules        jsonb       not null default '[]'::jsonb,
  hours          numeric(4,1) not null default 1,
  certifies      boolean     not null default false,
  prerequisite   text,
  published      boolean     not null default false,
  built_in       boolean     not null default false,  -- seed courses cannot be deleted
  featured       boolean     not null default false,
  instructor_id  text        references users(id) on delete set null,
  updated_at     timestamptz not null default now()
);
create index if not exists courses_published_idx on courses (published, audience);
create index if not exists courses_instructor_idx on courses (instructor_id);

-- ─── Learner records ──────────────────────────────────────────────────────
create table if not exists enrollments (
  id         uuid primary key default gen_random_uuid(),
  user_id    text        not null references users(id) on delete cascade,
  course_id  text        not null references courses(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, course_id)
);
create index if not exists enrollments_user_idx on enrollments (user_id);

create table if not exists lesson_progress (
  id           uuid primary key default gen_random_uuid(),
  user_id      text        not null references users(id) on delete cascade,
  course_id    text        not null references courses(id) on delete cascade,
  lesson_id    text        not null,
  completed_at timestamptz not null default now(),
  minutes      integer     not null default 0 check (minutes between 0 and 600),
  xp           integer     not null default 0 check (xp between 0 and 1000),
  score        integer,
  total        integer,
  label        text        not null default '',
  label_ar     text        not null default '',
  unique (user_id, course_id, lesson_id)
);
create index if not exists lesson_progress_user_idx on lesson_progress (user_id, completed_at desc);

create table if not exists quiz_attempts (
  id         uuid primary key default gen_random_uuid(),
  user_id    text        not null references users(id) on delete cascade,
  kind       text        not null check (kind in ('grammar','lesson','kids-unit','placement','reading','listening','vocab','game','conversation','challenge')),
  ref_id     text        not null,
  score      integer     not null check (score >= 0),
  total      integer     not null check (total > 0),
  at         timestamptz not null default now(),
  constraint score_within_total check (score <= total)
);
create index if not exists quiz_attempts_user_idx on quiz_attempts (user_id, at desc);

create table if not exists vocab_progress (
  id         uuid primary key default gen_random_uuid(),
  user_id    text        not null references users(id) on delete cascade,
  word_id    text        not null,
  status     text        not null check (status in ('learning','known')),
  reviews    integer     not null default 0,
  next_due   date        not null default current_date,
  last_seen  timestamptz not null default now(),
  unique (user_id, word_id)
);
create index if not exists vocab_due_idx on vocab_progress (user_id, next_due);

create table if not exists activity (
  id       uuid primary key default gen_random_uuid(),
  user_id  text        not null references users(id) on delete cascade,
  type     text        not null,
  label    text        not null,
  label_ar text        not null,
  xp       integer     not null default 0 check (xp between 0 and 500),
  minutes  integer     not null default 0 check (minutes between 0 and 300),
  href     text,
  at       timestamptz not null default now()
);
create index if not exists activity_user_idx on activity (user_id, at desc);
create index if not exists activity_at_idx on activity (at desc);

create table if not exists user_achievements (
  user_id        text        not null references users(id) on delete cascade,
  achievement_id text        not null,
  at             timestamptz not null default now(),
  primary key (user_id, achievement_id)
);

create table if not exists certificates (
  id           text primary key,
  verify_id    text        not null unique,
  user_id      text        not null references users(id) on delete cascade,
  course_id    text        not null references courses(id) on delete cascade,
  course_title text        not null,
  student_name text        not null,
  level        cefr_level  not null,
  issued_at    timestamptz not null default now(),
  revoked      boolean     not null default false,
  unique (user_id, course_id)         -- one certificate per course per learner
);
create index if not exists certificates_verify_idx on certificates (verify_id);

create table if not exists notifications (
  id      uuid primary key default gen_random_uuid(),
  user_id text        not null references users(id) on delete cascade,
  title   text        not null,
  title_ar text       not null,
  body    text        not null default '',
  body_ar text        not null default '',
  href    text,
  read    boolean     not null default false,
  at      timestamptz not null default now()
);
create index if not exists notifications_user_idx on notifications (user_id, at desc);

create table if not exists placement_results (
  id      uuid primary key default gen_random_uuid(),
  user_id text        not null references users(id) on delete cascade,
  level   cefr_level  not null,
  score   integer     not null,
  total   integer     not null,
  at      timestamptz not null default now()
);

create table if not exists child_goals (
  child_id       text primary key references users(id) on delete cascade,
  weekly_minutes integer not null check (weekly_minutes between 10 and 1000),
  updated_at     timestamptz not null default now(),
  updated_by     text references users(id) on delete set null
);

create table if not exists daily_missions (
  user_id  text        not null references users(id) on delete cascade,
  date     date        not null,
  key      text        not null,
  progress integer     not null default 0,
  target   integer     not null check (target > 0),
  xp       integer     not null default 0,
  claimed  boolean     not null default false,
  primary key (user_id, date, key)
);

-- ─── Operations ───────────────────────────────────────────────────────────
create table if not exists contact_messages (
  id      uuid primary key default gen_random_uuid(),
  name    text        not null check (char_length(name) between 2 and 80),
  email   text        not null,
  topic   text        not null default 'general',
  message text        not null check (char_length(message) between 10 and 2000),
  handled boolean     not null default false,
  at      timestamptz not null default now()
);
create index if not exists contact_handled_idx on contact_messages (handled, at desc);

create table if not exists site_settings (
  id              integer primary key default 1 check (id = 1),
  site_name       text    not null default 'COURSENO',
  support_email   text    not null default 'hello@courseno.example',
  maintenance     boolean not null default false,
  announcement    text,
  pricing_note    text,
  updated_at      timestamptz not null default now()
);
insert into site_settings (id) values (1) on conflict (id) do nothing;

create table if not exists blog_posts (
  id           text primary key,
  slug         text        not null unique,
  title        text        not null,
  title_ar     text        not null,
  excerpt      text        not null,
  excerpt_ar   text        not null,
  body         text        not null,
  body_ar      text        not null,
  topic        text        not null,
  author       text        not null,
  read_minutes integer     not null default 5,
  published_at timestamptz not null default now(),
  published    boolean     not null default true
);

-- ═══════════════════════════════════════════════════════════════════════════
-- Helper functions — SECURITY DEFINER so policies can read the users table
-- without needing a policy on users that would recurse.
-- ═══════════════════════════════════════════════════════════════════════════
create or replace function app_role(uid text) returns user_role
language sql stable security definer set search_path = public as $$
  select role from users where id = uid;
$$;

create or replace function is_staff(uid text) returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select role in ('instructor','admin') from users where id = uid), false);
$$;

create or replace function is_admin(uid text) returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select role = 'admin' from users where id = uid), false);
$$;

/** True when `viewer` may read `subject`'s learning records. */
create or replace function can_read_learner(viewer text, subject text) returns boolean
language sql stable security definer set search_path = public as $$
  select viewer = subject
      or is_staff(viewer)
      or exists (select 1 from users c where c.id = subject and c.guardian_id = viewer);
$$;

-- ═══════════════════════════════════════════════════════════════════════════
-- Row Level Security
--
-- The API layer connects with the service role key (which bypasses RLS) and is
-- responsible for authentication. These policies protect against a leaked
-- anon key: even with it, a client can only read public catalogue data and
-- (via the app's own session bridge) its own rows.
-- ═══════════════════════════════════════════════════════════════════════════
alter table users              enable row level security;
alter table courses            enable row level security;
alter table enrollments        enable row level security;
alter table lesson_progress    enable row level security;
alter table quiz_attempts      enable row level security;
alter table vocab_progress     enable row level security;
alter table activity           enable row level security;
alter table user_achievements  enable row level security;
alter table certificates       enable row level security;
alter table notifications      enable row level security;
alter table placement_results  enable row level security;
alter table child_goals        enable row level security;
alter table daily_missions     enable row level security;
alter table contact_messages   enable row level security;
alter table site_settings      enable row level security;
alter table blog_posts         enable row level security;

-- users: a person reads their own row, a guardian reads their children, staff read all.
drop policy if exists users_read on users;
create policy users_read on users for select
  using (can_read_learner(current_setting('app.user_id', true), id));

drop policy if exists users_update_self on users;
create policy users_update_self on users for update
  using (current_setting('app.user_id', true) = id)
  with check (current_setting('app.user_id', true) = id and role = (select role from users where id = current_setting('app.user_id', true)));

-- courses: everything published is public; staff see drafts; only admins write.
drop policy if exists courses_public_read on courses;
create policy courses_public_read on courses for select using (published or is_staff(current_setting('app.user_id', true)));

drop policy if exists courses_admin_write on courses;
create policy courses_admin_write on courses for all
  using (is_admin(current_setting('app.user_id', true)))
  with check (is_admin(current_setting('app.user_id', true)));

-- Generic owner policies for per-learner tables.
do $$
declare t text;
begin
  foreach t in array array['enrollments','lesson_progress','quiz_attempts','vocab_progress','activity','user_achievements','placement_results','daily_missions'] loop
    execute format('drop policy if exists %I_read on %I', t, t);
    execute format('create policy %I_read on %I for select using (can_read_learner(current_setting(''app.user_id'', true), user_id))', t, t);
    execute format('drop policy if exists %I_write on %I', t, t);
    execute format('create policy %I_write on %I for insert with check (current_setting(''app.user_id'', true) = user_id)', t, t);
  end loop;
end $$;

-- certificates: owner + guardian + staff. Public verification must go through
-- /api/verify (service role) so a certificate id is never enumerable directly.
drop policy if exists certificates_read on certificates;
create policy certificates_read on certificates for select
  using (can_read_learner(current_setting('app.user_id', true), user_id));

drop policy if exists certificates_admin_write on certificates;
create policy certificates_admin_write on certificates for all
  using (is_admin(current_setting('app.user_id', true)))
  with check (is_admin(current_setting('app.user_id', true)));

-- notifications: strictly the recipient.
drop policy if exists notifications_read on notifications;
create policy notifications_read on notifications for select
  using (current_setting('app.user_id', true) = user_id);
drop policy if exists notifications_update on notifications;
create policy notifications_update on notifications for update
  using (current_setting('app.user_id', true) = user_id)
  with check (current_setting('app.user_id', true) = user_id);

-- child goals: guardian or admin only. Children see their goal through the
-- parent dashboard, not directly.
drop policy if exists child_goals_read on child_goals;
create policy child_goals_read on child_goals for select
  using (
    exists (select 1 from users c where c.id = child_id and c.guardian_id = current_setting('app.user_id', true))
    or is_admin(current_setting('app.user_id', true))
  );
drop policy if exists child_goals_write on child_goals;
create policy child_goals_write on child_goals for all
  using (
    exists (select 1 from users c where c.id = child_id and c.guardian_id = current_setting('app.user_id', true))
    or is_admin(current_setting('app.user_id', true))
  )
  with check (
    exists (select 1 from users c where c.id = child_id and c.guardian_id = current_setting('app.user_id', true))
    or is_admin(current_setting('app.user_id', true))
  );

-- contact messages: any visitor may insert through the API, only admins read.
drop policy if exists contact_insert on contact_messages;
create policy contact_insert on contact_messages for insert with check (true);
drop policy if exists contact_admin_read on contact_messages;
create policy contact_admin_read on contact_messages for select
  using (is_admin(current_setting('app.user_id', true)));
drop policy if exists contact_admin_update on contact_messages;
create policy contact_admin_update on contact_messages for update
  using (is_admin(current_setting('app.user_id', true)))
  with check (is_admin(current_setting('app.user_id', true)));

-- site settings: readable by all (the header shows the site name), admin-writable.
drop policy if exists settings_read on site_settings;
create policy settings_read on site_settings for select using (true);
drop policy if exists settings_admin_write on site_settings;
create policy settings_admin_write on site_settings for all
  using (is_admin(current_setting('app.user_id', true)))
  with check (is_admin(current_setting('app.user_id', true)));

-- blog: published posts are public, admins manage all.
drop policy if exists blog_public_read on blog_posts;
create policy blog_public_read on blog_posts for select
  using (published or is_admin(current_setting('app.user_id', true)));
drop policy if exists blog_admin_write on blog_posts;
create policy blog_admin_write on blog_posts for all
  using (is_admin(current_setting('app.user_id', true)))
  with check (is_admin(current_setting('app.user_id', true)));

-- ═══════════════════════════════════════════════════════════════════════════
-- Triggers
-- ═══════════════════════════════════════════════════════════════════════════

-- Keep updated_at honest without trusting the client.
create or replace function touch_updated_at() returns trigger
language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

drop trigger if exists users_touch on users;
create trigger users_touch before update on users
  for each row execute function touch_updated_at();

drop trigger if exists courses_touch on courses;
create trigger courses_touch before update on courses
  for each row execute function touch_updated_at();

drop trigger if exists settings_touch on site_settings;
create trigger settings_touch before update on site_settings
  for each row execute function touch_updated_at();

-- A quiz attempt can never claim more correct answers than questions asked.
-- (Duplicate of the table check, kept as a trigger for clarity in audits.)
create or replace function assert_quiz_bounds() returns trigger
language plpgsql as $$
begin
  if new.score > new.total then
    raise exception 'quiz score % exceeds total %', new.score, new.total;
  end if;
  return new;
end $$;

drop trigger if exists quiz_bounds on quiz_attempts;
create trigger quiz_bounds before insert or update on quiz_attempts
  for each row execute function assert_quiz_bounds();

-- Only admins may create admin accounts. Enforced server-side too, but this
-- closes the window where a leaked anon key could insert a rogue admin.
create or replace function guard_admin_insert() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.role = 'admin' and not is_admin(coalesce(current_setting('app.user_id', true), '')) then
    raise exception 'admin role requires an existing admin actor';
  end if;
  return new;
end $$;

drop trigger if exists users_guard_admin on users;
create trigger users_guard_admin before insert or update of role on users
  for each row execute function guard_admin_insert();

-- ═══════════════════════════════════════════════════════════════════════════
-- Analytics helpers used by /admin and /instructor
-- ═══════════════════════════════════════════════════════════════════════════
create or replace view admin_daily_activity as
select (at at time zone 'utc')::date as date,
       count(distinct user_id)      as active_users,
       coalesce(sum(minutes), 0)    as minutes,
       coalesce(sum(xp), 0)         as xp
from activity
group by 1
order by 1 desc;

create or replace view course_completion as
select c.id                                                          as course_id,
       c.title,
       count(distinct e.user_id)                                     as enrolled,
       count(distinct lp.user_id)                                    as started,
       count(distinct case when lp.done = lessons.total then lp.user_id end) as finished
from courses c
left join enrollments e on e.course_id = c.id
left join (
  select user_id, course_id, count(*) as done
  from lesson_progress group by 1, 2
) lp on lp.course_id = c.id
left join lateral (
  select coalesce(sum(jsonb_array_length(m->'lessons')), 0) as total
  from jsonb_array_elements(c.modules) m
) lessons on true
group by c.id, c.title;

comment on schema public is 'COURSENO — English learning academy. See docs/SUPABASE.md.';
