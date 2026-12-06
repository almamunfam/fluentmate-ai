/**
 * Placeholder types for subscription limits (later phase).
 *
 * Plan limits are enforced server-side only, in a later phase (see
 * PRD v1.5.2). There is no quota or billing logic in Phase 02.
 */

export type SubscriptionPlan = "free" | "premium";

export type LimitFeature =
  | "ai_conversations"
  | "grammar_corrections"
  | "speaking_sessions";

/** Configurable limits for one plan (stored in `usage_limits`, Phase 04). */
export interface PlanLimits {
  plan: SubscriptionPlan;
  /** Maximum uses of a feature per day (Asia/Dhaka timezone). */
  dailyLimits: Record<LimitFeature, number>;
}

/** Daily per-user consumption (stored in `usage_counters`, Phase 04). */
export interface DailyUsageCounter {
  userId: string;
  /** Date in Asia/Dhaka timezone, format YYYY-MM-DD. */
  usageDate: string;
  feature: LimitFeature;
  used: number;
}
