# ✍️ Workflow: Documentation Generation

Your task is to add comprehensive documentation to the specified code.

---

## TypeScript Documentation

* For **ALL** exported functions, components, and hooks, you **MUST** add TypeScript documentation comment blocks using `/** */` syntax.
* The TypeScript documentation must include:
    * A brief, clear summary of the item's purpose.
    * `@param` tags for each parameter with a description (types are inferred from TypeScript).
    * `@returns` tag describing the return value and its type.
    * `@example` tag with usage examples when helpful.
    * `@throws` tag if the function can throw errors.
    * `@deprecated` tag if applicable.

### Example Format:
```typescript
/**
 * Calculates the total price including tax for a given amount.
 * 
 * @param amount - The base amount before tax
 * @param taxRate - The tax rate as a decimal (e.g., 0.08 for 8%)
 * @returns The total amount including tax
 * @throws {Error} When amount or taxRate is negative
 * 
 * @example
 * ```typescript
 * const total = calculateTotalWithTax(100, 0.08);
 * console.log(total); // 108
 * ```
 */
function calculateTotalWithTax(amount: number, taxRate: number): number {
  // Implementation...
}
```

---

## TypeScript Best Practices

* **EXPLICIT TYPING REQUIRED**: All variables, function parameters, return types, and object properties **MUST** have explicit type annotations when possible.
* **AVOID IMPLICIT TYPING**: Do not rely on TypeScript's type inference except for simple, obvious cases (e.g., `const count = 0` where the type is clearly `number`).
* **PROHIBIT `any` TYPE**: The use of `any` type is **STRICTLY FORBIDDEN**. Use proper type definitions, unions, or `unknown` type instead.
* **USE STRICT TYPING**: Prefer specific types over generic ones (e.g., `'loading' | 'success' | 'error'` instead of `string`).

### Examples:
```typescript
// ✅ GOOD - Explicit typing
const users: User[] = [];
const isLoading: boolean = false;
const status: 'idle' | 'loading' | 'success' | 'error' = 'idle';

// ❌ BAD - Implicit typing and any usage
const users = [];
let data: any;
const result = someFunction();
```

---

## Inline Comments

For particularly complex or non-obvious blocks of logic, add inline comments to clarify the "why" behind the code, not just the "what".

---

## Type Definitions

* Ensure all interfaces, types, and enums have descriptive documentation comments.
* Include property descriptions for interface members.
* Add `@deprecated` tags where applicable.
* Define explicit types for all object shapes, API responses, and component props.

---

## 🧠 Memory Bank Updates

> **CRITICAL**: After making significant code changes, you **must remember to update** any relevant project documentation. This includes, but is not limited to, the files in the `/memory-bank/` directory.
>
> Pay special attention to updating `systemPatterns.md` if an architectural decision has changed, and `progress.md` to reflect the new state of the project.

## Guidelines
- You should NEVER at any cost modify any implemetation when running this workflow. Only document it.