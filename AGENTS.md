# AGENTS.md

Rules for AI agents on this project. Details live in `.agent/rules/`, read on demand.
Priority: §5 Hard Rules > this file > `.agent/rules/*` > docs.
The codebase is the source of truth for current implementation.

## §1 Project

- **Name:** Terang Desa
- **For:** Warga desa yang ingin tahu dan mengawasi penggunaan dana desa, perangkat desa (admin) yang wajib membuka informasi anggaran, dan pengawas (BPD / kecamatan / pendamping desa)
- **Goal:** Membuat anggaran dan proyek desa bisa dilihat, dipantau, dan dilaporkan warga secara transparan; karya lomba Web Application Techcomfest 2027, Sub-tema 1 Smart Governance & Public Service (SDG 16)
- **Stack:** TypeScript, Next.js App Router, Tailwind CSS, Supabase (Postgres, Auth, Storage), Leaflet + OpenStreetMap, Recharts, deploy Vercel, satu repo
- **Style:** Belum ditentukan di prompt awal; arah visual dipilih lewat versi design di canvas FigCraft (lihat `docs/design/MAP.md`)
- **Site profile:** `demo` (karya lomba yang dibuka juri lewat link hosting publik). Decides which `.agent/rules/launch.md` rules and checks apply (its §0).
- **Timezone:** Asia/Jakarta — used for all dates in docs and progress.md

**Commands** — the contract. A script is missing → tell the user; never add or substitute one silently.

| Task | Command |
|---|---|
| Install | `npm install` |
| Dev | `npm run dev` |
| Typecheck | `npm run typecheck` |
| Lint | `npm run lint` |
| Test | — (no test setup yet) |
| Build | `npm run build` |
| DB migrate / seed | `supabase start`, then `npm run db:reset` (migrations + seed + akun) |

**Structure**
- `README.md` — project overview for humans
- `src/app/` — pages (publik, `admin`, `pengawas`) and route handlers `src/app/api/v1/`; may import `src/components/` and `src/server/services/`, never repositories directly
- `src/components/` — UI components built from `docs/DESIGN.md`, one per canvas component (same name); no data access
- `src/server/services/` — business logic, RULE-xx from SRS; may import repositories only
- `src/server/repositories/` — Supabase, Storage, Claude API access; no business rules
- `src/lib/` — pure helpers (format rupiah/tanggal, zod schemas); no imports from app or server
- `supabase/` — migrations and seed; schema owner is TDD §4
- `docs/` — engineering docs (§2), incl. `docs/DESIGN.md` (visual design system)
- `docs/design/MAP.md` — design map: design status, docs status, canvas file, chosen frames (`S-xx`) → docs screens → routes, components → code paths. Entry point for UI work
- `docs/design/00-INVENTORY.md` — screen inventory, coverage, sample data
- `docs/design/REFERENCES.md` — design references and what each one gave; direction only, never copy assets from them
- `docs/design/versions/` — tokens of every design version; history after the fix, never a source for code
- `.agent/rules/` — detailed rules (§4)
- `.agent/skills/` — project skills
- `progress.md` — project state and log, managed by `log-skill-lomba` (§5.9)

Ownership rules above are hard rules. Crossing one → ask first.

Never assume stack or structure. Inspect the project first.

## §2 Docs

### 2.1 Files

| File | Source of truth for | IDs |
|---|---|---|
| `docs/00-PROMPT-AWAL.md` | Original idea, frozen. Read only when writing or revising docs | — |
| `docs/01-BRD.md` | Problem, objectives, scope, timeline & deadline | `BR-xx`, `RISK-xx` |
| `docs/02-PRD.md` | Product goals, users, features, user stories, demo script | `F-xx`, `US-xx` |
| `docs/DESIGN.md` | Visual design: colors, typography, spacing, radius, shadows, icons, component styles, Rules to Never Break | — |
| `docs/03-SRS.md` | Functional & non-functional requirements | `FR-xx`, `NFR-xx`, `RULE-xx` |
| `docs/04-TDD.md` | Architecture, decisions, mocked parts, env vars, demo readiness | `ADR-xx` |
| `docs/05-UI-UX.md` | Patterns, copy & error texts, flows, screens (behavior, not visuals) | `SCR-xx` |
| `docs/06-API-SPEC.md` | API contracts | `API-xx` |

- Read only docs relevant to the task. Grep an ID (e.g. `FR-03`) instead of reading whole files.
- Reference IDs in plans, commit bodies, and progress.md.
- Do not create docs outside this list, except the optional competition add-on `docs/99-LOMBA.md` (`JC-xx`).
- **Write order:** 00 → DESIGN → 01 → 02 → 03 → 04 → 06 → 05. Numbers are reading order; UI-UX is written after API-SPEC. DESIGN was fixed on the canvas before any other doc, and the screens in the docs come from `docs/design/MAP.md`. UI-UX §2 Component Inventory comes from DESIGN.md and MAP.md.
- **DESIGN.md** is produced by the vibe skill (canvas workflow, FigCraft) when the user fixes a design version; it is read back from that version's canvas variables and always equals them. The other docs are written after it, from the fixed design. Edit it only when the user asks: apply the values the user gives, bump Version, add a Change Log row. Never invent a visual value; a missing value → stop and ask. Its frontmatter stays first (Google format); its Meta block is at the end.

### 2.2 Doc Rules

- **Meta.** Every doc starts with a Meta block: Status (Draft / In Review / Approved), Version, Updated, Derived from (upstream docs + versions), Change Log.
- **One owner per fact.** Each fact lives in one doc. Other docs reference its ID, never copy it.
- **Open Questions.** Undecided items go in the doc's Open Questions table (`Q-<DOC>-x`, Blocking Yes/No). Never fill a question with an assumption.
- **Approval.** A doc cannot be Approved while a Blocking = Yes question is Open.
- **Versioning.** `0.x` while Draft / In Review; `1.0` at first Approved; after that, every change bumps Version (`+0.1`) and adds a Change Log row.
- **Stale.** A doc is stale when a version in its Derived from is lower than that upstream's current Version. Report stale docs before relying on them.
- Every Meta change is mirrored to progress.md Documentation Status in the same change.

## §3 Session Start

1. Read `Design status` and `Docs` in `docs/design/MAP.md`. Not `FIXED` and `WRITTEN` → §5.2d applies to this session, and docs this file names may not exist yet.
2. Read this file, then `progress.md`. Progress is context, not truth; the code is truth.
   If `progress.md` is missing, read `.agent/skills/log-skill-lomba/SKILL.md` and create it from its Template before anything else.
3. **Sync check.** Report, without fixing:
   - Log entries whose Commit/PR line is not in `git log main`.
   - Stale docs and docs with Blocking Q > 0 (Documentation Status).
4. Classify the task: discovery, requirements, design, implementation, debugging, refactor, testing, review, deployment, docs.
5. Open only the rules (§4) and docs (§2) the task needs.
6. Use find-skill only when specialized knowledge is needed; load the minimum. Use MCP/tools only when their capability is needed.
7. For non-trivial tasks, plan: affected files, risks, verification method, doc impact. Get approval for §5.5 items before implementing. Write each plan step as `[step] → verify: [check]`; a check can be a manual flow.
8. Prioritize Must and Demo features (PRD §3). Flag scope that threatens the deadline (BRD §7).
9. Never "fix" items listed in TDD §8 (Mocked / Simplified) unless asked.
10. If `docs/99-LOMBA.md` exists: report the next competition deadline and time left to Feature freeze (its §1).

## §4 Rules Index

| When the task… | Read |
|---|---|
| Writes or changes code | `.agent/rules/code.md` |
| Touches env vars, database, or API | `.agent/rules/data.md` |
| Touches auth, access, user data, env or secrets, forms / user input, file upload, or dependencies | `.agent/rules/security.md` |
| Touches public pages (landing, company profile, marketing), CTA, WhatsApp links, forms, SEO meta, structured data, sitemap, favicon, images, analytics, or backups | `.agent/rules/launch.md` |
| Touches UI / frontend (screens, components, styles) | `docs/DESIGN.md` first, then `.agent/rules/ui.md`, then the chosen frame in `docs/design/MAP.md` |
| Commits, branches, pushes, or opens a PR | `.agent/rules/git.md` |
| Updates progress.md | `.agent/skills/log-skill-lomba/SKILL.md` |

Read each file at the point it becomes relevant, not preemptively.

## §5 Hard Rules

Zero exceptions unless the user overrides in the current session.

- **5.1 Dependencies.** May add a package when the task needs it, with the configured package manager. Report each one and why in the task summary. Competition rules in `docs/99-LOMBA.md` §3 win.
- **5.2 Scope.** Never create, modify, or delete files outside task scope. If a fix needs another file, stop and ask. Allowed without asking:
  - `.env.example` when adding/removing an env var
  - `progress.md` when logging work
  - `README.md` when features, stack, or setup/run commands change
  - docs, only after the user approved the change (§5.4)
- **5.2a Surgical edits.** Every changed line traces to the request. Never improve adjacent code, comments, or formatting, and never refactor what works. Match the existing style.
- **5.2b Orphans.** Remove imports, variables, and functions your change made unused. Pre-existing dead code: mention it in the task summary, never delete it unless asked.
- **5.2c No speculation.** No features, configurability, or abstractions nobody asked for. No error handling for cases that cannot happen. A simpler approach exists → say so before building.
- **5.2d Design gate.** `docs/design/MAP.md` does not say `Design status: FIXED` and `Docs: WRITTEN` → write no application code: no scaffold, no UI, no components. Say what is missing: not fixed yet (list the versions), or fixed with the docs still pending. Non-UI work only when the user names that task and accepts it runs before the docs. The user says `fix V<n>` → follow `.agent/rules/ui.md` §2. Docs pending → tell the user to run `/vibe` in this folder. Never decide a fix yourself.
- **5.3 Ambiguity.** Multiple valid interpretations → pick the most reasonable one, continue, and state the assumption in the task summary. Stop and ask only for §5.5 items or a choice that is hard to undo. Open questions in docs stay open; never fill them with an assumption.
- **5.4 Doc-code conflict.** Code contradicts docs → stop, report both versions, user decides. Never silently change either side. Exception: new features with no code yet; docs are the reference.
- **5.5 Approval required:** architecture changes, DB schema changes, API contract changes, large refactors, deploy, destructive operations (data deletion, drop, force push).
- **5.6 Scope change mid-task.** Report what is done and undone. Ask: discard, layer on top, or finish current step first. Never leave a broken state. Log in progress.md before switching.
- **5.7 Security.** Never hardcode or commit secrets. Never expose server credentials to the client. Before a deploy, demo, or competition submission: run the full checklist in `.agent/rules/security.md` §3 and report it. Public site: also run `.agent/rules/launch.md` §3 before launch or client handover.
- **5.8 Tests.** Never weaken or delete tests to make them pass.
- **5.9 Auto-log.** Update `progress.md` without being asked, following `.agent/skills/log-skill-lomba/SKILL.md`:
  - right after each task that meets the skill's "When to Log", before reporting it done
  - before switching tasks (§5.6)
  - when the user ends the session or says stop
  Never batch several tasks into one late update.
- **5.10 Competition.** Applies only if `docs/99-LOMBA.md` exists:
  - Its §3 Competition Rules are hard rules (AI usage, allowed tech, pre-existing code). On conflict, stop and ask.
  - Prioritize work by judging weight (§2) and the demo path.
  - After Feature freeze (§1): only bug fixes, polish, and deliverables (§4). Refuse new features unless the user overrides.

## §6 Done

- [ ] Requested behavior works; related IDs satisfied
- [ ] Tests (if any), typecheck, lint pass
- [ ] UI tasks: only DESIGN.md tokens used; its Rules to Never Break respected
- [ ] No regressions; no unneeded code or dependencies
- [ ] Final diff reviewed
- [ ] Security: `.agent/rules/security.md` §3 rows the change touches marked verified / not verified / n/a; no `fail` left
- [ ] Public pages: `.agent/rules/launch.md` §3 rows the change touches marked; no `fail` left
- [ ] Summary states what was verified (and how) and what was not verified
- [ ] Docs updated if decisions changed (after approval); Meta bumped
- [ ] `progress.md` updated via `log-skill-lomba`, incl. Documentation Status

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
