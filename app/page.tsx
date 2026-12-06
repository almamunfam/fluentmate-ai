export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 px-6 py-16 font-sans dark:bg-black">
      <main className="w-full max-w-2xl text-center">
        <p className="text-sm font-semibold tracking-widest text-teal-600 uppercase dark:text-teal-400">
          FluentMate AI
        </p>
        <h1 className="mt-4 text-4xl leading-tight font-bold tracking-tight text-zinc-900 sm:text-5xl dark:text-zinc-50">
          Learn English. Speak Confidently. Grow Every Day.
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          An AI-powered English learning platform for Bangladeshi learners —
          from beginner (A1) to proficient (C2), with Bangla explanations.
        </p>
        <div className="mx-auto mt-10 max-w-xl rounded-2xl border border-zinc-200 bg-white p-6 text-left shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
            Phase 02 — Project Setup only
          </h2>
          <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
            This page is a placeholder. The project foundation (Next.js, TypeScript,
            Tailwind CSS and Supabase client configuration) is in place, but no
            learning features exist yet.
          </p>
          <ul className="mt-4 list-disc space-y-1 pl-5 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
            <li>Student dashboard — not built yet (Phase 03)</li>
            <li>Login / registration — not built yet (Phase 04)</li>
            <li>AI Speaking Partner and Gemini integration — not built yet (Phase 05)</li>
            <li>Courses, vocabulary and quizzes — not built yet (Phase 06)</li>
          </ul>
        </div>
        <p className="mt-8 text-sm text-zinc-500 dark:text-zinc-500">
          See README.md for setup instructions and the Phase 02 scope.
        </p>
      </main>
    </div>
  );
}
