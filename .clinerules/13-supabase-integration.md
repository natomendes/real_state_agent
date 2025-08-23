# 🔒 Rules: Supabase Integration & Data Access

All interactions with Supabase must follow these security and architectural patterns.

---

## Data Access Layer (DAL) Enforcement

* You are **strictly prohibited** from using the Supabase client (`@supabase/supabase-js`) directly within React components, Server Actions, or API routes.
* All database operations (queries, inserts, updates, deletes) **MUST** be performed by calling dedicated functions within the project's **Data Access Layer**, located at `/lib/dal/`. This is a critical security and maintainability pattern.

---

## Client Initialization

The project uses the `@supabase/ssr` package, which provides different client initializers for different contexts.

* For **server-side** code (Server Components, Server Actions, Route Handlers), you **MUST** use the `createClient` function exported from `@/utils/supabase/server.ts`. This function requires the `cookies` object from `next/headers`.
* For **client-side** code (Client Components), you **MUST** use the `createClient` function exported from `@/utils/supabase/client.ts`.

---

## Authentication & Authorization

* Route protection is primarily handled by the `middleware.ts` file at the project root. This middleware checks for a valid session cookie and handles redirects.
* **CRITICAL:** Inside any server-side logic (Server Components, Actions), you **MUST NOT** trust the session data from the cookie alone. You must always re-validate the user's session by calling `const { data: { user } } = await supabase.auth.getUser();` before performing any protected operation or returning sensitive data. This call verifies the session with the Supabase server and protects against spoofed cookies.
* All database tables must have **Row Level Security (RLS)** policies enabled in the Supabase dashboard. The DAL functions should be written with these policies in mind.

---

## Environment Variable Security

* The `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` are considered public and are safe to be exposed on the client.
* The `SUPABASE_SERVICE_ROLE_KEY`, which bypasses all RLS policies, is a highly sensitive secret. It must ONLY be used on the server and **MUST NEVER** be prefixed with `NEXT_PUBLIC_`.