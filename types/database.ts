/**
 * Placeholder database types (Phase 04).
 *
 * The real `Database` type will be generated from the Supabase schema in
 * Phase 04 with `supabase gen types typescript` (26 tables per PRD v1.5.2).
 * No database tables or migrations exist in Phase 02.
 *
 * The `Json` helper below is the standard Supabase generated-type helper,
 * included now so later generated types can reuse it.
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

/**
 * Placeholder only — replaced by the generated `Database` type in Phase 04.
 * Do not use this as the schema; it intentionally describes no tables.
 */
export type Database = {
  public: {
    Tables: Record<string, never>;
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
