# ui.md

Read when the task touches UI / frontend. Read `docs/DESIGN.md` first.

## 1. Design System

- `docs/DESIGN.md` is the only source of visual values: colors, typography, spacing, radius, shadows, icons, component styles.
- Map DESIGN.md tokens once into the stack's theme/config (e.g. Tailwind theme, CSS variables, Flutter `ThemeData`).
  Components use those tokens only. Never hardcode hex, px, font, or shadow values in components.
- A needed value is missing from DESIGN.md → stop and ask. Never invent one.
- Edit DESIGN.md only when the user asks: apply the values the user gives, bump Version, add a Change Log row.
- DESIGN.md "Rules to Never Break" are hard rules for UI.
- Icons come only from the set in DESIGN.md (`## Components` → `### Icons`). Find and verify every icon name with `.agent/skills/icon-search/SKILL.md`; never write an icon name from memory.
- Component look and states (hover, press, focus, disabled) follow DESIGN.md `components` and its "Components" section.
- Existing UI code conflicts with DESIGN.md → report both (AGENTS.md §5.4). Do not silently restyle.

## 2. Canvas (FigCraft)

The design lives on the FigCraft canvas, which holds several versions. `docs/design/MAP.md` says which one counts: design status, docs status, canvas file, the chosen frame for each screen (`S-xx-<name>`) and its sizes, each component's canvas node and code path.

- **Status first.** `Design status` not `FIXED`, or `Docs` not `WRITTEN` → stop, no UI code (AGENTS.md §5.2d). `docs/DESIGN.md` does not exist before the fix either.
- **Fixing.** The user says `fix V<n>` → every `PAGE` row (`S-xx`) needs one chosen frame set in V<n> at every size of its platform, and every state or overlay needs its frames at the sizes its MAP.md row lists; ask about any screen with alternatives, missing sizes, or none. Read the variables back into `docs/design/versions/V<n>-<slug>.md`, copy it to `docs/DESIGN.md` with a Change Log row, fill MAP.md, set `Design status: FIXED (V<n> <name>, <date>)`, sync progress.md. Then tell the user to run `/vibe` in this folder to write the docs. Only after that, code. Never rename or delete anything on the canvas for this.
- **Build only from chosen frames.** A frame that is not in MAP.md, an unchosen version, or a `@b` alternative that was not picked is not the design, however finished it looks.
- Before building a screen: open its row in MAP.md, then read its frames through the FigCraft MCP (structure + screenshot) at every size in the row. Size frames are named `S-xx-<name>/<size>` or `S-xx-<name>/<platform>-<size>`, states `S-xx-<name>/<state>/<size>`.
- **Sizes.** Build every size in the row, and check the sizes between them too: no overflow, nothing cut off. A desktop app sets the minimum window MAP.md names. A screen is not done until every size in its row works.
- Build shared components before the screens that use them. One canvas component = one code component, same name. Fill its `Code path` in MAP.md when you create it.
- Use the canvas for layout: structure, element order, which components and variants appear, auto layout direction, gaps.
- Take values (colors, fonts, spacing, radius, shadows) from DESIGN.md tokens through the theme, never raw values from the canvas node. A canvas value that is not a DESIGN.md token → report it (AGENTS.md §5.4).
- Exported HTML / React / Tailwind from the tool is reference only. Rebuild with the project's stack, components, and tokens; never paste as-is.
- MCP not connected in this harness → tell the user once. Pencil: the `.pen` file in `docs/design/` is JSON and can be read directly. Otherwise build from DESIGN.md + MAP.md + UI-UX §7 and mark the screen `not verified against canvas`.
- Never edit the canvas unless the user asks. Canvas changed by the user → follow its frames; token differences go to DESIGN.md only after the user confirms.
- Canvas conflicts with DESIGN.md or UI-UX → report both, do not pick one (AGENTS.md §5.4).

## 3. Screens & Behavior

- `docs/05-UI-UX.md` is the reference for behavior: patterns (§3), accessibility (§4), texts & error messages (§5),
  flows (§6), and screens `SCR-xx` with their states, data, and errors (§7).
- User-facing text comes from UI-UX §5 (errors: §5.1). Never write new copy inline without asking.
- Handle all states per screen: loading, empty, error, success.
- Reuse existing components. No duplicate UI patterns.
- Accessibility per UI-UX §4 and SRS NFR.
- If a PR is opened, UI changes need screenshots or video.