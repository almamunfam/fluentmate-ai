import { MOCK_PROGRESS } from "@/lib/mock-data";
import { Card, PageHeader, SampleDataNote } from "@/components/ui";

/** Progress and learning report (Phase 03, mock data only). */
export default function ProgressPage() {
  const p = MOCK_PROGRESS;
  const maxWords = Math.max(...p.vocabularyGrowth.map((w) => w.words));
  return (
    <div>
      <PageHeader
        title="Your Progress"
        subtitle="Streaks, mistakes, vocabulary growth and your learning report. Demo only — all figures are sample data."
      />
      <SampleDataNote />

      <Card className="mt-6">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
          Streak calendar (this week, sample)
        </h2>
        <div className="mt-4 grid grid-cols-7 gap-2" role="list" aria-label="Days practised this week">
          {p.streakCalendar.map((d) => (
            <div
              key={d.day}
              role="listitem"
              className={`rounded-xl border p-3 text-center ${
                d.done
                  ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950"
                  : "border-zinc-200 dark:border-slate-700"
              }`}
            >
              <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{d.day}</p>
              <p className="mt-1 text-base font-semibold text-zinc-900 dark:text-zinc-50">
                {d.done ? "Done" : "Missed"}
              </p>
            </div>
          ))}
        </div>
      </Card>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            Mistakes by type (sample)
          </h2>
          <ul className="mt-4 space-y-3">
            {p.errorTrend.map((e) => (
              <li key={e.type}>
                <div className="flex justify-between text-base">
                  <span className="text-zinc-700 dark:text-zinc-300">{e.type}</span>
                  <span className="font-semibold text-zinc-900 dark:text-zinc-50">{e.count}</span>
                </div>
                <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-slate-700">
                  <div className="h-full rounded-full bg-emerald-500" style={{ width: `${(e.count / 8) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            Vocabulary growth (sample)
          </h2>
          <ul className="mt-4 space-y-3">
            {p.vocabularyGrowth.map((w) => (
              <li key={w.week}>
                <div className="flex justify-between text-base">
                  <span className="text-zinc-700 dark:text-zinc-300">{w.week}</span>
                  <span className="font-semibold text-zinc-900 dark:text-zinc-50">{w.words} words</span>
                </div>
                <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-slate-700">
                  <div className="h-full rounded-full bg-emerald-500" style={{ width: `${(w.words / maxWords) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card className="mt-6">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
          Learning report (sample)
        </h2>
        <dl className="mt-4 space-y-3 text-base leading-7">
          <div>
            <dt className="font-semibold text-zinc-900 dark:text-zinc-50">Grammar improvement</dt>
            <dd className="text-zinc-700 dark:text-zinc-300">{p.report.grammarImprovement}</dd>
          </div>
          <div>
            <dt className="font-semibold text-zinc-900 dark:text-zinc-50">Speaking activity</dt>
            <dd className="text-zinc-700 dark:text-zinc-300">{p.report.speakingActivity}</dd>
          </div>
          <div>
            <dt className="font-semibold text-zinc-900 dark:text-zinc-50">Vocabulary growth</dt>
            <dd className="text-zinc-700 dark:text-zinc-300">{p.report.vocabularyGrowth}</dd>
          </div>
          <div>
            <dt className="font-semibold text-zinc-900 dark:text-zinc-50">Common mistakes</dt>
            <dd className="text-zinc-700 dark:text-zinc-300">{p.report.commonMistakes}</dd>
          </div>
          <div>
            <dt className="font-semibold text-zinc-900 dark:text-zinc-50">Recommended next steps</dt>
            <dd className="text-zinc-700 dark:text-zinc-300">{p.report.nextSteps}</dd>
          </div>
        </dl>
        <p className="mt-4 text-sm text-zinc-500 dark:text-zinc-400">
          Real reports are built from actual database aggregates in Phase 06 —
          this demo report is hard-coded sample text.
        </p>
      </Card>
    </div>
  );
}
