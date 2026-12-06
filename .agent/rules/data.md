# data.md

Read when the task touches env vars, database, or API. Security rules live in `security.md`.

## 1. Environment

- Adding/removing an env var → update `.env.example` in the same change.
- Secrets, auth, access, input validation, data leaks → `security.md`.

## 2. Database

- Inspect the current schema before changing DB logic.
- Reuse existing DB utilities. No duplicate access layers.
- Preserve existing relationships.
- Schema change → approval (AGENTS.md §5.5). Use migration files when the stack supports them.
- Record schema decisions in `docs/04-TDD.md`.

## 3. API

- `docs/06-API-SPEC.md` is the contract. Implement what it says (`API-xx`).
- Contract change → approval + doc update.
- Reuse existing route, handler, and error patterns.
- Consistent response shape. Correct HTTP status codes as named constants.
