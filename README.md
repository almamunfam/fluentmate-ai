# FluentMate AI

AI-powered English learning platform for Bangladeshi learners — from
beginner (A1) to proficient (C2), with Bangla explanations.

Tagline: **Learn English. Speak Confidently. Grow Every Day.**

Status: **Phase 02 foundation + Phase 03 UI (mock data only) complete and
accepted. Phase 04 Stage S-01 PASS (2026-12-07). Stage S-02 PASS
(2026-12-07). Stage S-03 final plan ready 2026-12-07 (OQ-4 resolved:
email-only) — implementation awaits separate authorisation.**
4 of 26 tables exist (S-02).
The approved **Phase 01 PRD v1.5.2** and the **Phase 04 Implementation
Blueprint v1.2** are the sources of truth for the product.

## Tech stack

- **Next.js 16.5.0** (App Router) + **React 19.3.1**
- **TypeScript** (strict mode)
- **Tailwind CSS 4.3.3**
- **Supabase** — Auth + PostgreSQL (`@supabase/supabase-js` 2.120.0,
  `@supabase/ssr` 0.12.7) — client configuration only, no live connection
- **ESLint** (`eslint-config-next`)

## What is implemented

### Phase 02 — Project foundation (done)

- Next.js + TypeScript + Tailwind CSS project
- App Router, Supabase browser/server client configuration (no credentials
  committed), folder structure, `.env.example`, `.gitignore`

### Phase 03 — UI only, mock data only (done)

Every screen from the PRD exists as a working UI, with hard-coded sample
data in `lib/mock-data.ts`. Figures are labelled **"Sample data"** in the
UI. Nothing in Phase 03 logs anyone in, calls Supabase or Gemini, writes
to a database, or enforces a quota.

Implemented routes (18):

| Route | Screen |
| --- | --- |
| `/` | Landing page — tagline, how it works, A1–C2 levels, Free vs Premium |
| `/auth/login` | Login screen (demo only) |
| `/auth/register` | Registration screen (demo only) |
| `/auth/forgot-password` | Forgot-password screen (demo only) |
| `/onboarding` | Level picker (A1–C2) + mock placement test |
| `/dashboard` | Welcome, daily goal, streak, practice time, grammar, vocabulary |
| `/speaking` | Speaking UI — scenarios, mic control, transcript, mock tutor replies |
| `/grammar` | Sentence input, 6-part correction, history with error-type filter |
| `/vocabulary` | Daily words, Bangla meaning, favourites, revision list |
| `/courses` | Course categories and starter lessons |
| `/courses/[slug]` | Lesson detail — objective, Bangla explanation, practice, quiz |
| `/pronunciation` | Listen, record, transcript comparison (not phoneme scoring) |
| `/progress` | Streak calendar, error-type trend, vocabulary growth, report |
| `/settings` | Profile, level, goals, theme, voice/text preferences |
| `/admin` | Admin UI (mock only) — overview, users, courses, plans, activity |

Shared app shell: sidebar on desktop, bottom bar on mobile, the 8 student
navigation items from the PRD, AI Speaking one tap away from anywhere,
and a working light / dark theme toggle (dark is the default; the choice
is stored only in the browser's localStorage).

Auth screens show a "Demo only — authentication arrives in Phase 04"
message when submitted. Tutor replies and grammar corrections are
pre-written mock content from `lib/mock-data.ts` — no AI is involved.

### Phase 04 — Stage S-01 (PASS — 2026-12-07)

Supabase project + environment + CLI link. Blueprint v1.2, Stage S-01.
Declared PASS by the Product Owner on 2026-12-07.

Evidence:
- **Project:** `fluentmate-ai` (ref `pumazegewkmmbiawjicy`), region
  Singapore (`ap-southeast-1`), Free plan, status Healthy, project URL
  `https://pumazegewkmmbiawjicy.supabase.co`.
- **CLI:** Supabase CLI login PASS; project link PASS
  (`supabase link --project-ref pumazegewkmmbiawjicy`).
- **Test migration:** `supabase/migrations/20261207061224_s01_link_test.sql`
  (no statements) present locally and remotely; `supabase db push` PASS.
- **pg_cron:** ENABLED (version 1.6.4, schema `pg_catalog`, USED BY
  "Supabase Cron"). Test job `s01-test-job` (jobid 1) fired three times,
  all status `succeeded` (12:40, 12:41, 12:42 +06). Cleanup verified:
  `cron.unschedule('s01-test-job')` returned true and the verification
  query on `cron.job` returned 0 rows.
- **pg_net:** intentionally DISABLED (version 0.19.5 available, not installed).
- **Environment:** `.env.example` lists `CRON_SECRET` (server-only,
  placeholder only). `GEMINI_MODEL` is intentionally absent in Phase 04.
  `.env.local` is filled by the Product Owner on his own machine only
  and is never committed. No secret was committed to GitHub.
- **Files:** `supabase/config.toml` (project link), the link-test
  migration above, `.env.example` and this README. No schema migration
  (M0–M10) exists yet — those arrive in Stage S-02.
- **Tests:** T-16 (TypeScript / ESLint / production build) PASS;
  T-18 (secret audit) PASS; T-02 (migration execution) PASS;
  T-10 (pg_cron job test) PASS.
- **Not done in S-01:** no tables, no RLS, no auth wiring, no Stage S-02
  work. Stage S-02 starts only on separate Product Owner authorisation.

### Phase 04 — Stage S-02 (PASS — 2026-12-07)

Reference/config tables + seeds (M0–M1). Blueprint v1.2, Stage S-02.
Declared PASS by the Product Owner on 2026-12-07.

- **Files:** `supabase/migrations/20261207065929_extensions.sql` (M0:
  pgcrypto, pg_cron, `set_updated_at()` helper) and
  `supabase/migrations/20261207065931_reference_config.sql` (M1:
  `learning_levels`, `subscription_plans`, `usage_limits`,
  `model_pricing` + seeds, RLS on every table).
- **Seeds:** levels A1–C2 (titles/descriptions from the accepted Phase 03
  UI); plans free/Premium; `model_pricing` exactly one approved
  unconfigured row (`unconfigured` / `v0-unconfigured`, all prices 0 —
  0 means "not configured", never a provider price). `usage_limits` has
  NO seed rows — initial limit values are OQ-5, due before Stage S-06;
  no limit value is invented.
- **pg_net:** NOT enabled in M0 — intentionally kept disabled per the
  Product Owner's decision (2026-12-07) until the HTTP worker path needs
  it (Stage S-10 / OQ-7).
Evidence (verified 2026-12-07, SQL Editor):
- **Migrations applied on the remote project:** M0
  `20261207065929_extensions.sql` and M1
  `20261207065931_reference_config.sql` — the tables exist and return
  rows (remote migration verification).
- **Table verification results:**
  - `learning_levels` — 6 rows: A1 Beginner, A2 Elementary,
    B1 Intermediate, B2 Upper Intermediate, C1 Advanced, C2 Proficient.
  - `subscription_plans` — 2 rows: free | Free, premium | Premium.
  - `model_pricing` — 1 row: unconfigured | unconfigured |
    v0-unconfigured.
  - `usage_limits` — 0 rows (seed count 0; OQ-5 due before Stage S-06).
- **RLS policy decisions (Blueprint §5.2, as implemented in M1):**
  `learning_levels` and `subscription_plans` — public SELECT (all
  authenticated + anon), no write policies (admin writes via server
  only); `usage_limits` and `model_pricing` — RLS on with NO policies
  (server-only; no client role can read or write).
- **pg_net:** remains DISABLED (available v0.19.5, intentionally not
  installed) per the Product Owner's decision (2026-12-07).
- **Tests:** static SQL validation 49/49 PASS; T-16 PASS; T-18 PASS;
  T-01 (4 tables) PASS on live evidence; T-02 (migration execution) PASS.
- **Not done in S-02:** no S-03 work. Stage S-03 starts only on separate
  Product Owner authorisation.

### Phase 04 — Stage S-03 (planning only — final plan ready 2026-12-07)

Identity + auth (M2): profiles, user_roles, subscriptions, signup trigger,
role guard, middleware, auth screens wired, password reset. Blueprint v1.2,
Stage S-03. Implementation has NOT started — it needs separate Product
Owner authorisation.

Product Owner decisions (2026-12-07, planning only):
- **OQ-4 — RESOLVED: email + password only for S-03.** Google login is
  deferred to a future phase. No Google OAuth in S-03.
- **Profile API excluded from S-03:** no `GET/PATCH /api/profile`.
  Do not add these endpoints unless explicitly required by the approved
  PRD. Consequence: the T-04 profile-update-rules check is tested by a
  direct RLS test (an authenticated client UPDATE on
  `profiles.current_level` must fail), not through an API endpoint;
  in-app profile editing stays mock until a later stage adds the
  endpoint with PO approval.
- **Generated Supabase types deferred to S-06**, after the schema is
  sufficiently stable. S-03 uses hand-written row types colocated with
  the auth helpers (explicit interfaces, no `any`); `types/database.ts`
  stays as the placeholder until S-06.
- **R-07 (role-guard trigger mechanism):** reviewed in the S-03 review
  report — proposed implementation, fallback, risks and required evidence
  are documented there; the approved architecture and fallback are NOT
  changed. The guard's exact behaviour is proven by the live T-04/T-05
  tests, not assumed.
- Full plan: the S-03 review report prepared for the Product Owner
  (2026-12-07).

## Project structure

```
fluentmate-ai/
├── app/
│   ├── page.tsx              # Landing page
│   ├── auth/                 # login, register, forgot-password (UI only)
│   ├── onboarding/           # Level picker + placement test (UI only)
│   └── (app)/                # App shell + student/admin screens
│       ├── layout.tsx        # Sidebar / bottom bar / top bar shell
│       ├── dashboard/ speaking/ grammar/ vocabulary/
│       ├── courses/ courses/[slug]/  # Lessons + quiz
│       ├── pronunciation/ progress/ settings/ admin/
├── components/               # ThemeToggle, AppNav, ui, LessonQuiz
├── lib/
│   ├── mock-data.ts          # ALL sample data for Phase 03 (labelled)
│   ├── ai/                   # Placeholder only — Gemini is Phase 05
│   ├── voice/                # Browser speech helpers + voice interface
│   ├── supabase/             # Browser + server Supabase clients
│   └── limits/               # Placeholder only — Free/Premium limits
├── types/                    # Shared types (database types arrive in Phase 04)
├── supabase/                 # config.toml + S-01 link-test migration
│                             # (schema migrations M0–M10 arrive in Stage S-02)
├── .env.example              # Placeholder env vars (copy to .env.local)
└── public/                   # Static assets
```

## Setup and run

### 1. Prerequisites

- Node.js v24 (LTS) and npm
- No Supabase project, API key, or account is needed to run Phase 03 —
  the app runs entirely on mock data.

### 2. Install dependencies

Windows (PowerShell in VS Code):

```powershell
npm.cmd install
```

Linux / macOS:

```bash
npm install
```

> Note for PowerShell users: if `npm install` fails with an execution
> policy error (`npm.ps1 cannot be loaded`), use `npm.cmd install`
> instead, or switch the terminal profile to Command Prompt.
> The same applies to every `npm` command below — prefix with `npm.cmd`
> in PowerShell.

### 3. Environment variables

```powershell
copy .env.example .env.local
```

`.env.local` was not needed to run the app in Phase 03 — no screen
called Supabase. **From Phase 04 (Stage S-01) it is required:** fill it
on your own machine with the Supabase URL, the publishable key
(`NEXT_PUBLIC_SUPABASE_ANON_KEY`), the service-role key
(`SUPABASE_SERVICE_ROLE_KEY`, server-only), and a `CRON_SECRET` you
generate yourself with the command shown in `.env.example`. The
Gemini key stays empty until Phase 05, and `GEMINI_MODEL` stays unset
throughout Phase 04.

**Never commit `.env.local`.** It is excluded by `.gitignore`. The
service-role key must **never** appear in browser code.

### 4. Run the development server

Windows:

```powershell
npm.cmd run dev
```

Linux / macOS:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Checks and production build

```bash
npx tsc --noEmit
npm run lint
npm run build
npm start
```

## What is NOT built yet

- Real login / registration and auth flows — Phase 04 Stage S-03
  (screens exist, the backend does not)
- Database tables — the 26 tables from PRD v1.5.2 — Phase 04 Stages S-02,
  S-04–S-06 (S-02 done: 4 tables exist; remaining 22 in Stages S-04–S-06)
- Gemini AI integration and the real AI Speaking Partner — Phase 05
- Real course content, vocabulary data, quizzes and pronunciation
  scoring — Phase 06 (UI exists, real data does not)
- Free/Premium quota and billing logic — Phase 07
- Production deployment and full security testing — Phase 08
