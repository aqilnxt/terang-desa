---
name: icon-search
description: Find and verify icon names before using them in UI code. Use whenever a task adds, changes, or reviews an icon.
---

# Icon Search

Icons come only from the set named in `docs/DESIGN.md` (`## Components` → `### Icons`). Never write an icon name from memory: names that look right often do not exist.

## Commands

Run from the project root (Node 18+):

```bash
node .agent/skills/icon-search/icons.mjs search <set> <term...>   # terms are OR-ed: "gear cog settings"
node .agent/skills/icon-search/icons.mjs check <file|set:name...> --set <set>  # 0 ok, 1 missing, 2 no data, 3 nothing checked
node .agent/skills/icon-search/icons.mjs svg <set:name> [--size 24]
node .agent/skills/icon-search/icons.mjs sets [filter...]         # sets + license
```

The first use of a set downloads its data via npm into `~/.cache/vibe-icons` (outside the project; not a project dependency). If npm fails, the script uses the Iconify API.

## Workflow

1. Read the set prefix from DESIGN.md `### Icons`.
2. `search <set>` with 2–4 synonyms of what the icon shows. Pick from the results.
3. Nothing fits → stop and ask. Never switch to another set, never draw a custom icon.
4. Use the name in the stack's form:
   - Iconify component (`@iconify/react`, `iconify-icon`, Tailwind Iconify plugin): the `set:name` as is.
   - The set's own package (e.g. `lucide-react`): convert the verified name (`lucide:circle-check` → `CircleCheck`). Typecheck confirms the import.
   - Inline SVG: output of `svg`.
   - Neither package installed → ask first (AGENTS.md §5.1).
5. Run `check --set <set>` on changed files that contain `set:name` names (add the logo set after a comma if DESIGN.md has one). Exit 1 → fix every `MISSING` (wrong name, typo in the set, uppercase, or a name from another set). Exit 2 → no icon data reachable: report the icons as unverified; never guess. Exit 3 → wrong path or no icon name found: fix the command, or add `--allow-empty` only when the file really has no icons. Only exit 0 counts as verified.
6. UI-UX docs, previews, or Stitch prompts list an icon as `UNVERIFIED` → verify it with steps 2–5 when you build that screen.
