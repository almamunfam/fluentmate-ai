# lib/limits — Usage limits (later phase)

Placeholder only. No quota or billing logic exists yet in Phase 02.

- Free and Premium plan limits are defined in the PRD (v1.5.2) and are
  enforced **server-side only** in a later phase.
- `usage_limits` (plan configuration) and `usage_counters` (daily
  per-user consumption) are separate database tables in the Phase 04
  schema; neither table exists yet.
- `types.ts` in this folder defines the intended limit shapes only.
- Never trust a limit or subscription status supplied by the frontend.
