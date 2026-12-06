"use client";

import { useState } from "react";
import { MOCK_ADMIN } from "@/lib/mock-data";
import { Card, PageHeader, SampleDataNote, StatCard } from "@/components/ui";

/**
 * Admin area (Phase 03, mock only). No real admin actions happen here:
 * every button shows a "mock only" message. Real admin authorisation,
 * data and actions arrive in Phase 04 and later.
 */
export default function AdminPage() {
  const [message, setMessage] = useState("");

  function mockAction(label: string) {
    setMessage(`Demo only — “${label}” is a mock action. Nothing was changed.`);
  }

  return (
    <div>
      <PageHeader
        title="Admin area"
        subtitle="Overview, users, courses, vocabulary, plans and activity. Demo only — no real admin actions."
      />
      <SampleDataNote text="all totals, users and logs below are hard-coded demo data." />

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total users" value={String(MOCK_ADMIN.totals.users)} />
        <StatCard label="Premium users" value={String(MOCK_ADMIN.totals.premiumUsers)} />
        <StatCard label="Conversations" value={String(MOCK_ADMIN.totals.conversations)} />
        <StatCard label="Courses" value="4 categories" sub="starter content" />
      </div>

      {message ? (
        <p role="status" className="mt-6 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm leading-6 text-amber-800 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-200">
          {message}
        </p>
      ) : null}

      <Card className="mt-6">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
          Users &amp; roles
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-150 text-left text-base">
            <thead>
              <tr className="border-b border-zinc-200 text-zinc-500 dark:border-slate-700 dark:text-zinc-400">
                <th className="py-2 pr-4 font-medium">Name</th>
                <th className="py-2 pr-4 font-medium">Email</th>
                <th className="py-2 pr-4 font-medium">Plan</th>
                <th className="py-2 pr-4 font-medium">Role</th>
                <th className="py-2 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_ADMIN.users.map((u) => (
                <tr key={u.id} className="border-b border-zinc-100 last:border-0 dark:border-slate-800">
                  <td className="py-2 pr-4 text-zinc-900 dark:text-zinc-50">{u.name}</td>
                  <td className="py-2 pr-4 text-zinc-700 dark:text-zinc-300">{u.email}</td>
                  <td className="py-2 pr-4 text-zinc-700 dark:text-zinc-300">{u.plan}</td>
                  <td className="py-2 pr-4 text-zinc-700 dark:text-zinc-300">{u.role}</td>
                  <td className="py-2 text-zinc-700 dark:text-zinc-300">{u.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <button
          type="button"
          onClick={() => mockAction("Change user role")}
          className="mt-4 rounded-full border border-zinc-300 px-4 py-2 text-base font-medium text-zinc-700 hover:bg-zinc-100 dark:border-slate-600 dark:text-zinc-200"
        >
          Change user role (mock)
        </button>
      </Card>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            Courses &amp; lessons editor
          </h2>
          <p className="mt-2 text-base leading-7 text-zinc-600 dark:text-zinc-400">
            4 categories, 4 starter lessons. Lesson content is edited in the
            real admin in a later phase.
          </p>
          <button
            type="button"
            onClick={() => mockAction("Edit lesson")}
            className="mt-4 rounded-full border border-zinc-300 px-4 py-2 text-base font-medium text-zinc-700 hover:bg-zinc-100 dark:border-slate-600 dark:text-zinc-200"
          >
            Edit lesson (mock)
          </button>
        </Card>
        <Card>
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            Vocabulary manager
          </h2>
          <p className="mt-2 text-base leading-7 text-zinc-600 dark:text-zinc-400">
            6 demo words with Bangla meanings. Word management arrives with
            the learning system in Phase 06.
          </p>
          <button
            type="button"
            onClick={() => mockAction("Add word")}
            className="mt-4 rounded-full border border-zinc-300 px-4 py-2 text-base font-medium text-zinc-700 hover:bg-zinc-100 dark:border-slate-600 dark:text-zinc-200"
          >
            Add word (mock)
          </button>
        </Card>
      </div>

      <Card className="mt-6">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
          Plans, limits &amp; pricing settings
        </h2>
        <ul className="mt-3 space-y-2 text-base text-zinc-700 dark:text-zinc-300">
          {MOCK_ADMIN.plans.map((p) => (
            <li key={p.name}>
              {p.name}: {p.aiPerDay} AI conversations/day, {p.grammarPerDay}{" "}
              grammar checks/day — {p.price}
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => mockAction("Save plan settings")}
          className="mt-4 rounded-full border border-zinc-300 px-4 py-2 text-base font-medium text-zinc-700 hover:bg-zinc-100 dark:border-slate-600 dark:text-zinc-200"
        >
          Save plan settings (mock)
        </button>
      </Card>

      <Card className="mt-6">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
          Activity logs
        </h2>
        <ul className="mt-3 space-y-2">
          {MOCK_ADMIN.activity.map((a) => (
            <li key={a.id} className="text-base text-zinc-700 dark:text-zinc-300">
              {a.text} — <span className="text-sm text-zinc-500 dark:text-zinc-400">{a.time}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
