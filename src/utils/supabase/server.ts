import { createServerClient } from "@supabase/ssr";
import { SupabaseClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";

/**
 * Creates a Supabase client for use in server environments (Server Components, Route Handlers).
 *
 * This function initializes a Supabase client using environment variables and the `cookies`
 * object from `next/headers`. It is designed to work on the server, where it can securely
 * manage user sessions.
 *
 * @returns {Promise<SupabaseClient>} A promise that resolves to an instance of the Supabase client configured for the server.
 *
 * @example
 * ```typescript
 * import { createClient } from '@/utils/supabase/server';
 *
 * async function fetchUserProfile() {
 *   const supabase = await createClient();
 *   const { data: { user } } = await supabase.auth.getUser();
 *
 *   if (user) {
 *     const { data: profile, error } = await supabase
 *       .from('profiles')
 *       .select('*')
 *       .eq('id', user.id)
 *       .single();
 *
 *     if (error) {
 *       console.error('Error fetching profile:', error);
 *     } else {
 *       console.log('User profile:', profile);
 *     }
 *   }
 * }
 * ```
 */
export async function createClient(): Promise<SupabaseClient> {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // The `setAll` method was called from a Server Component.
            // This can be ignored if you have middleware refreshing
            // user sessions.
          }
        },
      },
    }
  );
}
