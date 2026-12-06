import Link from "next/link";
import { notFound } from "next/navigation";
import { MOCK_LESSONS } from "@/lib/mock-data";
import { Card, SampleDataNote } from "@/components/ui";
import LessonQuiz from "@/components/LessonQuiz";

/**
 * Lesson page (Phase 03, mock only): objective, Bangla explanation,
 * examples, practice and a quiz with instant score and feedback.
 * Server component — the quiz interactivity lives in LessonQuiz.
 * All content is hard-coded sample content; nothing is stored or graded
 * on a server.
 */
export function generateStaticParams() {
  return MOCK_LESSONS.map((lesson) => ({ slug: lesson.slug }));
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = MOCK_LESSONS.find((l) => l.slug === slug);
  if (!lesson) notFound();

  return (
    <div>
      <Link href="/courses" className="text-base text-emerald-600 underline dark:text-emerald-400">
        ← Back to courses
      </Link>
      <h1 className="mt-4 text-2xl font-bold text-zinc-900 sm:text-3xl dark:text-zinc-50">
        {lesson.title}
      </h1>
      <p className="mt-1 text-base text-zinc-500 dark:text-zinc-400">
        {lesson.category} · Level {lesson.level}
      </p>
      <SampleDataNote text="this lesson is hard-coded sample content." />

      <Card className="mt-6">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
          Learning objective
        </h2>
        <p className="mt-2 text-base leading-7 text-zinc-600 dark:text-zinc-400">
          {lesson.objective}
        </p>
        <h2 className="mt-6 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
          Bangla explanation
        </h2>
        <p className="mt-2 text-base leading-7 text-zinc-700 dark:text-zinc-300">
          {lesson.banglaExplanation}
        </p>
        <h2 className="mt-6 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
          Examples
        </h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-base leading-7 text-zinc-700 dark:text-zinc-300">
          {lesson.examples.map((ex) => (
            <li key={ex}>{ex}</li>
          ))}
        </ul>
        <h2 className="mt-6 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
          Practice
        </h2>
        <p className="mt-2 text-base leading-7 text-zinc-700 dark:text-zinc-300">
          {lesson.practice}
        </p>
      </Card>

      <Card className="mt-6">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
          Quiz — instant score
        </h2>
        <LessonQuiz quiz={lesson.quiz} />
      </Card>
    </div>
  );
}
