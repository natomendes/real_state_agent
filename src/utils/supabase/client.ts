import { createBrowserClient } from "@supabase/ssr";
import { SupabaseClient } from "@supabase/supabase-js";

/**
 * Creates a Supabase client for use in browser environments (client-side components).
 *
 * This function initializes a Supabase client using environment variables. It is intended
 * to be used in client components where server-side features like `cookies` are not
 * available.
 *
 * @returns {SupabaseClient} An instance of the Supabase client configured for the browser.
 *
 * @example
 * ```typescript
 * import { createClient } from '@/utils/supabase/client';
 *
 * const supabase = createClient();
 *
 * async function getUser() {
 *   const { data, error } = await supabase.auth.getUser();
 *   if (error) {
 *     console.error('Error fetching user:', error);
 *   } else {
 *     console.log('User:', data.user);
 *   }
 * }
 * ```
 */
export function createClient(): SupabaseClient {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
