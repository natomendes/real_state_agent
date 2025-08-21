# 💨 Rules: TailwindCSS 4 Styling & Theming Guide

You must adhere to the modern, CSS-first conventions of TailwindCSS `v4`.

-----

## Configuration

  * The primary method for theme customization (colors, fonts, spacing, etc.) is by defining CSS custom properties (variables) under the `@theme` directive in `src/app/globals.css`.
  * You should **NOT** modify the `tailwind.config.js` file for theming purposes. That file is reserved for advanced configurations and adding Tailwind plugins.

-----

## Theming for Shadcn-ui

Shadcn-ui's theme is defined by a set of oklch color variables in the `:root` (for light mode) and `.dark` (for dark mode) selectors in `globals.css`.

To add or modify a theme color, you must follow this **two-step process**:

1.  **Define oklch values** in both `:root` and `.dark`. For example:

    ```css
    :root {
			--background: oklch(1 0 0);
			--foreground: oklch(0.147 0.004 49.25);
    }
    .dark {
			--background: oklch(0.147 0.004 49.25);
			--foreground: oklch(0.985 0.001 106.423);
    }
    ```

2.  **Map these CSS variables** to Tailwind's theme system using the `@theme` directive:

    ```css
    @theme {
			--color-background: var(--background);
			--color-foreground: var(--foreground);
    }
    ```

    This makes utilities like `bg-background` and `text-foreground` available.

-----

## Class Name Management

  * When creating components that accept conditional classes, you **MUST** use the `clsx` library for constructing the class string and the `tailwind-merge` library to intelligently merge classes and resolve conflicts. A `cn` utility function combining these is provided in `@/lib/utils.ts` and should be used everywhere.
  * You must enforce the use of **shorthand utility classes**. For example, prefer `m-4` over `mt-4 mb-4 ml-4 mr-4`. The project's ESLint configuration (`eslint-plugin-tailwindcss`) will enforce this, so your generated code should comply.