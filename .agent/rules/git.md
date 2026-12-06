# git.md

Read only when committing, branching, pushing, or opening a PR.

## 1. Commit Message

Format: `<type>: <description>`

| Type | Meaning |
|---|---|
| `feat` | New feature |
| `fix` | Bug fix |
| `refactor` | No behavior change, not a fix |
| `style` | Formatting only |
| `docs` | Documentation only |
| `chore` | Tooling, deps, config |
| `test` | Tests only |
| `perf` | Performance, same behavior |
| `revert` | Reverts a previous commit/PR |

- Imperative mood: "If applied, this commit will `<description>`".
- Lowercase after the colon. No trailing period.
- Subject ≤ 50 chars (72 hard limit).
- Optional body after a blank line, wrapped at 72: what and why. Reference IDs (`FR-03`).

```
feat: add login page

Implements FR-01. Users had no way to authenticate.
```

## 2. Branching

- Small, low-risk change → commit directly to `main`.
- Large or risky change (schema, auth, big feature) → branch `<type>/<slug>`, e.g. `feat/leaderboard`.
- More than one contributor → always branch.
- Unsure → ask.
- One logical change per commit. Each commit should build.

## 3. Pull Request

Optional. Open one only if the user asks or the team requires review.

- PR title follows §1 format. Merge with **squash**, so `main` gets `<PR title> (#<n>)`.

Short body:

```
📌 Summary: what and why
🔗 Related: FR-xx / API-xx / SCR-xx
🧪 Testing: how it was tested
📸 Screenshots: for UI changes
⚠️ Notes: breaking changes, known issues
```

## 4. History Safety

- Never force-push `main`.
- Rebase only local, unpushed branches.

## 5. Before Pushing

- Review the diff.
- WIP → confirm with the user before pushing.
