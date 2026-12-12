# NuLyne Design System — project memory

This folder is for the **NuLyne Design System V1.0**. Here we read its Figma file, check it, keep our rules, build components and patterns in Figma, and (later) make token files and CSS for front-end. Every new session reads this file first.

## Figma
- DS file (the one we edit): https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/NuLyne-Design-System-v.01 — key `RngKUPOsHTpz8bVBrAzQ7M`
- References, read-only, never edit: Insights `JGEq0z1Qk3qG388wawyxFF` · Strategy `4Rm6r41kta39TcqM43sXgK` · old kit `zCHk8MjGt90geeB30ZYqvp` (reference only)
- Proposal board (FigJam): `ev78pXLCtshiQrUUh6AtIG`. Sync it only when Alaa asks.
- Don't use `XfJp1KeNTLAtx87yQfupOY` (a duplicate of the old kit).

## How to work with Alaa
- English. Direct and honest, no flattery.
- Give options as lettered A / B, recommendation first.
- **Never change anything in Figma without explaining the exact change and getting Alaa's OK.** Reading and auditing are always fine. An explicit request or a chosen option counts as OK.
- Don't revisit decisions; the newer decision wins. Document open questions instead of asking Alaa to chase product.
- Work in Manual mode: nothing changes without a yes.

## Rules (always)
1. Tokens: Primitives → Semantic → Component. Component tokens only when Semantic can't do the job; no 1:1 pass-throughs. Components never use primitives.
2. No raw values in components, patterns or templates: every colour, space, radius, border width and text uses a variable or a text style.
3. Names describe purpose, not appearance, and match code. Details: `docs/naming.md`.
4. One theme for all five products. Light and Dark designed; code ships Light first.
5. Every pattern and template: LTR + RTL, a docs container, a Changelog line, a front-end handoff section.
6. Build only from DS components and semantic tokens. Use our components first; if one is missing, say so — don't draw it.
7. Copy reference text word for word; flag test data, don't fix it.
8. Check every build with a screenshot.
9. No PMO (Execution) logic until the business requirements arrive.
10. Accessibility: WCAG 2.1 AA. Any exception is documented and goes to Mustafa.

## Where things are
- `docs/system.md` — what NuLyne is, team, files, current status and version
- `docs/rules.md` — design rules: tokens, components, RTL, accessibility, references
- `docs/naming.md` — token, component and property naming
- `docs/tokens.md` — collections, tiers, export format
- `docs/process.md` — how we build and approve new work
- `docs/library-checks.md` — the 8 library checks and where we stand
- `docs/decisions.md` — decisions log (newest wins)
- `docs/open-questions.md` — what waits on Mustafa, front-end or product
- `docs/sources.md` — documents that live in the claude.ai Project, not here
- `tokens/` — DTCG export of the Figma variables (`primitives.json`, `semantic.light.json`, `semantic.dark.json`, `components.json`). `build/css/` is generated from `tokens/` by `npm run tokens`; never edit it by hand.
- `sandbox/` — a preview (Vite + React), not product code: it only uses token names from `build/css/` (raw values only in `sandbox/src/no-token.css`). Product components belong to front-end (Next.js). `npm run dev` runs it, `npm run storybook` runs Storybook, `npm run build` checks and builds it (fails on any raw colour or size).
- `docs/component-build-plan.md` — step 08: the 88 component sets in code, in batches. Read it first in every session that builds components; update it after every component. Props: `docs/component-registry.md`. How: skill `build-react-component`.

## Approvals
- Mustafa (design manager) approves the DS. Ahmed and Hani (front-end) co-own token architecture, naming, JSON and the pipeline. Mohammed Bash sets up the token build. Alaa owns the export from Figma.
- The front-end handoff is one file and is sent only after migration.
