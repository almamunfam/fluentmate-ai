/**
 * Placeholder voice-provider abstraction (Phase 05).
 *
 * MVP: turn-based browser speech (speech recognition + speech synthesis),
 * with a text-chat fallback. Real-time streaming voice is a future
 * feature and must be added behind this same interface, without
 * redesigning the application (see PRD v1.5.2).
 *
 * This file defines types and an interface only. There is no voice
 * implementation in Phase 02.
 */

export type VoiceInputMode = "browser-speech" | "text";

export type VoiceProviderKind = "browser-speech";

export type VoiceProviderStatus =
  | "idle"
  | "listening"
  | "speaking"
  | "unavailable";

export interface VoiceProvider {
  /** Provider kind. MVP only supports "browser-speech". */
  readonly kind: VoiceProviderKind;

  /** Current provider status. */
  readonly status: VoiceProviderStatus;

  /**
   * Start listening for one turn of speech. Calls `onResult` once with
   * the recognised transcript. Implementations must not keep audio.
   */
  startListening(onResult: (transcript: string) => void): void;

  /** Stop listening for the current turn. */
  stopListening(): void;

  /** Speak the given text aloud (browser speech synthesis in the MVP). */
  speak(text: string, lang?: string): void;

  /** Cancel any speech currently being spoken. */
  cancelSpeech(): void;
}
