# ✅ Rules: Zod for Data Validation

All data must be validated to ensure type safety and integrity. We use **Zod** for this purpose.

-----

## Mandatory Validation

  * Any data received from an external source **MUST** be validated with a Zod schema before being processed. This includes:
      * Form data submitted from the client via Server Actions.
      * Payloads received by API Route Handlers.
      * Query parameters from the URL.
  * Any data being written to the database via the DAL **MUST** be validated against a Zod schema to ensure it conforms to the expected shape.

-----

## Schema Organization

  * Reusable Zod schemas should be defined in `/lib/schemas.ts`.
  * For example, a schema for updating a user profile might look like this:
    ```typescript
    import { z } from 'zod';

    export const UpdateProfileSchema = z.object({
      displayName: z.string().min(3, "Display name must be at least 3 characters.").max(50),
      website: z.string().url("Please enter a valid URL.").optional().or(z.literal('')),
    });
    ```

-----

## Single Source of Truth for Types

  * To avoid defining types in both TypeScript and Zod, you **MUST** derive TypeScript types directly from your Zod schemas using `z.infer`. This creates a single, unimpeachable source of truth for your data structures.
  * Example:
    ```typescript
    import { z } from 'zod';
    import { UpdateProfileSchema } from '@/lib/schemas';

    // This is the TypeScript type derived from the Zod schema.
    export type UpdateProfilePayload = z.infer<typeof UpdateProfileSchema>;
    ```