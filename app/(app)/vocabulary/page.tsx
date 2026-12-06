"use client";

import { useState } from "react";
import { MOCK_VOCABULARY } from "@/lib/mock-data";
import { Card, PageHeader, SampleDataNote } from "@/components/ui";
import { isSpeechSynthesisSupported, speakText } from "@/lib/voice/browser-speech";

/**
 * Vocabulary builder UI (Phase 03, mock only). Words are hard-coded demo
 * data. Favourites live only in this page's local state — nothing is
 * saved to a server. Spaced repetition arrives in Phase 06.
 */
export default function VocabularyPage() {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [favourites, setFavourites] = useState<Record<string, boolean>>({});
  const [playMessage, setPlayMessage] = useState("");

  const favouriteWords = MOCK_VOCABULARY.filter((w) => favourites[w.id]);

  return (
    <div>
      <PageHeader
        title="Vocabulary Builder"
        subtitle="Daily words with Bangla meanings, examples and favourites. Demo only — words are hard-coded sample data."
      />
      <SampleDataNote />

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {MOCK_VOCABULARY.map((word) => {
          const isOpen = revealed[word.id] ?? false;
          const isFav = favourites[word.id] ?? false;
          return (
            <Card key={word.id}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
                    {word.word}
                  </h2>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">
                    Pronunciation: {word.pronunciation}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setFavourites((prev) => ({ ...prev, [word.id]: !isFav }))
                  }
                  aria-pressed={isFav}
                  aria-label={isFav ? `Remove ${word.word} from favourites` : `Save ${word.word} as favourite`}
                  className={`rounded-full border px-3 py-1.5 text-sm font-medium ${
                    isFav
                      ? "border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                      : "border-zinc-300 text-zinc-600 hover:bg-zinc-100 dark:border-slate-600 dark:text-zinc-300"
                  }`}
                >
                  {isFav ? "Saved" : "Save word"}
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (!isSpeechSynthesisSupported()) {
                    setPlayMessage(
                      "Pronunciation playback is not available in this browser.",
                    );
                    return;
                  }
                  setPlayMessage("");
                  speakText(word.word);
                }}
                className="mt-3 rounded-full border border-zinc-300 px-3 py-1.5 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-slate-600 dark:text-zinc-200"
              >
                Play pronunciation
              </button>

              <button
                type="button"
                onClick={() =>
                  setRevealed((prev) => ({ ...prev, [word.id]: !isOpen }))
                }
                className="mt-3 ml-2 rounded-full border border-zinc-300 px-3 py-1.5 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-slate-600 dark:text-zinc-200"
              >
                {isOpen ? "Hide meaning" : "Show meaning"}
              </button>

              {isOpen && (
                <div className="mt-4 space-y-2 text-base leading-7 text-zinc-700 dark:text-zinc-300">
                  <p>
                    <strong>Bangla meaning:</strong> {word.bangla}
                  </p>
                  <p>
                    <strong>Example:</strong> {word.example}
                  </p>
                  <p>
                    <strong>Synonyms:</strong> {word.synonyms.join(", ")}
                  </p>
                  <p>
                    <strong>Antonyms:</strong> {word.antonyms.join(", ")}
                  </p>
                </div>
              )}
            </Card>
          );
        })}
      </div>

      {playMessage ? (
        <p role="status" className="mt-4 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-800 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-200">
          {playMessage}
        </p>
      ) : null}

      <Card className="mt-6">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
          Revision list — your favourites
        </h2>
        {favouriteWords.length === 0 ? (
          <p className="mt-2 text-base text-zinc-600 dark:text-zinc-400">
            No favourites yet. Tap “Save word” on a card to add it here. (Local
            demo state only — favourites are not saved to a server.)
          </p>
        ) : (
          <ul className="mt-3 list-disc space-y-1 pl-5 text-base text-zinc-700 dark:text-zinc-300">
            {favouriteWords.map((w) => (
              <li key={w.id}>
                {w.word} — {w.bangla}
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
