/**
 * Shared type exports (Phase 02 setup).
 *
 * Only placeholder types exist here so far. Real domain types arrive with
 * their phases: database types in Phase 04, AI types in Phase 05.
 */

export type { Database, Json } from "./database";
export type { AiTutorRequest, AiTutorResponse, EnglishLevel } from "@/lib/ai/types";
export type {
  VoiceInputMode,
  VoiceProvider,
  VoiceProviderKind,
  VoiceProviderStatus,
} from "@/lib/voice/types";
export type {
  DailyUsageCounter,
  LimitFeature,
  PlanLimits,
  SubscriptionPlan,
} from "@/lib/limits/types";
