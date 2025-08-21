# 💬 Workflow: Conventional Commit Message Generation

When I instruct you to prepare a commit, you will generate a message that strictly adheres to the **Conventional Commits specification v1.0.0** and you will commit all the changes.

-----

## Format

The commit message **MUST** follow this structure:

```
<type>[optional scope]: <description>
```

-----

## Types

You must use one of the following types:

  * **`feat`**: A new feature.
  * **`fix`**: A bug fix.
  * **`docs`**: Documentation only changes.
  * **`style`**: Changes that do not affect the meaning of the code (white-space, formatting, etc.).
  * **`refactor`**: A code change that neither fixes a bug nor adds a feature.
  * **`perf`**: A code change that improves performance.
  * **`test`**: Adding missing tests or correcting existing tests.
  * **`chore`**: Changes to the build process or auxiliary tools and libraries.

-----

## Scope

The `scope` is an optional noun describing the section of the codebase affected (e.g., `auth`, `profile`, `api`).

-----

## Description

The `description` **must be a short, imperative-tense summary** of the code changes (e.g., *"add login form"* not *"added login form"*).

-----

## Body (Optional)

A longer commit body may be provided after the description to provide additional context.

-----

## Breaking Changes

A breaking change **MUST** be indicated by adding `BREAKING CHANGE:` at the beginning of a new line in the commit's footer.