"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { MOCK_SPEAKING_SCENARIOS } from "@/lib/mock-data";
import { Card, PageHeader, SampleDataNote } from "@/components/ui";
import {
  isSpeechRecognitionSupported,
  isSpeechSynthesisSupported,
  speakText,
  startListening,
} from "@/lib/voice/browser-speech";

interface ChatMessage {
  id: number;
  role: "tutor" | "user";
  text: string;
  bangla?: string;
}

/** Browser capabilities never change during a session — no subscription needed. */
function subscribeNoop(): () => void {
  return () => {};
}

/**
 * AI Speaking Partner UI (Phase 03, mock only).
 * - The mic uses the browser Web Speech API only when available; otherwise
 *   the text fallback is shown. No audio is recorded or uploaded.
 * - "Tutor replies" are pre-written mock replies from lib/mock-data.ts —
 *   there is NO AI conversation here (Gemini arrives in Phase 05).
 */
export default function SpeakingPage() {
  const [scenarioId, setScenarioId] = useState(MOCK_SPEAKING_SCENARIOS[0].id);
  const scenario =
    MOCK_SPEAKING_SCENARIOS.find((s) => s.id === scenarioId) ??
    MOCK_SPEAKING_SCENARIOS[0];
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 0, role: "tutor", text: scenario.opener },
  ]);
  const [input, setInput] = useState("");
  const [listening, setListening] = useState(false);
  const [micError, setMicError] = useState("");
  const [showCorrection, setShowCorrection] = useState(false);
  const [ended, setEnded] = useState(false);
  const stopRef = useRef<(() => void) | null>(null);
  const idRef = useRef(1);

  // Browser capability checks must not run during the server render (no
  // window there) or the first client render would differ from the server
  // HTML and React would raise a hydration error. useSyncExternalStore
  // gives the server snapshot (false) during SSR/hydration and the real
  // browser value afterwards. First render (both sides) shows the text
  // fallback; the mic button appears once the client value is read.
  const speechSupported = useSyncExternalStore(
    subscribeNoop,
    isSpeechRecognitionSupported,
    () => false,
  );
  const ttsSupported = useSyncExternalStore(
    subscribeNoop,
    isSpeechSynthesisSupported,
    () => false,
  );

  function tutorReply() {
    const reply = scenario.replies[0];
    const id = idRef.current++;
    setMessages((prev) => [
      ...prev,
      { id, role: "tutor", text: reply.reply, bangla: reply.bangla },
    ]);
    setShowCorrection(true);
  }

  function sendText(text: string) {
    const clean = text.trim();
    if (!clean) return;
    const id = idRef.current++;
    setMessages((prev) => [...prev, { id, role: "user", text: clean }]);
    setInput("");
    window.setTimeout(tutorReply, 500);
  }

  function startMic() {
    setMicError("");
    const stop = startListening(
      (transcript) => {
        setListening(false);
        sendText(transcript);
      },
      () => {
        setListening(false);
        setMicError(
          "Microphone or speech recognition is not available in this browser. Please use the text box below instead.",
        );
      },
    );
    if (stop) {
      stopRef.current = stop;
      setListening(true);
    } else {
      setMicError(
        "Speech recognition is not supported in this browser. Please use the text box below instead.",
      );
    }
  }

  function stopMic() {
    stopRef.current?.();
    stopRef.current = null;
    setListening(false);
  }

  function changeScenario(id: string) {
    const next =
      MOCK_SPEAKING_SCENARIOS.find((s) => s.id === id) ??
      MOCK_SPEAKING_SCENARIOS[0];
    setScenarioId(id);
    setMessages([{ id: 0, role: "tutor", text: next.opener }]);
    setShowCorrection(false);
    setEnded(false);
  }

  const userTurns = messages.filter((m) => m.role === "user").length;

  return (
    <div>
      <PageHeader
        title="AI Speaking Partner"
        subtitle="Practise speaking in real Bangladeshi situations. Demo only — replies are pre-written mock replies, not a real AI conversation."
      />
      <SampleDataNote text="the tutor replies below are pre-written demo replies." />

      <div className="mt-6">
        <label htmlFor="scenario" className="text-base font-medium text-zinc-700 dark:text-zinc-300">
          Choose a scenario
        </label>
        <select
          id="scenario"
          value={scenarioId}
          onChange={(e) => changeScenario(e.target.value)}
          className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-base text-zinc-900 sm:w-auto dark:border-slate-600 dark:bg-slate-800 dark:text-zinc-50"
        >
          {MOCK_SPEAKING_SCENARIOS.map((s) => (
            <option key={s.id} value={s.id}>
              {s.title} — {s.bangla}
            </option>
          ))}
        </select>
      </div>

      <Card className="mt-6">
        <div className="flex min-h-64 flex-col gap-3" aria-live="polite">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`max-w-[85%] rounded-2xl px-4 py-3 text-base leading-7 ${
                m.role === "tutor"
                  ? "self-start bg-zinc-100 text-zinc-800 dark:bg-slate-800 dark:text-zinc-100"
                  : "self-end bg-emerald-600 text-white"
              }`}
            >
              <p>{m.text}</p>
              {m.bangla ? (
                <p className="mt-1 text-sm opacity-80">{m.bangla}</p>
              ) : null}
              {m.role === "tutor" && (
                <button
                  type="button"
                  onClick={() => {
                    if (!ttsSupported) {
                      setMicError(
                        "Speech playback is not available in this browser.",
                      );
                      return;
                    }
                    speakText(m.text);
                  }}
                  className="mt-2 rounded-full border border-zinc-300 px-3 py-1 text-sm font-medium hover:bg-white dark:border-slate-600"
                >
                  Play reply aloud
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-col items-center gap-3 border-t border-zinc-100 pt-6 dark:border-slate-800">
          {speechSupported ? (
            <button
              type="button"
              onClick={listening ? stopMic : startMic}
              aria-label={listening ? "Stop listening" : "Start speaking"}
              className={`h-20 w-20 rounded-full text-base font-semibold text-white ${
                listening ? "bg-red-600" : "bg-emerald-600 hover:bg-emerald-700"
              }`}
            >
              {listening ? "Stop" : "Speak"}
            </button>
          ) : (
            <p className="rounded-lg bg-zinc-100 px-4 py-2 text-base text-zinc-700 dark:bg-slate-800 dark:text-zinc-300">
              Microphone speech is not supported in this browser — please type
              below instead.
            </p>
          )}
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            {listening
              ? "Listening… speak now, then pause."
              : "Tap Speak to talk, or type your message below."}
          </p>
          {micError ? (
            <p role="status" className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-800 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-200">
              {micError}
            </p>
          ) : null}
        </div>

        <form
          className="mt-4 flex flex-col gap-3 sm:flex-row"
          onSubmit={(e) => {
            e.preventDefault();
            sendText(input);
          }}
        >
          <label htmlFor="chat-input" className="sr-only">
            Type your message
          </label>
          <input
            id="chat-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type in English, or ask in Bangla…"
            className="flex-1 rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-base text-zinc-900 dark:border-slate-600 dark:bg-slate-800 dark:text-zinc-50"
          />
          <button
            type="submit"
            className="rounded-full bg-emerald-600 px-5 py-2.5 text-base font-semibold text-white hover:bg-emerald-700"
          >
            Send
          </button>
        </form>

        {showCorrection && (
          <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-900 dark:bg-emerald-950">
            <button
              type="button"
              onClick={() => setShowCorrection((v) => !v)}
              className="text-base font-semibold text-emerald-800 dark:text-emerald-200"
            >
              Correction card (tap to hide or show)
            </button>
            <div className="mt-2 text-base leading-7 text-zinc-700 dark:text-zinc-300">
              <p>
                <strong>Tip:</strong> In the demo, the tutor gives one gentle
                correction per turn and then keeps the conversation going.
              </p>
              <p className="mt-1">
                Example: &ldquo;Today I go to market.&rdquo; → &ldquo;Today I went
                to the market.&rdquo; — অতীতে বাজারে গিয়েছিলে, তাই went ব্যবহার
                করতে হবে।
              </p>
            </div>
          </div>
        )}

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={() => setEnded(true)}
            className="rounded-full border border-zinc-300 px-5 py-2.5 text-base font-medium text-zinc-700 hover:bg-zinc-100 dark:border-slate-600 dark:text-zinc-200"
          >
            End session
          </button>
        </div>
        {ended && (
          <div className="mt-4 rounded-xl border border-zinc-200 p-4 dark:border-slate-700" role="status">
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
              Session summary (demo)
            </h2>
            <p className="mt-1 text-base text-zinc-600 dark:text-zinc-400">
              Scenario: {scenario.title} · You spoke {userTurns} turn
              {userTurns === 1 ? "" : "s"} · 1 gentle correction shown.
            </p>
            <p className="mt-1 text-base text-zinc-600 dark:text-zinc-400">
              Keep practising daily — your real progress will be tracked from
              Phase 06.
            </p>
          </div>
        )}
      </Card>
    </div>
  );
}
