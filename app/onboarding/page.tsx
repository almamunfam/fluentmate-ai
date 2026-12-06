"use client";

import { useState } from "react";
import Link from "next/link";
import { LEVELS, MOCK_PLACEMENT_QUESTIONS } from "@/lib/mock-data";
import type { EnglishLevel } from "@/lib/ai/types";
import { Card, PageHeader } from "@/components/ui";

/**
 * Onboarding: level picker + short placement test (Phase 03, UI only).
 * The "result" and roadmap are computed only from the mock questions in
 * local state — no scoring is stored anywhere.
 */
export default function OnboardingPage() {
  const [step, setStep] = useState<"level" | "test" | "result">("level");
  const [level, setLevel] = useState<EnglishLevel>("A1");
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [current, setCurrent] = useState(0);

  const score = MOCK_PLACEMENT_QUESTIONS.filter(
    (q) => answers[q.id] === q.answer,
  ).length;
  const resultLevel: EnglishLevel =
    score >= 3 ? "B1" : score === 2 ? "A2" : level;

  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-8">
      <PageHeader
        title="Welcome! Let's find your level"
        subtitle="Pick a level, or take the short placement test. This is a UI demo — nothing is saved."
      />

      {step === "level" && (
        <Card>
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            Choose your English level
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {LEVELS.map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => setLevel(item.code)}
                aria-pressed={level === item.code}
                className={`rounded-xl border p-4 text-left ${
                  level === item.code
                    ? "border-emerald-500 bg-emerald-50 dark:border-emerald-500 dark:bg-emerald-950"
                    : "border-zinc-200 hover:border-emerald-400 dark:border-slate-700"
                }`}
              >
                <span className="text-lg font-bold text-zinc-900 dark:text-zinc-50">
                  {item.code} — {item.name}
                </span>
                <span className="mt-1 block text-base text-zinc-600 dark:text-zinc-400">
                  {item.blurb}
                </span>
              </button>
            ))}
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => setStep("test")}
              className="rounded-full bg-emerald-600 px-5 py-3 text-base font-semibold text-white hover:bg-emerald-700"
            >
              Take the placement test
            </button>
            <Link
              href="/dashboard"
              className="rounded-full border border-zinc-300 px-5 py-3 text-center text-base font-medium text-zinc-700 hover:bg-zinc-100 dark:border-slate-600 dark:text-zinc-200"
            >
              Skip — use {level}
            </Link>
          </div>
        </Card>
      )}

      {step === "test" && (
        <Card>
          <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
            Question {current + 1} of {MOCK_PLACEMENT_QUESTIONS.length} (mock)
          </p>
          <h2 className="mt-2 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            {MOCK_PLACEMENT_QUESTIONS[current].question}
          </h2>
          <div className="mt-4 flex flex-col gap-3">
            {MOCK_PLACEMENT_QUESTIONS[current].options.map((option, index) => (
              <button
                key={option}
                type="button"
                onClick={() => {
                  setAnswers((prev) => ({
                    ...prev,
                    [MOCK_PLACEMENT_QUESTIONS[current].id]: index,
                  }));
                  if (current + 1 < MOCK_PLACEMENT_QUESTIONS.length) {
                    setCurrent(current + 1);
                  } else {
                    setStep("result");
                  }
                }}
                className="rounded-lg border border-zinc-200 px-4 py-3 text-left text-base text-zinc-800 hover:border-emerald-400 dark:border-slate-700 dark:text-zinc-100"
              >
                {option}
              </button>
            ))}
          </div>
        </Card>
      )}

      {step === "result" && (
        <Card>
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            Your mock result: {resultLevel}
          </h2>
          <p className="mt-2 text-base leading-7 text-zinc-600 dark:text-zinc-400">
            You answered {score} of {MOCK_PLACEMENT_QUESTIONS.length} mock
            questions correctly. This is a demo result — no assessment was
            stored.
          </p>
          <h3 className="mt-6 text-base font-semibold text-zinc-900 dark:text-zinc-50">
            Your sample roadmap
          </h3>
          <ol className="mt-2 list-decimal space-y-2 pl-5 text-base leading-7 text-zinc-600 dark:text-zinc-400">
            <li>Week 1: Daily speaking practice — self introduction.</li>
            <li>Week 2: Present Simple and Past Simple grammar.</li>
            <li>Week 3: Job interview conversation practice.</li>
            <li>Week 4: First progress report and level review.</li>
          </ol>
          <Link
            href="/dashboard"
            className="mt-6 inline-block rounded-full bg-emerald-600 px-5 py-3 text-base font-semibold text-white hover:bg-emerald-700"
          >
            Go to your dashboard
          </Link>
        </Card>
      )}
    </main>
  );
}
