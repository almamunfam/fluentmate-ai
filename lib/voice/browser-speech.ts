/**
 * Browser speech helpers (UI-only, Phase 03).
 *
 * Uses the Web Speech API (SpeechRecognition / speechSynthesis) only when
 * the browser actually provides it. Nothing is recorded, uploaded, or sent
 * to a server. When the API is unavailable the caller must show the text
 * fallback — voice is never required to learn.
 */

export function isSpeechRecognitionSupported(): boolean {
  if (typeof window === "undefined") return false;
  const w = window as unknown as Record<string, unknown>;
  return typeof w.SpeechRecognition === "function" ||
    typeof w.webkitSpeechRecognition === "function";
}

export function isSpeechSynthesisSupported(): boolean {
  if (typeof window === "undefined") return false;
  return "speechSynthesis" in window;
}

/** Speak text aloud with the browser's speech synthesis, if available. */
export function speakText(text: string, lang = "en-US"): boolean {
  if (!isSpeechSynthesisSupported()) return false;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang;
  window.speechSynthesis.speak(utterance);
  return true;
}

export function stopSpeaking(): void {
  if (isSpeechSynthesisSupported()) window.speechSynthesis.cancel();
}

type RecognitionConstructor = new () => {
  lang: string;
  interimResults: boolean;
  onresult: ((event: {
    results: ArrayLike<ArrayLike<{ transcript: string }>>;
  }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};

/**
 * Listen for one turn of speech and call `onResult` with the final
 * transcript. Returns a stop function, or null when unsupported.
 */
export function startListening(
  onResult: (transcript: string) => void,
  onError: () => void,
): (() => void) | null {
  if (!isSpeechRecognitionSupported()) return null;
  const w = window as unknown as Record<string, unknown>;
  const Ctor = (w.SpeechRecognition ?? w.webkitSpeechRecognition) as
    | RecognitionConstructor
    | undefined;
  if (!Ctor) return null;
  const recognition = new Ctor();
  recognition.lang = "en-US";
  recognition.interimResults = false;
  recognition.onresult = (event) => {
    const last = event.results[event.results.length - 1];
    const transcript = last?.[0]?.transcript ?? "";
    if (transcript.trim()) onResult(transcript.trim());
  };
  recognition.onerror = () => onError();
  recognition.onend = () => undefined;
  try {
    recognition.start();
  } catch {
    onError();
    return null;
  }
  return () => {
    try {
      recognition.stop();
    } catch {
      /* Already stopped. */
    }
  };
}
