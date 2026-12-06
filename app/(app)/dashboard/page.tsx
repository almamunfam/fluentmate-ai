import Link from "next/link";
import { MOCK_DASHBOARD, MOCK_LEARNER } from "@/lib/mock-data";
import { Card, PageHeader, ProgressBar, SampleDataNote, StatCard } from "@/components/ui";

/** Student dashboard (Phase 03, mock data only — figures labelled sample). */
export default function DashboardPage() {
  const d = MOCK_DASHBOARD;
  return (
    <div>
      <PageHeader
        title={`Welcome back, ${MOCK_LEARNER.name}`}
        subtitle={`Your level is ${MOCK_LEARNER.level} — keep your ${d.streakDays}-day streak going.`}
      />
      <SampleDataNote />

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Daily goal" value={`${d.minutesToday}/${d.dailyGoalMinutes} min`} sub="minutes today" />
        <StatCard label="Learning streak" value={`${d.streakDays} days`} sub="keep it going" />
        <StatCard label="Total practice time" value={`${d.totalPracticeMinutes} min`} sub="all time" />
        <StatCard label="Grammar accuracy" value={`${d.grammarAccuracyPercent}%`} sub="last 30 days" />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            Today&apos;s goal
          </h2>
          <div className="mt-4">
            <ProgressBar value={d.minutesToday} max={d.dailyGoalMinutes} label="Minutes practised today" />
          </div>
          <div className="mt-6 space-y-4">
            <ProgressBar value={d.wordsLearned} max={300} label="Vocabulary progress (words learned)" />
            <p className="text-base text-zinc-600 dark:text-zinc-400">
              Speaking activity: {d.speakingSessionsThisWeek} sessions this
              week, {d.conversationsTotal} conversations in total.
            </p>
          </div>
        </Card>

        <Card>
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            Recommended next lesson
          </h2>
          <p className="mt-2 text-base leading-7 text-zinc-600 dark:text-zinc-400">
            {d.recommendedNextLesson.title} — {d.recommendedNextLesson.category}
          </p>
          <Link
            href={d.recommendedNextLesson.href}
            className="mt-4 inline-block rounded-full bg-emerald-600 px-5 py-2.5 text-base font-semibold text-white hover:bg-emerald-700"
          >
            Start lesson
          </Link>
          <h3 className="mt-6 text-base font-semibold text-zinc-900 dark:text-zinc-50">
            Mistakes to practise (sample)
          </h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-base text-zinc-600 dark:text-zinc-400">
            {d.recurringMistakes.map((m) => (
              <li key={m.id}>
                {m.pattern} — seen {m.count} times
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card className="mt-6">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
          Recent activities
        </h2>
        <ul className="mt-3 space-y-2">
          {d.recentActivities.map((a) => (
            <li key={a.id} className="flex flex-col gap-0.5 border-b border-zinc-100 pb-2 text-base last:border-0 dark:border-slate-800">
              <span className="text-zinc-800 dark:text-zinc-100">{a.text}</span>
              <span className="text-sm text-zinc-500 dark:text-zinc-400">{a.time}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
