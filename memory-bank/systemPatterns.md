# 🏗️ System Patterns & Architectural Decisions

This document outlines the key architectural patterns that must be followed.

---

## Data Access Layer (DAL)

* All direct database interactions with Supabase are abstracted into a **Data Access Layer**.
* The DAL is located at `/lib/dal/`.
* Functions within the DAL are responsible for all data fetching, mutations, and row-level security (RLS) enforcement checks.
* Components and Server Actions **MUST** call functions from the DAL instead of using the Supabase client directly. This centralizes data logic and improves security and maintainability.

---

## AI Agent Architecture

* **Modular Agents**: The system is built around specialized AI agents, each with a distinct role (e.g., "Ingestion Agent" for onboarding, "Qualification Agent" for sales conversations, "Transactional Agent" for closing).
* **Contextual Logic**: The behavior of all agents is adaptive and driven by the selected "Campaign Goal" (e.g., "Brand Growth," "Qualified Lead Generation," "Direct Sale"). This goal dictates the strategies and sales methodologies the agents will use.
* **Hybrid Engagement Model**: For lead qualification, the system uses a hybrid approach, simultaneously starting an email nurturing sequence while a conversational AI agent engages the lead proactively.

---

## Component Architecture

We follow a feature-based component structure inspired by atomic design principles.

* **/components/ui**: Contains the primitive, unstyled or lightly styled components provided by Shadcn-ui (e.g., `button.tsx`, `input.tsx`). These are our "atoms."
* **/components/layout**: Contains larger structural components like `Header`, `Footer`, and `Sidebar`.
* **/components/features**: Contains complex components specific to a business domain. These components compose primitives from `/components/ui` and are often connected to application state or data. For example, `/components/features/campaigns/CampaignCreator.tsx` would be an organism.

---

## Client-Side State Management

* For complex client-side state that needs to be shared across components, we use **Zustand**.
* All Zustand stores are located in the `/store` directory, with each file representing a specific domain slice (e.g., `campaign.store.ts`, `user.store.ts`).

---

## Data Validation

* All data entering the system (from user forms, API calls) or being sent to the database **MUST** be validated.
* We use **Zod** for all schema definition and validation.
* Shared Zod schemas are located in `/lib/schemas.ts`.
* We use `z.infer<typeof mySchema>` to derive TypeScript types from Zod schemas, ensuring a single source of truth for data structures.

---

## Configuration Reference

To provide an at-a-glance reference for the most critical configuration files, the following table codifies the initial setup.

| File | Purpose | Code Snippet |
| :--- | :--- | :--- |
| `next.config.mjs` | Enable Turbopack for faster builds. | `const nextConfig = { turbopack: { rules: {... } } }; export default nextConfig;` |
| `styles/globals.css` | Define Tailwind 4 theme and Shadcn variables. | `@theme { --color-background: hsl(var(--background));... }` |
| `utils/supabase/client.ts` | Initialize Supabase client for browser use. | `import { createBrowserClient } from '@supabase/ssr'; export const createClient = () => createBrowserClient(...);` |
| `utils/supabase/server.ts` | Initialize Supabase client for server use. | `import { createServerClient } from '@supabase/ssr'; export const createClient = (cookieStore) => createServerClient(...);` |
| `middleware.ts` | Manage Supabase session cookies for SSR. | `import { createServerClient } from '@supabase/ssr';... export async function middleware(request) {... }` |