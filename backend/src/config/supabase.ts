import { createClient } from "@supabase/supabase-js";
import { env } from "./env";

/**
 * Public Supabase client.
 *
 * Uses the publishable key.
 * Does not inherently bypass RLS.
 * Intended for public or user-scoped access.
 */
export const supabasePublic = createClient(
  env.SUPABASE_URL,
  env.SUPABASE_PUBLISHABLE_KEY,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
      detectSessionInUrl: false,
    },
  }
);

/**
 * Privileged Supabase client.
 *
 * Uses the secret key.
 * Bypasses RLS.
 * Must only be used for trusted server-side operations
 * after appropriate server-side authorization checks.
 */
export const supabaseAdmin = createClient(
  env.SUPABASE_URL,
  env.SUPABASE_SECRET_KEY,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
      detectSessionInUrl: false,
    },
  }
);