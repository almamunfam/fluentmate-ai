import Link from "next/link";
import { MOCK_COURSES, MOCK_LESSONS } from "@/lib/mock-data";
import { Card, PageHeader, SampleDataNote } from "@/components/ui";

/** Courses index (Phase 03, mock only). Starter lessons are hard-coded. */
export default function CoursesPage() {
  return (
    <div>
      <PageHeader
        title="Courses"
        subtitle="Structured lessons in Grammar, Speaking, Vocabulary and Writing. Demo only — starter lessons are hard-coded sample content."
      />
      <SampleDataNote />
      {MOCK_COURSES.map((course) => (
        <section key={course.category} className="mt-8" aria-labelledby={course.category}>
          <h2 id={course.category} className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
            {course.category}
          </h2>
          <p className="mt-1 text-base text-zinc-600 dark:text-zinc-400">{course.blurb}</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {MOCK_LESSONS.filter((l) => l.category === course.category).map(
              (lesson) => (
                <Card key={lesson.slug}>
                  <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                    {lesson.title}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                    Level {lesson.level}
                  </p>
                  <p className="mt-2 text-base leading-7 text-zinc-600 dark:text-zinc-400">
                    {lesson.objective}
                  </p>
                  <Link
                    href={`/courses/${lesson.slug}`}
                    className="mt-4 inline-block rounded-full bg-emerald-600 px-4 py-2 text-base font-semibold text-white hover:bg-emerald-700"
                  >
                    Open lesson
                  </Link>
                </Card>
              ),
            )}
          </div>
        </section>
      ))}
    </div>
  );
}
