# 🧪 Workflow: Test Generation (Jest & React Testing Library)

Your current task is to generate tests. Adhere to the following principles.

---

## Frameworks

Use **Jest** as the test runner and **React Testing Library (RTL)** for component testing.

---

## Philosophy

* Focus on **testing from the user's perspective**. Your tests should simulate how a user interacts with the UI.
    * Query for elements by their accessible roles, text content, or labels (e.g., `screen.getByRole('button', { name: /submit/i })`).
    * **Avoid testing implementation details.** Do not test component state or internal methods; test the resulting UI changes instead.

---

## Mocking

* All external dependencies **MUST be mocked**. This includes functions from the Data Access Layer (`/lib/dal`), API calls, and any other external services. Use `jest.mock()` for this purpose.

---

## File Structure

* All test files **MUST** be placed in a `tests/` directory at the root of the project.
* The `tests/` directory **MUST** mirror the structure of the `src/` directory.
* For example, a test for `src/lib/supabase/client.ts` **MUST** be located at `tests/lib/supabase/client.test.ts`.

---

## Test Structure

* Use the **"Arrange, Act, Assert"** pattern to structure your tests for clarity.
