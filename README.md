# FluentMate AI

AI-powered English learning platform for Bangladeshi learners — from
beginner (A1) to proficient (C2), with Bangla explanations.

Tagline: **Learn English. Speak Confidently. Grow Every Day.**

Status: **Phase 02 foundation + Phase 03 UI (mock data only) complete and
accepted. Phase 04 Stage S-01 in progress** (Supabase project linked;
no tables exist yet).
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

### Phase 04 — Stage S-01 (in progress)

Supabase project + environment + CLI link. Blueprint v1.2, Stage S-01.

- **Project:** `fluentmate-ai` (ref `pumazegewkmmbiawjicy`), region
  Singapore (`ap-southeast-1`), Free plan, status Healthy, project URL
  `https://pumazegewkmmbiawjicy.supabase.co`.
- **Files:** `supabase/config.toml` (project link) and one empty
  link-test migration
  (`supabase/migrations/20261207061224_s01_link_test.sql`, no statements).
  No schema migration (M0–M10) exists yet — those arrive in Stage S-02.
- **Environment:** `.env.example` now lists `CRON_SECRET` (server-only,
  placeholder only). `GEMINI_MODEL` is intentionally absent in Phase 04.
  `.env.local` is filled by the Product Owner on his own machine only
  (URL + publishable key + service-role key + a `CRON_SECRET` he generates
  himself) and is never committed.
- **pg_cron / pg_net:** both are AVAILABLE on the project (pg_cron 1.6.4,
  pg_net 0.19.5) but DISABLED / not installed. Enabling them and proving
  a test job fires is a Product Owner step in the Supabase dashboard —
  see "Stage S-01: Product Owner steps" below. They are **not** claimed
  as verified until a test job actually fires.
- **Not done in S-01:** no tables, no RLS, no auth wiring, no Stage S-02
  work. Stage S-02 starts only on separate Product Owner authorisation.

#### Stage S-01: Product Owner steps (run on your own Windows PC)

These steps need your Supabase access token and database password —
both are yours alone and are never shared in chat or committed.

1. **Database password:** Supabase dashboard → Database Settings →
   Reset database password. Save the new password yourself — the
   Supabase CLI asks for it when pushing migrations.
2. **Access token:** dashboard → Account → Access Tokens → Generate
   new token. Copy it for the next step.
3. **Link the CLI** (in the repo folder, VS Code terminal):
   `npx -y supabase@latest link --project-ref pumazegewkmmbiawjicy`
   — paste the access token when prompted.
4. **Push the link-test migration:**
   `npx -y supabase@latest db push` — enter the database password
   when prompted. Expected: the `s01_link_test` migration applies.
   Verify with `npx -y supabase@latest migration list`.
5. **Enable pg_cron and pg_net:** dashboard → Database → Extensions →
   turn ON `pg_cron`, then turn ON `pg_net`.
6. **Register a test job:** dashboard → SQL Editor → New query, run:
   `SELECT cron.schedule('s01-test-job', '* * * * *', $$SELECT 1$$);`
   Wait 1–2 minutes, then run:
   `SELECT jobid, jobname, schedule, active FROM cron.job WHERE jobname = 's01-test-job';`
   and check the run history:
   `SELECT status, start_time FROM cron.job_run_details WHERE jobid = (SELECT jobid FROM cron.job WHERE jobname = 's01-test-job') ORDER BY start_time DESC LIMIT 5;`
   A run with status `succeeded` proves pg_cron fires.
7. **Clean up the test job:** `SELECT cron.unschedule('s01-test-job');`

Until steps 4 and 6 succeed, Stage S-01 is PARTIAL, not PASS.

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
- Database tables — the 26 tables from PRD v1.5.2 — Phase 04 Stage S-02
  (Stage S-01 only links the project and proves the migration pipeline;
  no tables exist yet)
- Gemini AI integration and the real AI Speaking Partner — Phase 05
- Real course content, vocabulary data, quizzes and pronunciation
  scoring — Phase 06 (UI exists, real data does not)
- Free/Premium quota and billing logic — Phase 07
- Production deployment and full security testing — Phase 08
