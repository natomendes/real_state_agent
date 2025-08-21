# 🎨 Rules: Shadcn-ui 2.7 Component Patterns

> You must follow these specific patterns when working with Shadcn-ui. **This is not a typical component library.**

---

## Component Ownership

* Shadcn-ui is **not a dependency** installed from npm. It is a collection of reusable component source code that we add to our project and **own**.
* To add a new component, you **MUST** use the Shadcn-ui CLI: `npx shadcn@latest add [component-name]`. This command will place the component's source code into the `@/components/ui` directory.

---

## Customization and Composition

* Once a component is added to `/components/ui`, you are expected to **modify its source code directly** to meet the project's specific design and functionality requirements. **Do NOT** suggest wrapping the component in another component to add functionality; edit the file itself.
* The primary architectural pattern is to **compose** larger, feature-specific components using these primitives. For example, a `UserProfileCard` component in `/components/features/profile/` would be built by combining the `Card`, `Avatar`, `Button`, and `Input` components from `/components/ui`.

---

## Complex Components (e.g., Data Table)

For complex, multi-file components like a data table, you must follow the official Shadcn-ui guide. This involves a specific project structure:

1.  **Install Dependencies**: Install the required packages, such as `@tanstack/react-table`.
2.  **Define Columns**: Create a `columns.tsx` file to define the table's column structure and actions. This is a client component (`'use client'`).
3.  **Create Data Table Component**: Create a `data-table.tsx` file that contains the main reusable `DataTable` component logic. This is also a client component (`'use client'`).
4.  **Implement on Page**: In the final `page.tsx` (a server component), fetch the data using our **DAL** and pass it as a prop to the `DataTable` component along with the column definitions.