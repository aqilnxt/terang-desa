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

| Decision | Choose | When | Source |
|---|---|---|---|
| Server Component vs Client Component | Server Component | Halaman dan bagian yang hanya menampilkan data; Client Component hanya untuk interaksi (peta, slider, form, filter) | ADR-01 |
| Route handler vs server action | Route handler `/api/v1/*` | Semua tulis dan endpoint di API-SPEC | ADR-01 |
| Hitung alarm/skor di kode vs di database | View Postgres (`v_proyek_status`, `v_desa_skor`) | Setiap kali butuh alarm atau skor | ADR-03 |
| Tulis jejak di service vs trigger | Trigger Postgres | Setiap perubahan RULE-08 | ADR-04 |
| UI kit vs komponen sendiri | Komponen sendiri dengan Tailwind | Selalu; library hanya yang fungsional | ADR-05 |
| Supabase client sesi pengguna vs service role | Sesi pengguna | Semua akses internal; service role hanya insert laporan publik, nomor tiket, batas laporan, seed | ADR-02 |
| Validasi | Satu skema zod di `src/lib/`, dipakai client dan server | Setiap form dan route handler | stack default |

A case not covered here → follow the existing code; no precedent → ask.
