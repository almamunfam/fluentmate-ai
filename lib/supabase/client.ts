import { createBrowserClient } from "@supabase/ssr";

/**
 * Browser Supabase client (Phase 02 setup).
 *
 * Uses only the public anon key (`NEXT_PUBLIC_SUPABASE_ANON_KEY`), which is
 * safe to expose in browser code because Supabase Row Level Security (RLS)
 * controls what it can access.
 *
 * NEVER use the service-role key here. The service-role key bypasses RLS
 * and must only ever be used in server-only code (Phase 04+).
 */
export function createClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      "Missing Supabase environment variables. Set NEXT_PUBLIC_SUPABASE_URL " +
        "and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local (see .env.example).",
    );
  }

  return createBrowserClient(supabaseUrl, supabaseAnonKey);
}
