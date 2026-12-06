"use client";

import { useState } from "react";
import { LEVELS, MOCK_LEARNER } from "@/lib/mock-data";
import { Card, PageHeader } from "@/components/ui";
import ThemeToggle from "@/components/ThemeToggle";

/**
 * Settings (Phase 03, UI only). Changes live only in this page's local
 * state — nothing is saved to a server or a profile (that is Phase 04).
 */
export default function SettingsPage() {
  const [name, setName] = useState(MOCK_LEARNER.name);
  const [level, setLevel] = useState(MOCK_LEARNER.level);
  const [goal, setGoal] = useState(MOCK_LEARNER.goals[0]);
  const [voiceMode, setVoiceMode] = useState<"voice" | "text">("voice");
  const [saved, setSaved] = useState("");

  return (
    <div>
      <PageHeader
        title="Settings"
        subtitle="Your profile, level, goals and preferences. Demo only — changes here are not saved anywhere."
      />
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">Profile</h2>
          <form
            className="mt-4 flex flex-col gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              setSaved("Demo only — nothing was saved to a server.");
            }}
          >
            <label className="flex flex-col gap-1 text-base font-medium text-zinc-700 dark:text-zinc-300">
              Full name
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-base text-zinc-900 dark:border-slate-600 dark:bg-slate-800 dark:text-zinc-50"
              />
            </label>
            <label className="flex flex-col gap-1 text-base font-medium text-zinc-700 dark:text-zinc-300">
              English level
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value as typeof level)}
                className="rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-base text-zinc-900 dark:border-slate-600 dark:bg-slate-800 dark:text-zinc-50"
              >
                {LEVELS.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.code} — {l.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1 text-base font-medium text-zinc-700 dark:text-zinc-300">
              Main learning goal
              <input
                type="text"
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                className="rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-base text-zinc-900 dark:border-slate-600 dark:bg-slate-800 dark:text-zinc-50"
              />
            </label>
            <button
              type="submit"
              className="rounded-full bg-emerald-600 px-5 py-2.5 text-base font-semibold text-white hover:bg-emerald-700"
            >
              Save settings
            </button>
          </form>
          {saved ? (
            <p role="status" className="mt-4 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-800 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-200">
              {saved}
            </p>
          ) : null}
        </Card>

        <div className="flex flex-col gap-4">
          <Card>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">Theme</h2>
            <p className="mt-1 text-base text-zinc-600 dark:text-zinc-400">
              Dark is the default approved look. Switch anytime — the choice is
              kept only in this browser.
            </p>
            <div className="mt-3">
              <ThemeToggle />
            </div>
          </Card>
          <Card>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
              Speaking preference
            </h2>
            <div className="mt-3 flex flex-col gap-2">
              <label className="flex items-center gap-2 text-base text-zinc-700 dark:text-zinc-300">
                <input
                  type="radio"
                  name="voice-mode"
                  checked={voiceMode === "voice"}
                  onChange={() => setVoiceMode("voice")}
                />
                Voice first (browser speech, text fallback)
              </label>
              <label className="flex items-center gap-2 text-base text-zinc-700 dark:text-zinc-300">
                <input
                  type="radio"
                  name="voice-mode"
                  checked={voiceMode === "text"}
                  onChange={() => setVoiceMode("text")}
                />
                Text only
              </label>
            </div>
            <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">
              Real voice settings are stored with your profile in Phase 04.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
