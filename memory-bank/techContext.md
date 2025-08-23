# 💻 Technology Context

This document is the definitive guide to the technologies used in this project.

---

## Framework: Next.js & React

* **Framework**: Next.js `15.3`
* **Router**: **App Router** is used exclusively. All routes are defined within the `/app` directory.
* **Rendering**: We prioritize **React Server Components (RSC)** for data fetching and rendering static content. Client Components (`'use client'`) are used only when interactivity is required.
* **Build Tool**: Production builds should leverage **Turbopack** for improved performance via the `next build --turbopack` command.

---

## UI & Theming: Shadcn-ui

* **UI Components**: Shadcn-ui `2.7`
* **Philosophy**: We do not import Shadcn-ui as a library. We use its CLI (`pnpm dlx shadcn@latest add [component]`) to add component source code directly into our `/components/ui` directory. **We own and modify this code**.
* **Theming**: Theming is controlled via CSS variables defined in `/styles/globals.css`.

---

## Styling: TailwindCSS

* **Styling**: TailwindCSS `4.1`
* **Configuration**: We use the modern **CSS-first** approach. The primary configuration happens inside `/styles/globals.css` using the `@theme` directive. The `tailwind.config.js` file is used only for plugins.
* **Animation**: The `tailwindcss-animate` plugin is deprecated. We use `tw-animate-css` instead.

---

## Backend & Database: Supabase ☁️

* **Services**: We use Supabase (via `@supabase/js v2.5`) for:
    * Database (PostgreSQL)
    * Authentication
    * Storage
* **Authentication**: Server-side authentication is managed with the `@supabase/ssr` package. This requires separate client initializers for server and client contexts and a `middleware.ts` file to handle session cookies.

---

## Core AI 🤖

* **Core Technologies**: The system's intelligence is powered by:
    * **Generative AI**: For creating content like ad copy and email sequences.
    * **Retrieval-Augmented Generation (RAG / GraphRAG)**: For grounding the AI's responses and strategies in the company-specific knowledge base.

---

## Environment Variables 🔑

* `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` are used for client-side initialization.
* `SUPABASE_SERVICE_ROLE_KEY` is a server-only secret and **MUST NOT** be prefixed with `NEXT_PUBLIC_`.