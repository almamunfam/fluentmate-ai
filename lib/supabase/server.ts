import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

/**
 * Server Supabase client (Phase 02 setup).
 *
 * For use in Server Components, Server Actions and Route Handlers only.
 * Uses only the public anon key (`NEXT_PUBLIC_SUPABASE_ANON_KEY`); the
 * user's session is read from cookies, and RLS still applies.
 *
 * NEVER use the service-role key in browser code. Service-role usage, if
 * ever needed, belongs in server-only code (Phase 04+) and must be kept
 * out of any client bundle.
 */
export async function createClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      "Missing Supabase environment variables. Set NEXT_PUBLIC_SUPABASE_URL " +
        "and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local (see .env.example).",
    );
  }

  const cookieStore = await cookies();

  return createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options),
          );
        } catch {
          // `setAll` is called from a Server Component, where cookies
          // cannot be set. This is expected and safe to ignore here.
        }
      },
    },
  });
}
