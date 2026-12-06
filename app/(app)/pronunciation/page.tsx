"use client";

import { useRef, useState } from "react";
import { MOCK_PRONUNCIATION } from "@/lib/mock-data";
import { Card, PageHeader, SampleDataNote } from "@/components/ui";
import { isSpeechSynthesisSupported, speakText } from "@/lib/voice/browser-speech";

/**
 * Pronunciation practice (Phase 03, mock only).
 * Listen uses browser speech synthesis. "Record" captures audio in the
 * browser (MediaRecorder) for playback only — nothing is uploaded.
 * Feedback is honest TRANSCRIPT comparison only, never phoneme scoring:
 * the learner compares what they hear in their own recording with the
 * target sentence, or types what they said.
 */
export default function PronunciationPage() {
  const [selectedId, setSelectedId] = useState(MOCK_PRONUNCIATION[0].id);
  const [recording, setRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [typed, setTyped] = useState("");
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const sentence =
    MOCK_PRONUNCIATION.find((s) => s.id === selectedId) ??
    MOCK_PRONUNCIATION[0];

  async function startRecording() {
    setError("");
    if (!navigator.mediaDevices?.getUserMedia) {
      setError("Microphone recording is not available in this browser.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      recorderRef.current = recorder;
      chunksRef.current = [];
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType });
        setAudioUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach((t) => t.stop());
      };
      recorder.start();
      setRecording(true);
    } catch {
      setError(
        "Microphone permission was not granted. You can still listen and practise by reading aloud.",
      );
    }
  }

  function stopRecording() {
    recorderRef.current?.stop();
    setRecording(false);
  }

  function compare() {
    const target = sentence.sentence.toLowerCase().replace(/[^a-z ]/g, "").split(/\s+/);
    const said = typed.toLowerCase().replace(/[^a-z ]/g, "").split(/\s+/).filter(Boolean);
    if (said.length === 0) {
      setFeedback("Type what you said first, then compare.");
      return;
    }
    const matched = target.filter((w) => said.includes(w)).length;
    const percent = Math.round((matched / target.length) * 100);
    setFeedback(
      `Transcript comparison only (not phoneme scoring): about ${percent}% of the target words appear in what you typed. Listen to your recording and compare the rhythm and sounds yourself.`,
    );
  }

  return (
    <div>
      <PageHeader
        title="Pronunciation Practice"
        subtitle="Listen, repeat, and compare. Demo only — feedback is transcript comparison, never phoneme-level scoring."
      />
      <SampleDataNote text="target sentences below are hard-coded sample content." />

      <label htmlFor="sentence" className="mt-6 block text-base font-medium text-zinc-700 dark:text-zinc-300">
        Choose a sentence
      </label>
      <select
        id="sentence"
        value={selectedId}
        onChange={(e) => {
          setSelectedId(e.target.value);
          setAudioUrl(null);
          setFeedback("");
          setTyped("");
        }}
        className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-base text-zinc-900 sm:w-auto dark:border-slate-600 dark:bg-slate-800 dark:text-zinc-50"
      >
        {MOCK_PRONUNCIATION.map((s) => (
          <option key={s.id} value={s.id}>
            {s.sentence}
          </option>
        ))}
      </select>

      <Card className="mt-6">
        <p className="text-xl font-semibold leading-8 text-zinc-900 dark:text-zinc-50">
          {sentence.sentence}
        </p>
        <p className="mt-1 text-base text-zinc-600 dark:text-zinc-400">
          {sentence.bangla}
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              if (!isSpeechSynthesisSupported()) {
                setError("Speech playback is not available in this browser.");
                return;
              }
              speakText(sentence.sentence);
            }}
            className="rounded-full bg-emerald-600 px-5 py-2.5 text-base font-semibold text-white hover:bg-emerald-700"
          >
            Listen to correct pronunciation
          </button>
          <button
            type="button"
            onClick={recording ? stopRecording : startRecording}
            aria-label={recording ? "Stop recording" : "Record my attempt"}
            className={`rounded-full px-5 py-2.5 text-base font-semibold text-white ${
              recording ? "bg-red-600" : "bg-zinc-800 hover:bg-zinc-700 dark:bg-slate-600"
            }`}
          >
            {recording ? "Stop recording" : "Record my attempt"}
          </button>
        </div>
        {error ? (
          <p role="status" className="mt-4 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-800 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-200">
            {error}
          </p>
        ) : null}
        {audioUrl ? (
          <div className="mt-4">
            <p className="text-base font-medium text-zinc-700 dark:text-zinc-300">
              Your recording (stored only in this browser tab):
            </p>
            <audio controls src={audioUrl} className="mt-2 w-full" />
          </div>
        ) : null}
      </Card>

      <Card className="mt-6">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
          Compare what you said
        </h2>
        <p className="mt-1 text-base text-zinc-600 dark:text-zinc-400">
          Type the words you said, then compare them with the target sentence.
          This is transcript comparison only — it does not score your sounds.
        </p>
        <label htmlFor="typed" className="mt-3 block text-base font-medium text-zinc-700 dark:text-zinc-300">
          What I said
        </label>
        <input
          id="typed"
          type="text"
          value={typed}
          onChange={(e) => setTyped(e.target.value)}
          placeholder="Type the sentence as you said it…"
          className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-base text-zinc-900 dark:border-slate-600 dark:bg-slate-800 dark:text-zinc-50"
        />
        <button
          type="button"
          onClick={compare}
          className="mt-4 rounded-full bg-emerald-600 px-5 py-2.5 text-base font-semibold text-white hover:bg-emerald-700"
        >
          Compare
        </button>
        {feedback ? (
          <p role="status" className="mt-4 rounded-lg bg-emerald-50 px-4 py-3 text-base leading-7 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200">
            {feedback}
          </p>
        ) : null}
      </Card>
    </div>
  );
}
