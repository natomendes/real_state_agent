# 📜 Rules: Next.js 15.4.5 & App Router Conventions

You must strictly adhere to the following conventions when developing with Next.js `15.4.5`.

---

## App Router Structure

* All pages, layouts, and API routes must be created within the `/app` directory.
* Use file-system based routing. A folder defines a URL segment, and a `page.tsx` file within that folder makes the route publicly accessible.
* Use **route groups** `(group-name)` to organize routes or apply a shared layout to a subset of routes without affecting the URL path.
* Use **private folders** `_folder-name` to colocate components, tests, or other files within a route segment without them being part of the routing system.

---

## Component Paradigm

* **Server Components** are the default. They should be used for all data fetching and for rendering content that does not require user interactivity. Data fetching must be done by calling the project's **Data Access Layer (DAL)**, not directly.
* **Client Components** (`'use client'`) are for interactivity only. They should be used as sparingly as possible and be **"leaf" nodes** in the component tree whenever feasible to minimize the client-side JavaScript bundle. Do not fetch data directly in a Client Component; data should be passed down as props from a parent Server Component.

---

## Routing and Data Fetching

* For client-side navigation between pages, you **MUST** use the `<Link>` component from `next/link`.
* When creating a dynamic route segment (e.g., `/app/blog/[slug]/page.tsx`), you **must always ask** if a `generateStaticParams` function should also be created. This is a critical performance optimization that pre-builds pages at build time from a list of known parameters.
* **Server Actions** are the preferred method for handling form submissions and data mutations from the client. They should call the DAL to perform the actual database operations.

---

## Security 🛡️

* Never expose server-only environment variables or secrets to Client Components.
* All user input from `searchParams` or form data must be rigorously validated before use.