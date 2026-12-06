"use client";

import { useState } from "react";
import Link from "next/link";
import { LEVELS } from "@/lib/mock-data";

/**
 * Registration screen (Phase 03, UI only). Collects the PRD registration
 * fields but creates NO account — authentication arrives in Phase 04.
 */
export default function RegisterPage() {
  const [message, setMessage] = useState("");

  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 py-12 dark:bg-[#0b1220]">
      <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-700 dark:bg-[#111c33]">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          Create your account
        </h1>
        <p className="mt-2 text-base text-zinc-600 dark:text-zinc-400">
          Start learning English from your level, with Bangla explanations.
        </p>
        <form
          className="mt-6 flex flex-col gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            setMessage(
              "Demo only — registration arrives in Phase 04. No account was created.",
            );
          }}
        >
          <label className="flex flex-col gap-1 text-base font-medium text-zinc-700 dark:text-zinc-300">
            Full name
            <input
              type="text"
              required
              autoComplete="name"
              placeholder="Your full name"
              className="rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-base text-zinc-900 dark:border-slate-600 dark:bg-slate-800 dark:text-zinc-50"
            />
          </label>
          <label className="flex flex-col gap-1 text-base font-medium text-zinc-700 dark:text-zinc-300">
            Email
            <input
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              className="rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-base text-zinc-900 dark:border-slate-600 dark:bg-slate-800 dark:text-zinc-50"
            />
          </label>
          <label className="flex flex-col gap-1 text-base font-medium text-zinc-700 dark:text-zinc-300">
            Password
            <input
              type="password"
              required
              autoComplete="new-password"
              placeholder="Choose a password"
              className="rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-base text-zinc-900 dark:border-slate-600 dark:bg-slate-800 dark:text-zinc-50"
            />
          </label>
          <label className="flex flex-col gap-1 text-base font-medium text-zinc-700 dark:text-zinc-300">
            Native language
            <input
              type="text"
              defaultValue="Bangla"
              className="rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-base text-zinc-900 dark:border-slate-600 dark:bg-slate-800 dark:text-zinc-50"
            />
          </label>
          <label className="flex flex-col gap-1 text-base font-medium text-zinc-700 dark:text-zinc-300">
            English level
            <select
              defaultValue="A1"
              className="rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-base text-zinc-900 dark:border-slate-600 dark:bg-slate-800 dark:text-zinc-50"
            >
              {LEVELS.map((level) => (
                <option key={level.code} value={level.code}>
                  {level.code} — {level.name}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1 text-base font-medium text-zinc-700 dark:text-zinc-300">
            Learning goal
            <input
              type="text"
              placeholder="e.g. Speak confidently at work"
              className="rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-base text-zinc-900 dark:border-slate-600 dark:bg-slate-800 dark:text-zinc-50"
            />
          </label>
          <button
            type="submit"
            className="rounded-full bg-emerald-600 px-4 py-3 text-base font-semibold text-white hover:bg-emerald-700"
          >
            Create account
          </button>
        </form>
        {message ? (
          <p
            role="status"
            className="mt-4 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm leading-6 text-amber-800 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-200"
          >
            {message}
          </p>
        ) : null}
        <p className="mt-6 text-center text-base text-zinc-600 dark:text-zinc-400">
          Already have an account?{" "}
          <Link href="/auth/login" className="text-emerald-600 underline dark:text-emerald-400">
            Log in
          </Link>
        </p>
      </div>
    </main>
  );
}
