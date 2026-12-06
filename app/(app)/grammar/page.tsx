"use client";

import { useState } from "react";
import {
  GRAMMAR_ERROR_TYPES,
  MOCK_GRAMMAR_HISTORY,
  MOCK_GRAMMAR_MAP,
  type MockCorrection,
} from "@/lib/mock-data";
import { Card, PageHeader, SampleDataNote } from "@/components/ui";

/**
 * Grammar correction UI (Phase 03, mock only).
 * Corrections come from a small local map — there is NO AI grammar engine
 * here (that arrives in Phase 05). Unknown sentences get a generic demo
 * message, never a fabricated AI correction.
 */
const FALLBACK: MockCorrection = {
  original: "",
  correct: "",
  banglaExplanation:
    "এই ডেমোতে শুধু কয়েকটি উদাহরণ বাক্যের সংশোধন আছে। আসল গ্রামার ইঞ্জিন Phase 05-এ আসবে।",
  rule: "Demo only — no AI correction was made for this sentence.",
  example: "Try: “He go to school.” or “Today I go to market.”",
  practice: "Try one of the example sentences above.",
  errorType: "Demo",
};

export default function GrammarPage() {
  const [input, setInput] = useState("He go to school.");
  const [result, setResult] = useState<MockCorrection | null>(null);
  const [filter, setFilter] = useState("All");

  function check() {
    const key = input.trim().toLowerCase().replace(/[.?!]+$/, "");
    const found = MOCK_GRAMMAR_MAP[key];
    if (found) {
      setResult(found);
    } else {
      setResult({ ...FALLBACK, original: input.trim() });
    }
  }

  const history = MOCK_GRAMMAR_HISTORY.filter(
    (h) => filter === "All" || h.errorType === filter,
  );

  return (
    <div>
      <PageHeader
        title="Grammar Correction"
        subtitle="Check a sentence and get a correction with a Bangla explanation. Demo only — corrections come from a small local list, not an AI engine."
      />
      <SampleDataNote text="correction examples and history below are hard-coded demo data." />

      <Card className="mt-6">
        <label htmlFor="sentence" className="text-base font-medium text-zinc-700 dark:text-zinc-300">
          Your sentence
        </label>
        <textarea
          id="sentence"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={3}
          className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-base text-zinc-900 dark:border-slate-600 dark:bg-slate-800 dark:text-zinc-50"
        />
        <button
          type="button"
          onClick={check}
          className="mt-4 rounded-full bg-emerald-600 px-5 py-2.5 text-base font-semibold text-white hover:bg-emerald-700"
        >
          Check my sentence
        </button>
        <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">
          Try: “He go to school.” · “Today I go to market.” · “I am agree
          with you.”
        </p>
      </Card>

      {result && (
        <Card className="mt-6">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            Correction result
          </h2>
          <dl className="mt-4 space-y-3 text-base leading-7">
            <div>
              <dt className="font-semibold text-zinc-900 dark:text-zinc-50">1. Original sentence</dt>
              <dd className="text-zinc-700 dark:text-zinc-300">{result.original || "—"}</dd>
            </div>
            <div>
              <dt className="font-semibold text-zinc-900 dark:text-zinc-50">2. Correct sentence</dt>
              <dd className="font-medium text-emerald-700 dark:text-emerald-300">
                {result.correct || "No correction available in this demo."}
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-zinc-900 dark:text-zinc-50">3. Explanation in Bangla</dt>
              <dd className="text-zinc-700 dark:text-zinc-300">{result.banglaExplanation}</dd>
            </div>
            <div>
              <dt className="font-semibold text-zinc-900 dark:text-zinc-50">4. Grammar rule</dt>
              <dd className="text-zinc-700 dark:text-zinc-300">{result.rule}</dd>
            </div>
            <div>
              <dt className="font-semibold text-zinc-900 dark:text-zinc-50">5. One more example</dt>
              <dd className="text-zinc-700 dark:text-zinc-300">{result.example}</dd>
            </div>
            <div>
              <dt className="font-semibold text-zinc-900 dark:text-zinc-50">6. Practice exercise</dt>
              <dd className="text-zinc-700 dark:text-zinc-300">{result.practice}</dd>
            </div>
          </dl>
        </Card>
      )}

      <Card className="mt-6">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
          Past corrections
        </h2>
        <label htmlFor="error-filter" className="mt-3 block text-base font-medium text-zinc-700 dark:text-zinc-300">
          Filter by error type
        </label>
        <select
          id="error-filter"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="mt-1 rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-base text-zinc-900 dark:border-slate-600 dark:bg-slate-800 dark:text-zinc-50"
        >
          {GRAMMAR_ERROR_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <ul className="mt-4 space-y-3">
          {history.length === 0 ? (
            <li className="text-base text-zinc-500 dark:text-zinc-400">
              No corrections of this type in the demo history.
            </li>
          ) : (
            history.map((h) => (
              <li key={h.id} className="rounded-xl border border-zinc-100 p-4 dark:border-slate-800">
                <p className="text-base text-zinc-700 dark:text-zinc-300">
                  <span className="line-through">{h.original}</span> →{" "}
                  <strong className="text-emerald-700 dark:text-emerald-300">{h.correct}</strong>
                </p>
                <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                  {h.errorType} · {h.date}
                </p>
              </li>
            ))
          )}
        </ul>
      </Card>
    </div>
  );
}
