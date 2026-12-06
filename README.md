# FluentMate AI

AI-powered English learning platform for Bangladeshi learners — from
beginner (A1) to proficient (C2), with Bangla explanations.

Tagline: **Learn English. Speak Confidently. Grow Every Day.**

This repository is the Phase 02 project setup. The approved
**Phase 01 PRD v1.5.2** is the single source of truth for the product.

## Tech stack

- **Next.js 16.5.0** (App Router) + **React 19.3.1**
- **TypeScript** (strict mode)
- **Tailwind CSS 4.3.3**
- **Supabase** — Auth + PostgreSQL (`@supabase/supabase-js` 2.120.0,
  `@supabase/ssr` 0.12.7)
- **ESLint** (`eslint-config-next`)

## Project structure

```
fluentmate-ai/
├── app/                  # App Router pages (Phase 02 placeholder landing page)
├── components/           # Shared UI components (empty in Phase 02)
├── lib/
│   ├── ai/               # Placeholder only — Gemini integration is Phase 05
│   ├── voice/            # Placeholder only — voice provider interface, Phase 05
│   ├── supabase/         # Browser + server Supabase clients
│   └── limits/           # Placeholder only — Free/Premium limits, later phase
├── types/                # Shared types (database types arrive in Phase 04)
├── supabase/             # Empty in Phase 02 — no migrations yet
├── .env.example          # Placeholder env vars (copy to .env.local)
└── public/               # Static assets
```

## Setup (Windows + VS Code)

### 1. Prerequisites

- Node.js v24 (LTS) and npm
- A Supabase project (only needed for the connection test, not for
  building or running the placeholder page)

### 2. Install dependencies

In VS Code, open the integrated terminal and run:

```powershell
npm.cmd install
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

Then edit `.env.local` and fill in your own Supabase values:

- `NEXT_PUBLIC_SUPABASE_URL` — your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — your Supabase publishable (anon) key

Leave `SUPABASE_SERVICE_ROLE_KEY` and `GEMINI_API_KEY` empty for now —
they are server-only and not needed until Phase 04 / Phase 05.

**Never commit `.env.local`.** It is excluded by `.gitignore`.

### 4. Run the development server

```powershell
npm.cmd run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Production build

```powershell
npm.cmd run build
npm.cmd start
```

## Supabase connection

Phase 02 prepares the Supabase client configuration only
(`lib/supabase/client.ts` for the browser, `lib/supabase/server.ts`
for the server). No Supabase project is connected by default.

To verify the connection, fill in `.env.local` with your project URL and
anon key, then run the app — the placeholder page does not call Supabase
yet, so a real connection test is a Phase 04 verification item.

The service-role key must **never** appear in browser code.

## Phase 02 scope — what is done

- Next.js + TypeScript + Tailwind CSS project foundation
- App Router with a minimal placeholder landing page
- Supabase browser/server client configuration (no credentials committed)
- Folder structure for `app/`, `components/`, `lib/ai/`, `lib/voice/`,
  `lib/supabase/`, `lib/limits/`, `types/`, `supabase/`
- `.env.example`, `.gitignore`, and this README

## Phase 03 scope — UI only, mock data only

Phase 03 adds every screen from the PRD as UI only, with hard-coded mock
data in `lib/mock-data.ts` (labelled "Sample data" in the UI):

- Landing page, auth screens, onboarding (level picker + placement test)
- Dashboard, AI Speaking UI, Grammar, Vocabulary, Courses + lessons,
  Pronunciation, Progress, Settings
- Admin UI (mock only), light / dark theme toggle, mobile bottom bar

Nothing in Phase 03 logs anyone in, calls Supabase or Gemini, writes to a
database, or enforces a quota. Auth screens show a "Demo only" message.
Tutor replies and grammar corrections are pre-written mock content.

## What is NOT built yet

- Login / registration and auth flows (Phase 04)
- Database tables / migrations — the 26 tables from PRD v1.5.2 (Phase 04)
- Gemini AI integration and AI Speaking Partner (Phase 05)
- Courses, vocabulary, quizzes, pronunciation (Phase 06, real data)
- Free/Premium quota and billing logic (Phase 07)

Do not start Phase 04 until Phase 03 is explicitly approved.
