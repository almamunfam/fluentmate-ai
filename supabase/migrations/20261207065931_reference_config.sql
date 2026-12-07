-- FluentMate AI — Phase 04, Stage S-02, migration M1: reference/config tables.
-- Blueprint §4 (M1), §3 contract rows 3, 16, 17, 25; RLS per §5.2.
--
-- Tables: learning_levels, subscription_plans, usage_limits, model_pricing.
-- RLS is enabled on every table IN THIS MIGRATION (no table ever exists
-- without RLS, even briefly — Blueprint §4).
-- Conventions (§3): id uuid PRIMARY KEY DEFAULT gen_random_uuid();
-- created_at / updated_at timestamptz NOT NULL DEFAULT now(); every
-- foreign key is indexed (usage_limits.plan_code is covered by its UNIQUE
-- index as the leftmost column).
--
-- Seeds:
-- - learning_levels: A1–C2 with the titles/descriptions from the accepted
--   Phase 03 UI (lib/mock-data.ts). No values invented.
-- - subscription_plans: free / premium — titles as shown on the accepted
--   landing page ("Free vs Premium"). price_settings '{}' (config, never
--   hardcoded prices).
-- - usage_limits: NO seed rows. Initial limit values are Open Question
--   OQ-5, due before Stage S-06 — no limit value is invented here.
--   The table exists so later stages can reference it; rows are seeded
--   at Stage S-06 once the Product Owner supplies OQ-5.
-- - model_pricing: exactly ONE row — the approved unconfigured seed
--   (Blueprint §10.5). provider/model 'unconfigured', version
--   'v0-unconfigured', all prices 0 (0 = "not configured", never "free"
--   and never a provider price). No Gemini model name or price invented.
--   OQ-3 (real model + prices) is answered before Phase 05.
--
-- Idempotency: all seed INSERTs use ON CONFLICT DO NOTHING, so a re-run
-- of this migration changes nothing.

-- 3. learning_levels (reference data)
CREATE TABLE public.learning_levels (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text NOT NULL CHECK (code IN ('A1', 'A2', 'B1', 'B2', 'C1', 'C2')),
  title text NOT NULL,
  description text,
  sort_order integer NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (code)
);
ALTER TABLE public.learning_levels ENABLE ROW LEVEL SECURITY;
CREATE POLICY "learning_levels_public_read" ON public.learning_levels
  FOR SELECT USING (true);
CREATE TRIGGER learning_levels_set_updated_at
  BEFORE UPDATE ON public.learning_levels
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 16. subscription_plans (plan definitions)
CREATE TABLE public.subscription_plans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text NOT NULL CHECK (code IN ('free', 'premium')),
  title text NOT NULL,
  price_settings jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (code)
);
ALTER TABLE public.subscription_plans ENABLE ROW LEVEL SECURITY;
CREATE POLICY "subscription_plans_public_read" ON public.subscription_plans
  FOR SELECT USING (true);
CREATE TRIGGER subscription_plans_set_updated_at
  BEFORE UPDATE ON public.subscription_plans
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 17. usage_limits (config only, no per-user counts)
CREATE TABLE public.usage_limits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  plan_code text NOT NULL REFERENCES public.subscription_plans (code) ON DELETE RESTRICT,
  feature text NOT NULL CHECK (feature IN ('chat', 'grammar', 'report', 'placement')),
  period text NOT NULL DEFAULT 'day',
  limit_value integer NOT NULL CHECK (limit_value >= 0),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (plan_code, feature, period)
);
ALTER TABLE public.usage_limits ENABLE ROW LEVEL SECURITY;
-- No policies: server-only (Blueprint §5.2). No client role can read or write.
CREATE TRIGGER usage_limits_set_updated_at
  BEFORE UPDATE ON public.usage_limits
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 25. model_pricing (versioned prices)
CREATE TABLE public.model_pricing (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  provider text NOT NULL,
  model text NOT NULL,
  pricing_version text NOT NULL,
  input_price_per_1m numeric NOT NULL CHECK (input_price_per_1m >= 0),
  output_price_per_1m numeric NOT NULL CHECK (output_price_per_1m >= 0),
  cached_price_per_1m numeric NOT NULL CHECK (cached_price_per_1m >= 0),
  effective_from timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (provider, model, pricing_version)
);
ALTER TABLE public.model_pricing ENABLE ROW LEVEL SECURITY;
-- No policies: server-only (Blueprint §5.2). Rows immutable once referenced
-- (enforced server-side per the Blueprint).
CREATE TRIGGER model_pricing_set_updated_at
  BEFORE UPDATE ON public.model_pricing
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Seeds: learning_levels A1–C2 (titles/descriptions from accepted Phase 03 UI)
INSERT INTO public.learning_levels (code, title, description, sort_order) VALUES
  ('A1', 'Beginner', 'First words and simple sentences.', 1),
  ('A2', 'Elementary', 'Everyday phrases and short talks.', 2),
  ('B1', 'Intermediate', 'Confident daily conversation.', 3),
  ('B2', 'Upper Intermediate', 'Work and study in English.', 4),
  ('C1', 'Advanced', 'Fluent, precise, professional.', 5),
  ('C2', 'Proficient', 'Near-native ease and nuance.', 6)
ON CONFLICT (code) DO NOTHING;

-- Seeds: subscription_plans (titles as on the accepted landing page)
INSERT INTO public.subscription_plans (code, title, price_settings) VALUES
  ('free', 'Free', '{}'::jsonb),
  ('premium', 'Premium', '{}'::jsonb)
ON CONFLICT (code) DO NOTHING;

-- usage_limits: NO seed rows (OQ-5 unanswered; due before Stage S-06).
-- Do not insert placeholder limits — a limit_value of 0 would mean
-- "blocked", not "unconfigured". Seeding happens at Stage S-06.

-- Seed: model_pricing — exactly one approved unconfigured row (Blueprint §10.5)
INSERT INTO public.model_pricing
  (provider, model, pricing_version, input_price_per_1m, output_price_per_1m, cached_price_per_1m, effective_from)
VALUES
  ('unconfigured', 'unconfigured', 'v0-unconfigured', 0, 0, 0, now())
ON CONFLICT (provider, model, pricing_version) DO NOTHING;
