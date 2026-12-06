/**
 * Placeholder types for the AI tutor (Phase 05).
 *
 * These shapes describe the intended Gemini integration only. No AI logic
 * exists in Phase 02, and no Gemini API call is made from this codebase.
 * The API key (`GEMINI_API_KEY`) is server-only — see lib/ai/README.md.
 */

export type EnglishLevel = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export interface AiTutorRequest {
  /** Internal server-generated request UUID (see PRD v1.5.2). */
  internalRequestId: string;
  /** The learner's CEFR level, used to adapt the tutor's language. */
  level: EnglishLevel;
  /** Conversation history sent to the model (server-side only). */
  messages: { role: "user" | "assistant"; content: string }[];
}

export interface AiTutorResponse {
  /** Internal server-generated request UUID, echoed from the request. */
  internalRequestId: string;
  /** The tutor's reply text. */
  reply: string;
  /** Optional Bangla explanation, when the tutor explains a concept. */
  banglaExplanation?: string;
}
