"use client";

import { useState } from "react";
import type { MockLesson } from "@/lib/mock-data";

/** Lesson quiz with instant score and feedback (local state only). */
export default function LessonQuiz({ quiz }: { quiz: MockLesson["quiz"] }) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const score = quiz.filter((q, i) => answers[i] === q.answer).length;

  return (
    <div>
      {quiz.map((q, qi) => (
        <div key={q.question} className="mt-4">
          <p className="text-base font-medium text-zinc-800 dark:text-zinc-100">
            {qi + 1}. {q.question}
          </p>
          <div className="mt-2 flex flex-col gap-2">
            {q.options.map((option, oi) => {
              const chosen = answers[qi] === oi;
              const isAnswer = q.answer === oi;
              return (
                <button
                  key={option}
                  type="button"
                  disabled={submitted}
                  onClick={() => setAnswers((prev) => ({ ...prev, [qi]: oi }))}
                  className={`rounded-lg border px-4 py-2.5 text-left text-base ${
                    submitted && isAnswer
                      ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950"
                      : submitted && chosen
                        ? "border-red-400 bg-red-50 dark:bg-red-950"
                        : chosen
                          ? "border-emerald-500"
                          : "border-zinc-200 hover:border-emerald-400 dark:border-slate-700"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
          {submitted && (
            <p className="mt-2 text-base text-zinc-600 dark:text-zinc-400">
              {q.feedback}
            </p>
          )}
        </div>
      ))}
      {!submitted ? (
        <button
          type="button"
          onClick={() => setSubmitted(true)}
          disabled={Object.keys(answers).length < quiz.length}
          className="mt-6 rounded-full bg-emerald-600 px-5 py-2.5 text-base font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
        >
          Check my answers
        </button>
      ) : (
        <p
          role="status"
          className="mt-6 rounded-lg bg-emerald-50 px-4 py-3 text-base font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200"
        >
          Your score: {score} / {quiz.length}.{" "}
          {score === quiz.length
            ? "Excellent — well done!"
            : "Good try — read the feedback above and try again."}
        </p>
      )}
      <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">
        Demo only — your score is not saved anywhere.
      </p>
    </div>
  );
}
