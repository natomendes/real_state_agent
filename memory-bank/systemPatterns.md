# System Patterns & Architectural Decisions

This document outlines the key architectural patterns that must be followed.

## Data Access Layer (DAL):
All direct database interactions with Supabase are abstracted into a Data Access Layer (DAL) located at `/lib/dal/`. Functions within the DAL are responsible for all data fetching and mutations. Components and Server Actions MUST call functions from the DAL instead of using the Supabase client directly to centralize data logic and improve security and maintainability.

## Component Architecture:
We follow a feature-based component structure inspired by atomic design principles.
* **/components/ui**: Contains the primitive components provided by Shadcn-ui (e.g., button.tsx, input.tsx). These are our "atoms".
* **/components/layout**: Contains larger structural components like Header, Footer, and Sidebar.
* **/components/features**: Contains complex components specific to a business domain (e.g., /components/features/auth/LoginForm.tsx). These components compose primitives from `/components/ui` and are often connected to application state or data.

## Client-Side State Management:
For complex client-side state that needs to be shared across components, we use **Zustand**. All Zustand stores are located in the `/store` directory, with each file representing a specific domain slice (e.g., `auth.store.ts`).

## Data Validation:
All data entering the system from external sources (user forms, API calls) or being sent to the database MUST be validated.
* **Library**: We use **Zod** for all schema definition and validation.
* **Organization**: Shared Zod schemas are located in `/lib/schemas.ts`.
* **Type Safety**: We use `z.infer<typeof mySchema>` to derive TypeScript types from Zod schemas, ensuring a single source of truth for data structures.