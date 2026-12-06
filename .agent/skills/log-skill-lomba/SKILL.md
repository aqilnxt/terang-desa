---
name: log-skill-lomba
description: Maintain progress.md for a class-B project (compact 6-doc set, deadline-driven, mostly direct commits to main, optional PRs) — current status, documentation status mirror, decisions, known issues, append-only log.
---

# Log Skill — Lomba

## Purpose

Keep project state and history so a new session learns, without reading the whole history or opening `docs/`:
- where the project is now and how close to the deadline
- which docs are approved, stale, or blocked
- what is unfinished
- which decisions were made

## Files

- `progress.md` (root) — read every session (AGENTS.md §3).
- `progress-archive.md` (root) — old log entries moved by compaction. Not read at session start.

If `progress.md` does not exist, create it from the Template. If `docs/99-LOMBA.md` does not exist, omit the `Feature freeze` line and the `99-LOMBA` row; add them only when the file is added.

## Trigger

Run automatically (AGENTS.md §5 Auto-log). Never wait for the user to ask.
- After each task that meets "When to Log", before reporting it done.
- Before switching tasks.
- When the user ends the session or says stop.
- At session start, if `progress.md` is missing: create it from the Template first.

## When to Log

After:
- completing a task
- code changes that affect behavior
- bug fixes, refactors
- creating or changing a doc
- any doc Meta change (status, version, derived from, open questions)
- a significant decision

Do NOT log:
- typo, whitespace, or formatting-only changes
- trivial changes with no behavior effect
- a second entry for the same work (update the existing entry)

## Section Edit Rules

| Section | Rule |
|---|---|
| Current Status | Replace. Always reflects the present. **Deadline** mirrors BRD §7 and **Feature freeze** mirrors 99-LOMBA §1 (if present): sync in the same change that edits the source. |
| Documentation Status | Replace rows. Mirror of each doc's Meta (AGENTS.md §2.2). Sync in the same change that edits a Meta. |
| Unfinished / Blockers | Replace. Remove done items. |
| Decisions | Append-only. A changed decision gets a new row: "Supersedes DEC-x". |
| Known Issues | Append rows. Only Status may change: Open → Resolved / Won't fix (reason in Ref). |
| Log | Append-only. An entry is frozen once it is on `main`; never edit or delete it, except during compaction. |

## Documentation Status Mirror

| Column | Source (doc Meta) |
|---|---|
| Document | File name |
| Status | Not started / Draft / In Review / Approved |
| Version | Current version |
| Derived from | Upstream docs + versions actually used so far |
| Blocking Q | Count of Open Questions with Blocking = Yes |

**Stale:** a doc is stale when a version in its Derived from is lower than that upstream's current Version in this table.

## IDs

- `DEC-x` (Decisions), `KI-x` (Known Issues): sequential, never reused.

## Tags

Commit types from `.agent/rules/git.md` §1 (`feat`, `fix`, `refactor`, `style`, `docs`, `chore`, `test`, `perf`, `revert`), plus log-only `security` (commit it as `fix` or `chore`).

## Log Entry Format

```markdown
### YYYY-MM-DD

#### `tag` — [Area]: [short description] (ref: FR-x / US-x / DEC-x / KI-x)
- What was done
- **Commit**: `feat: add login page`
- **Verification**: tests / lint / typecheck / manual — result
```

- One date header per day. Add `####` blocks under today's header.
- **Commit line:**
  - Direct commit to `main` → the exact commit subject. Several commits → list the main one.
  - Via PR → `**PR**: feat: add login page (#12)` instead.
- **Matching:** session start checks the commit subject (or PR number `#n`) against `git log main`.
- Log the work in the same commit as the change, so the line always matches.
- Include `ref` only when the work touches a documented requirement, decision, or issue.
- Decisions, unfinished work, and issues go in their own sections, referenced by ID.

## Workflow

1. Read `progress.md`. Create from Template if missing.
2. Determine what changed. Apply "Do NOT log".
3. Log: add blocks under today's date header.
4. Decisions / Known Issues: append rows; update Status of fixed issues.
5. Documentation Status: sync rows for every doc whose Meta changed.
6. Current Status: update phase, active task, days to deadline, last updated.
7. Unfinished / Blockers: remove done, add new.
8. Verify: no frozen Log entry and no Decisions row was changed or removed.

## Branches (only when used)

If work happens on a branch and `progress.md` conflicts:
- Log, Decisions, Known Issues: keep both sides. On ID collision, `main` keeps its IDs; branch rows take the next free IDs.
- Documentation Status: re-sync from doc Meta.
- Current Status / Unfinished / Blockers: take `main`, re-apply branch changes.

## Rules

- Never log secrets, credentials, tokens, or personal data.
- Short entries. Facts, no narration.
- Repository-relative paths.
- Dates `YYYY-MM-DD` in the timezone from AGENTS.md §1.

## Compaction

Trigger: `progress.md` > ~400 lines. Ask the user first. Move old Log entries unchanged to `progress-archive.md`; leave one summary line per week under `## Log Archive Summary`. Never compact Decisions, Known Issues, or Documentation Status.

## Template

```markdown
# progress.md

> Current Status, Documentation Status, Unfinished, Blockers: replace on every update.
> Decisions, Known Issues, Log: append only (log-skill-lomba).

---

## Current Status

- **Phase**: Requirements / Design / Implementation / Polish / Release
- **Active task**: …
- **Deadline**: YYYY-MM-DD (N days left) — mirror of BRD §7
- **Feature freeze**: YYYY-MM-DD HH:mm — mirror of 99-LOMBA §1
- **Last updated**: YYYY-MM-DD

### Documentation Status

| Document | Status | Version | Derived from | Blocking Q |
|---|---|---|---|---|
| 00-PROMPT-AWAL | Approved | 1.0 | — | 0 |
| 01-BRD | Not started | — | PROMPT-AWAL 1.0 | 0 |
| 02-PRD | Not started | — | BRD — | 0 |
| DESIGN | Not started | — | PRD — | 0 |
| 03-SRS | Not started | — | PRD — | 0 |
| 04-TDD | Not started | — | SRS — | 0 |
| 05-UI-UX | Not started | — | PRD —, SRS —, API-SPEC —, DESIGN — | 0 |
| 06-API-SPEC | Not started | — | SRS —, TDD — | 0 |
| 99-LOMBA | Not started | — | PROMPT-AWAL 1.0 | 0 |

### Unfinished

- [ ] … (ref: FR-x / US-x)

### Blockers

- None

---

## Decisions

| ID | Date | Decision | Reason | Ref |
|---|---|---|---|---|
| DEC-1 | YYYY-MM-DD | … | … | ADR-x / FR-x |

---

## Known Issues

| ID | Date | Issue | Status | Ref |
|---|---|---|---|---|
| KI-1 | YYYY-MM-DD | … | Open / Resolved / Won't fix | … |

---

## Log Archive Summary

- (empty until first compaction)

---

## Log

### YYYY-MM-DD

#### `chore` — Setup: project initialization
- Project structure, AGENTS.md, progress.md added
- **Commit**: `chore: initialize project`
- **Verification**: n/a
```