import Link from "next/link";
import { LEVELS, MOCK_PRICING } from "@/lib/mock-data";
import ThemeToggle from "@/components/ThemeToggle";

/**
 * Landing page (Phase 03). Public page: tagline, how it works, levels
 * A1–C2, Free vs Premium comparison (sample prices from the mock settings
 * object), and a register CTA. No real data is shown here.
 */
export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans dark:bg-[#0b1220]">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
        <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
          FluentMate AI
        </p>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link
            href="/auth/login"
            className="rounded-full border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-slate-600 dark:text-zinc-200 dark:hover:bg-slate-800"
          >
            Log in
          </Link>
          <Link
            href="/auth/register"
            className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            Register
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl px-4 pb-16 sm:px-6">
        <section className="py-12 text-center sm:py-16">
          <p className="text-sm font-semibold tracking-widest text-emerald-600 uppercase dark:text-emerald-400">
            FluentMate AI
          </p>
          <h1 className="mx-auto mt-4 max-w-2xl text-4xl leading-tight font-bold tracking-tight text-zinc-900 sm:text-5xl dark:text-zinc-50">
            Learn English. Speak Confidently. Grow Every Day.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            An AI-powered English learning platform for Bangladeshi learners —
            from beginner (A1) to proficient (C2), with Bangla explanations.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/auth/register"
              className="rounded-full bg-emerald-600 px-6 py-3 text-base font-semibold text-white hover:bg-emerald-700"
            >
              Start learning free
            </Link>
            <Link
              href="/dashboard"
              className="rounded-full border border-zinc-300 px-6 py-3 text-base font-medium text-zinc-700 hover:bg-zinc-100 dark:border-slate-600 dark:text-zinc-200 dark:hover:bg-slate-800"
            >
              See the dashboard (demo)
            </Link>
          </div>
        </section>

        <section aria-labelledby="how-it-works" className="py-8">
          <h2
            id="how-it-works"
            className="text-center text-2xl font-bold text-zinc-900 dark:text-zinc-50"
          >
            How it works
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              {
                step: "1. Check your level",
                text: "Take a short placement test and get your level, from A1 to C2.",
              },
              {
                step: "2. Speak every day",
                text: "Practise with the AI speaking partner in real Bangladeshi situations.",
              },
              {
                step: "3. Fix mistakes in Bangla",
                text: "Get gentle corrections with clear Bangla explanations and examples.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-slate-700 dark:bg-[#111c33]"
              >
                <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
                  {item.step}
                </h3>
                <p className="mt-2 text-base leading-7 text-zinc-600 dark:text-zinc-400">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="levels" className="py-8">
          <h2
            id="levels"
            className="text-center text-2xl font-bold text-zinc-900 dark:text-zinc-50"
          >
            Levels A1–C2
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {LEVELS.map((level) => (
              <div
                key={level.code}
                className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-slate-700 dark:bg-[#111c33]"
              >
                <p className="text-xl font-bold text-emerald-600 dark:text-emerald-400">
                  {level.code} — {level.name}
                </p>
                <p className="mt-2 text-base leading-7 text-zinc-600 dark:text-zinc-400">
                  {level.blurb}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="plans" className="py-8">
          <h2
            id="plans"
            className="text-center text-2xl font-bold text-zinc-900 dark:text-zinc-50"
          >
            Free vs Premium
          </h2>
          <p className="mt-2 text-center text-sm text-zinc-500 dark:text-zinc-400">
            Sample prices from the demo settings — real pricing is set by the
            admin in a later phase.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {[MOCK_PRICING.free, MOCK_PRICING.premium].map((plan) => (
              <div
                key={plan.name}
                className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-slate-700 dark:bg-[#111c33]"
              >
                <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
                  {plan.name}
                </h3>
                <p className="mt-1 text-lg font-semibold text-emerald-600 dark:text-emerald-400">
                  {plan.priceText}
                </p>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-7 text-zinc-600 dark:text-zinc-400">
                  {plan.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/auth/register"
              className="inline-block rounded-full bg-emerald-600 px-6 py-3 text-base font-semibold text-white hover:bg-emerald-700"
            >
              Create a free account
            </Link>
          </div>
        </section>

        <p className="mt-8 text-center text-sm text-zinc-500 dark:text-zinc-500">
          Phase 02–03 UI only. Learning features are built in later phases.
        </p>
      </main>
    </div>
  );
}
