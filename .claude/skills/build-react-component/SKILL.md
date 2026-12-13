---
name: build-react-component
description: Build one NuLyne component set from the Figma DS file as a React component in sandbox/src/components/, from its registry section, with every variant and state, stories, checks, reviewer and a Figma comparison. Use for each set in docs/component-build-plan.md, in table order.
---

# Build one NuLyne component

You build **one** component set (or one pattern set: same steps, folder `sandbox/src/patterns/<Name>/`, snapshot `docs/figma/pattern-sets.txt`, catalog `sandbox/src/patterns/catalog.tsx`). Follow the steps in order; don't skip one. Read `CLAUDE.md` first if you haven't this session. Never change Figma.

**Figma tools:** only the cx-team connector's tools (`mcp__e08415c7-3916-42b7-a912-5912f2d8ce4d__*`: `create_session`, `use_figma`, `get_screenshot`, `get_metadata`, `get_variable_defs`), read-only scripts only (decided 13 Dec; the old `figma` connector is being removed).

## 0. Before you start
- Open `docs/component-build-plan.md`. The set must be `todo`, and every set in its "Depends on" column must be `built` or later. If not, stop and say which one is missing.
- Read the set's line in `docs/figma/component-sets.txt`. If the set may have changed in Figma since that read, re-read it read-only (properties, variant values, nested instances) and note the difference in the plan file.

## 1. Registry section
- Read the set's section in `docs/component-registry.md`. If it's empty, fill it now from the Figma properties and `docs/source/frontend-handoff.md`, following the mapping rules at the top of the registry.
- Never invent a prop. Anything the handoff asks for that Figma doesn't have goes under "Not in Figma yet".
- If the handoff and Figma disagree, don't pick one: write it in the Notes column and ask Alaa.

## 2. Component and CSS
Folder `sandbox/src/components/<Name>/`:
- `<Name>.tsx` — the component. Props exactly as the registry. Contained sets are imported from their own folders, never redrawn.
- `<Name>.css` — beside it. Class names `nl-<kebab-name>` and `nl-<kebab-name>--<prop>-<value>` (BEM-like).
- `<Name>.variants.ts` — the combination matrix: every Figma variant combination **without** `dir` and **without** hover / focus / pressed, as prop objects. Stories and the Components page both read this file.
- `index.ts` — re-export.

CSS rules (checked by `npm run sandbox:check`):
- Only `var(--nl-…)` for colour, space, size, radius, border width, font. Never a raw colour, px, rem or font name. If a value has no token, add it once to `sandbox/src/no-token.css` with a "no token: <why>" comment and use that variable.
- Logical properties only: `inline-size`, `block-size`, `padding-inline-start`, `margin-block-end`, `inset-inline-start`, `border-start-start-radius`… Never left/right/top/bottom, width/height for layout direction.
- States: `:hover`, `:focus-visible` (focus ring as in `button.css`: `--sandbox-focus-gap` + `--sandbox-focus-ring-outer`), `:active`. Disabled uses the native attribute or `aria-disabled`, not a hover-able class.
- Arabic: under `[dir='rtl']` use the `font/ar/*` equivalents (family IBM Plex Sans Arabic; line heights from the Arabic text styles). Latin-only text (scores, codes, code letters) keeps the English style (`docs/rules.md`). **Arabic text is never below 14px** (handoff §3): any Arabic style below 14 in Figma becomes 14/20 in code (audit F72). Digits: percentages, scores, money, file sizes, codes and versions Latin; dates and counts Arabic-Indic; question numbers Arabic-Indic in a phrase, Latin as a code ("Q1").
- Directional icons mirror in RTL when the Figma icon is flagged "Mirrors in RTL".

Icons: `lucide-react` (pinned). The Figma name `icon/<name>` → the lucide component of the same kebab name. If it doesn't exist, use the closest and record it in `docs/component-build-plan.md` Notes.

## 3. Accessibility (from the handoff)
- Native element first (`button`, `a`, `input`, `select`…). Role, accessible name, keyboard and ARIA as the handoff says for this component.
- Visible focus on every interactive part. Text 4.5:1 and UI 3:1 (WCAG 2.1 AA); known exceptions are in `docs/open-questions.md` (A · Accessibility exceptions) — don't fix them in code, note them.
- Never colour alone for meaning.

## 4. Stories
`<Name>.stories.tsx` (Storybook, CSF):
- **Default** — the default variant, with controls for every prop.
- **All variants** — a matrix of every combination from `<Name>.variants.ts`. Every Figma combination (without `dir` and interaction states) must appear.
- **States** — hover, focus-visible and pressed shown with the pseudo-states addon (`parameters.pseudo`), plus the non-interaction states.
- One story per value of each variant property.
- Light/Dark and LTR/RTL come from the Storybook toolbar; don't make separate stories for them.
Stories use CSF 4: `import preview from '../../../.storybook/preview';` then `preview.meta({ component })` and `meta.story({ … })`.
Then add the component to `sandbox/src/components/catalog.tsx` (key = Figma set name) so the sandbox Components page shows it in its Figma page group.

## 5. Checks
- `npm run build` — must pass (tokens, TypeScript, tokens-only scan of all of `sandbox/src`, Vite build).
- Open the stories in Storybook: Light, Dark, LTR, RTL. The accessibility panel shows no violations, or each one is explained in the plan Notes.

## 6. Figma comparison
- One Figma screenshot of the set (read-only `get_screenshot` on the set node), and a Storybook screenshot of the same states.
- List **every** visible difference (size, spacing, colour, radius, text, icon, alignment, RTL) in the plan file Notes, as "fixed" or "open: <why>". Fix differences that are code mistakes.

## 7. Reviewer
Run the `reviewer` agent on the Figma set (it reviews the Figma side against the rules and the latest audit). FAILs that come from the new code: fix them. OPEN items: copy their audit ids into the plan Notes.

## 8. Update the plan
Set the row's Status (`built` after step 5, `checked` after steps 6–7) and Notes. The batch commit happens at the end of the batch, not per component.
