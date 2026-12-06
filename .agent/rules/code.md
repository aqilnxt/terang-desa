# code.md

Read when writing or changing code. Project style guide / linter config overrides this file.

## 1. Principles

- Inspect before editing. Search before creating. Reuse before reinventing.
- Follow existing patterns, components, utilities, hooks, services, types.
- Simplest readable solution. No unneeded abstraction, no duplicate code.
- No large rewrites for small tasks.
- Use the configured package manager. Never switch it without approval.
- New dependency → see AGENTS.md §5.1.

## 2. Architecture

- Inspect existing architecture before changing it. Preserve its boundaries.
- Each layer calls only the layer directly below it. Never bypass:
  ```
  UI / Controller → Service → Repository / Driver → DB / Network / Hardware
  ```
  UI or controllers never call the DB, raw clients, or drivers directly.
- Encapsulate low-level mechanics (raw I/O, sockets, SQL, hardware) behind a high-level API.
- Keep business logic out of presentation.
- New architectural pattern → approval (AGENTS.md §5.5).

## 3. Style

- Early return / continue. No deep nesting.
- Always use `{}`, even for single-line `if`.
- Named constants/enums for recurring or spec values (e.g. HTTP 200). One-off obvious values stay inline.
- Enums over booleans for function parameters.
- Function names under 30 characters.
- Blank lines between logical blocks.
- Comments explain *why*, briefly.
- Text (comments, commits, replies): fewest words possible. No superlatives, no praise.

## 4. Change Scope

- Minimize changed lines.
- Do not touch or comment on code unrelated to the task.
- Keep fields and functions private by default.

## 5. Verification

Before declaring done:
1. Run existing tests, typecheck, and lint if available.
2. Verify affected behavior manually or via tools.
3. Review the final diff for regressions.

**Bug fix (recommended test-first):**
If the project has a test setup, write a failing test that reproduces the bug before fixing it.
If not, state the manual reproduction steps before and after the fix.

## 6. Decision Guide

<!-- ISI: keputusan "X atau Y" yang sering ditebak agent di stack ini (mis. server vs client component, server action vs route handler, query biasa vs RPC). Satu baris per pilihan. Source = ADR-xx (TDD) / PRD-LITE §7, atau `stack default`. Tidak ada keputusan → hapus section ini. -->

| Decision | Choose | When | Source |
|---|---|---|---|
| … | … | … | … |

A case not covered here → follow the existing code; no precedent → ask.
