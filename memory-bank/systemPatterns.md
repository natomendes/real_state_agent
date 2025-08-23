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
| `middleware.ts` | Manage Supabase session cookies and enforce onboarding flow. | `import { createServerClient } from '@supabase/ssr';... export async function middleware(request) {... }` |

---

## 💾 Database Schema

The database is designed around a multi-tenant, Role-Based Access Control (RBAC) model to ensure data isolation and security between different organizations.

### Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    auth.users ||--o{ profiles : "has one"
    organizations ||--o{ members : "has many"
    profiles ||--o{ members : "has many"
    roles ||--o{ members : "has many"
    roles ||--|{ role_permissions : "has many"
    permissions ||--|{ role_permissions : "has many"

    organizations {
        UUID id PK "Organization's unique identifier"
        TEXT name "Unique name of the organization"
        TIMESTAMPTZ created_at
        TIMESTAMPTZ updated_at
        TIMESTAMPTZ deleted_at
        UUID created_by FK
        UUID updated_by FK
    }

    profiles {
        UUID id PK, FK "References auth.users.id"
        TEXT full_name
        TEXT avatar_url
        TIMESTAMPTZ updated_at
    }

    members {
        UUID id PK "Membership's unique identifier"
        UUID organization_id FK "References organizations.id"
        UUID profile_id FK "References profiles.id"
        UUID role_id FK "References roles.id"
        TIMESTAMPTZ created_at
        TIMESTAMPTZ updated_at
        UUID created_by FK
        UUID updated_by FK
    }

    roles {
        UUID id PK "Role's unique identifier"
        TEXT name "Unique name of the role (e.g., Admin)"
        TEXT description
        TIMESTAMPTZ created_at
        TIMESTAMPTZ updated_at
        TIMESTAMPTZ deleted_at
        UUID created_by FK
        UUID updated_by FK
    }

    permissions {
        UUID id PK "Permission's unique identifier"
        TEXT name "Unique name in 'resource:action' format"
        TEXT description
        TIMESTAMPTZ created_at
    }

    role_permissions {
        UUID role_id PK, FK "References roles.id"
        UUID permission_id PK, FK "References permissions.id"
    }
```

### Core Tables

*   **`organizations`**: Represents a tenant in the system. All primary data is associated with an organization to create data silos.
*   **`profiles`**: Extends the `auth.users` table with public-facing user information. A profile is automatically created for each new user via a database trigger.
*   **`roles`**: Defines the named roles that can be assigned to users within an organization (e.g., "Manager", "Salesperson").
*   **`permissions`**: Defines granular actions that can be performed in the system, following a `resource:action` naming convention (e.g., `campaigns:create`).
*   **`role_permissions`**: A many-to-many join table that assigns a set of permissions to a specific role.
*   **`members`**: The central table that connects a user (`profile_id`) to an `organization_id` and assigns them a `role_id`. This table is the cornerstone of the multi-tenancy and authorization model.

### Security & Auditing

*   **Row Level Security (RLS)**: All tables have RLS enabled. Policies ensure that a user can only view or modify data that belongs to an organization they are a member of.
*   **Audit Trails**: Key tables (`organizations`, `roles`, `members`) include `created_by` and `updated_by` columns to track which user made changes.
*   **Soft Deletes**: The `organizations` and `roles` tables have a `deleted_at` column, allowing them to be archived without permanent data loss.
