import { createClient } from "@supabase/supabase-js";

// Server-side client. Uses the service role key so API routes can
// insert waitlist rows even with RLS enabled on the table.
// Never import this file from a "use client" component.
export function getSupabaseServerClient() {
  const url = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceKey) {
    throw new Error(
      "Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY environment variables."
    );
  }

  return createClient(url, serviceKey, {
    auth: { persistSession: false },
  });
}
