# security.md

Read when the task touches auth, sessions, user data, env vars or secrets, database access, API endpoints, forms or user input, file upload, or dependencies.
Run §3 before a release, deploy, demo, or competition submission.
A security decision recorded in the docs (TDD ADR / PRD-LITE §7) overrides a default here. Docs contradict this file → ask.

## 1. Rules (while coding)

### Secrets

- Never hardcode or commit secrets. Values live in `.env`; `.env.example` holds names only.
- `.env` and `.env.*` stay in `.gitignore` (except `.env.example`).
- Server-only credentials (API keys, service-role keys, DB URLs) never reach client code or the client bundle. Public env prefixes (`NEXT_PUBLIC_`, `VITE_`, `EXPO_PUBLIC_`, …) only for values safe to publish.
- Never log secrets, tokens, passwords, or full request bodies that contain them.

### Auth & access

- Follow the existing auth pattern. Do not invent one. No auth yet and the task needs it → ask.
- Passwords: hash with argon2id or bcrypt, through the stack's auth library. Never plain text, MD5, SHA-*, or reversible encryption.
- Every endpoint and server action checks authentication and authorization on the server, unless the docs mark it public. Hiding a button is not access control.
- Check ownership on every read and write of user data: user A must not reach user B's record by changing an ID.
- Admin routes and pages: server-side role check on every request.
- Sessions and tokens: the auth library's default, or httpOnly + Secure + SameSite cookies. No tokens in `localStorage` unless the docs decide so.

### Input & output

- Validate every external input on the server with a schema (type, length, format). Client validation is UX only.
- DB access through the ORM or parameterized queries. Never build SQL by string concatenation.
- Render user content as text. No `dangerouslySetInnerHTML`, `v-html`, `{@html}`, or `innerHTML` with user data unless it passes an approved sanitizer.
- File upload: check type and size on the server. Never trust the client filename.
- Errors to the client: generic message + correct status code. Never stack traces, SQL, internal paths, or credentials, in responses or logs.

### API & config

- Rate limit auth endpoints (login, register, password reset, OTP) and public or expensive endpoints. Use the stack's existing mechanism; none exists → ask (a new package is AGENTS.md §5.1).
- CORS: explicit allowed origins. Never `*` on endpoints that use cookies or credentials.
- Debug mode, verbose errors, and dev-only routes are off in production config.
- Database: the app uses least-privilege credentials. Client-reachable databases (Supabase, Firebase, …): row-level security or security rules on every table or collection; the service-role key stays on the server.

### Dependencies

- New package → AGENTS.md §5.1. When proposing one, state its last release and known advisories.
- Updating a package with a major version bump needs approval.

## 2. When a rule cannot be met

Stop and tell the user: which rule, why, and the risk. Never ship a silent workaround.
The user accepts the risk → record it in `progress.md` Known Issues.

## 3. Pre-release checklist

Run the full table:
- before a release, deploy, demo, or competition submission
- when the user asks for a security check or audit

Before marking a task done, run only the rows the change touches (AGENTS.md §6).

Mark each row:
- `verified` — evidence: the command and its result, or the file / line checked
- `not verified` — reason (tool missing, no running build, no access)
- `fail` — what is wrong; fix it if it is in task scope, otherwise report it
- `n/a` — the "Applies when" condition is false; say why

Never install a tool just to run a check without approval (AGENTS.md §5.1). Tool missing → `not verified`, name the tool.

| ID | Group | Check | Applies when | How |
|---|---|---|---|---|
| SEC-01 | Secrets | No secrets in tracked files or git history | Always | `gitleaks` / `trufflehog` if installed; otherwise grep for key patterns (`sk_`, `AKIA`, `-----BEGIN`, `password=`, `secret=`) and run `git log -p -- .env*` |
| SEC-02 | Secrets | `.env*` ignored; `.env.example` has names only and matches the env names used in code | Always | `git check-ignore .env`; compare names in code vs `.env.example` |
| SEC-03 | Secrets | No server-only key in client code or build output | Frontend exists | grep client folders and build output for server env names |
| SEC-04 | Dependencies | No known high / critical advisories | Always | `npm audit` / `pnpm audit` / `pip-audit` / stack equivalent |
| SEC-05 | Dependencies | Outdated packages listed; major updates proposed, not applied | Always | `npm outdated` / stack equivalent |
| SEC-06 | Dependencies | No unused packages | Always | `knip` / `depcheck` if installed; otherwise grep each dependency's imports. Removing one needs approval |
| SEC-07 | Config | Debug / dev mode off in production; no dev-only routes exposed | Always | read production config and env |
| SEC-08 | Config | Security headers: CSP, HSTS, X-Content-Type-Options, frame protection (X-Frame-Options or CSP `frame-ancestors`), Referrer-Policy | Web app | read server / framework config; check response headers on a running build |
| SEC-09 | Config | CORS allows explicit origins only | API exists | read CORS config |
| SEC-10 | Input | Every form and endpoint validates input on the server | Forms or API | list endpoints; check each has a schema |
| SEC-11 | Input | No unsanitized user content rendered as HTML (XSS) | Frontend exists | grep `dangerouslySetInnerHTML`, `v-html`, `{@html`, `innerHTML` |
| SEC-12 | Input | No SQL built by string concatenation | Database | grep raw query calls |
| SEC-13 | Auth | Passwords hashed with argon2id / bcrypt | Password login | read register / login / reset code |
| SEC-14 | Auth | Session / token config secure; logout invalidates; reset and OTP tokens expire | Login exists | read auth config |
| SEC-15 | Auth | Rate limit on login, register, reset, OTP | Login exists | read middleware / config |
| SEC-16 | Access | Every non-public endpoint checks auth + role on the server | API exists | list endpoints vs the API doc |
| SEC-17 | Access | Ownership checked on user-data reads and writes | Per-user data | read handlers / queries |
| SEC-18 | Access | Admin routes protected server-side | Admin area | read route guards / middleware |
| SEC-19 | API | Rate limit on public or expensive endpoints | Public API | read middleware / config |
| SEC-20 | API | Error responses carry no stack trace, SQL, or credentials | API exists | read the error handler; trigger one error |
| SEC-21 | Database | RLS / security rules on every client-reachable table; app uses least-privilege credentials | Database | read policies / migrations |

### Report

```
Security check — <date> — <scope: full | task F-xx>
SEC-01 verified — gitleaks detect: 0 leaks
SEC-08 not verified — no running build
SEC-13 n/a — OAuth only, no passwords
Result: N verified · N not verified · N fail · N n/a
```

- Any `fail` left → the task or release is not done.
- A full check is logged in `progress.md` via the log-skill: the Result line, plus each `fail` / `not verified` row.
