# FluentMate AI

AI-powered English learning platform for Bangladeshi learners — from
beginner (A1) to proficient (C2), with Bangla explanations.

Tagline: **Learn English. Speak Confidently. Grow Every Day.**

Status: **Phase 02 foundation + Phase 03 UI (mock data only) complete.**
The approved **Phase 01 PRD v1.5.2** is the single source of truth for
the product. Do not start Phase 04 until Phase 03 is explicitly approved.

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
├── supabase/                 # No migrations yet — schema is Phase 04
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

### 3. Environment variables (optional in Phase 03)

```powershell
copy .env.example .env.local
```

`.env.local` is not needed to run the app yet — no screen calls Supabase
in Phase 03. It will be needed from Phase 04 (Supabase URL + anon key)
and Phase 05 (Gemini key, server-only).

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

- Real login / registration and auth flows — Phase 04 (screens exist,
  the backend does not)
- Database tables / migrations — the 26 tables from PRD v1.5.2 — Phase 04
- Gemini AI integration and the real AI Speaking Partner — Phase 05
- Real course content, vocabulary data, quizzes and pronunciation
  scoring — Phase 06 (UI exists, real data does not)
- Free/Premium quota and billing logic — Phase 07
- Production deployment and full security testing — Phase 08

Do not start Phase 04 until Phase 03 is explicitly approved.
