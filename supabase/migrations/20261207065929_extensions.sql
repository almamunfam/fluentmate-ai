-- FluentMate AI — Phase 04, Stage S-02, migration M0: extensions.
-- Blueprint §4 (M0). Enables the extensions the schema depends on and
-- defines the shared set_updated_at() trigger helper.
--
-- pgcrypto: UUID generation helper (gen_random_uuid() is core in PG13+;
-- the extension is enabled per the Blueprint for completeness).
-- pg_cron: job scheduler — already enabled on the real project via the
-- dashboard (schema pg_catalog, v1.6.4); this statement is a no-op there.
-- pg_net: NOT enabled here. It is available on the project (v0.19.5)
-- but the Product Owner decided on 2026-12-07 to keep it disabled until
-- the HTTP worker path needs it (Stage S-10 / OQ-7). Enable it in a later
-- migration when that decision is made; do not add it here silently.
--
-- RLS note: this migration creates no tables, so there is no RLS to enable.

CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE EXTENSION IF NOT EXISTS pg_cron;

-- Shared helper: keeps updated_at current on mutable rows.
-- Applied to tables carrying updated_at in later migrations.
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;
