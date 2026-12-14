# S2 — Storybook for developers: audit and plan (14 Dec 2026)

**Goal:** developers use Storybook as their reference and copy code from it.

This is an audit and a plan only; no code has changed. It builds on **Batch B** in `docs/templates-plan.md` (the `build-storybook` script, the Netlify deploy at `/storybook`, `test:a11y`, `noindex` and CI), which isn't re-planned here.

Audited on `main` (`f0aa37c`): Storybook 11.0.5 with `@storybook/react-vite`, `@storybook/addon-a11y` and `storybook-addon-pseudo-states`.

---

## 1. Audit

| Area | Finding | Status |
|---|---|---|
| **Story coverage** | 170 story files, 595 stories: all **169 sets** (88 components, 22 Data display, 59 patterns) plus the **Assessment History** screen. Every set has `Default` and `AllVariants`; the History screen has `Default` only. Not covered: the Figma `Backdrop` component (no set; Modal draws its own backdrop), templates (planned T1+), and any Foundations or Getting Started pages | ✅ components and patterns · ❌ foundations and docs pages |
| **Copyable code** | There is **no Docs addon**, so there's no "Show code" panel at all. The stories, written as render functions, would show helper code rather than usage: `sample(globals, en, ar)` in 99 files, `VariantMatrix` in 169, and `pseudo.*` parameters for states | ❌ |
| **Props tables / Controls** | **Empty.** The components carry no `__docgenInfo`, so Storybook has no prop types. The Controls tab shows only the hand-written `argTypes`: Button 2 (`leadingIcon`, `trailingIcon`), TextInput 2, and Badge, Card, Panel and StatCard 0. The cause is the missing Docs pipeline (docgen runs as part of `@storybook/addon-docs`), to be confirmed when it's added. **Prop names and values:** the code follows `docs/component-registry.md`, which maps every Figma property to a same-name prop (variant → union of Figma values, boolean → `is` / `has`, `dir` and states not props). Code-only additions are listed there under "Not in Figma yet" (e.g. Menu `selection="none"`, StatCard `iconTone`, the TextInput trailing button) | ❌ tables · ✅ names by design, to verify once tables exist |
| **Toolbar** | Theme (Light / Dark → `data-theme`) and Direction (LTR / RTL → `dir`, `lang`) are both present, and were used on 14 Dec for axe and keyboard checks in Dark / RTL. They set the whole iframe, so every story follows | ✅ |
| **Description per component** | Not shown: there are no Docs pages. The repo has no per-component description text; Figma keeps it (`descriptionMarkdown`, or plain `description` for the 11 restored on 14 Dec), and the CSS header comments hold a short anatomy | ❌ |
| **Sidebar** | Grouped like Figma: `Components/<page>/<Set>`, `Patterns/<group>/<Set>`, `Helpers`, `Screens`. Onboarding prompts ("Get started", "32% completed") are still on | ✅ / tidy |
| **Accessibility panel** | `addon-a11y` with `a11y.test: 'error'`; violations show per story | ✅ |
| **Content for Batch A** | Stories, previews and configs contain: "Ministry" / "وزارة" (2 files), "هيئة" (3), "PlanA" (4) / "Plan A" (3), **"NOMA"** (3: "NOMA Maturity Model"; `noma.com` was a real domain), "Dubois" (1), "Ahmed Hassan" (10), "Sara Ahmed" (1), and client strategy statements (ChangeElementDialog, ModalForm and pattern previews). The Storybook deploy publishes all of them | ⚠️ add NOMA and the person names to the Batch A list |

---

## 2. Plan

### S2-1 · Docs addon and prop types *(fits Batch B)*
Add `@storybook/addon-docs` 11.0.5 (pinned), so every component gets a Docs page, a props table and the code panel. This is a config-only change that belongs with the other Storybook scripts and deploy settings.
- **A (recommended):** `typescript.reactDocgen: 'react-docgen-typescript'`. It reads TypeScript types, so variant unions show their Figma values (`'primary' | 'secondary' | …`). Builds are slower, which is acceptable for 170 files.
- **B:** `react-docgen`, the default. It's faster, but often shows union props as `string`, so the tables wouldn't list Figma's values.

**Done when** Button's table lists every registry prop with its Figma values, and the axe and variant checks still pass.

### S2-2 · Copyable code *(own batch, S3)*
- **A (recommended):** one **`Usage` story per component** with plain `args` and no helpers, so the code panel shows clean JSX (`<Button variant="primary" size="md">Save</Button>`). Keep `AllVariants` as the visual matrix, with its code panel turned off (`docs.source.code: null`), so nobody copies helper code.
- **B:** a hand-written `docs.source.code` snippet per component. That's exact, but 170 snippets that can drift from the code.

### S2-3 · Getting Started page *(own batch, S3; one MDX page)*
Contents:
- **Install:** what front-end takes from this repo (`build/css/tokens.css`, `tokens.dark.css`; fonts).
- **Importing the tokens:** `import 'tokens.css'`; Dark via `data-theme="dark"` on `<html>`; direction via `dir` and `lang`.
- **Naming:** Figma `bg/primary` → JSON `bg.primary` → CSS `--nl-bg-primary`, with the one exception `radius/full` → `--nl-radius-full-primitive`. From `docs/naming.md`.
- **Rules:** tokens only, logical CSS properties, and digits per #23.
- **How to request a change:** Figma first, Alaa's OK, then a PR (`docs/process.md`), plus who approves what (Mustafa, Ahmed and Hani).

Options:
- **A (recommended):** an MDX page in Storybook, first in the sidebar, linking to the repo docs, so it's one place for developers.
- **B:** a README section only. Developers would have to leave Storybook to find it.

### S2-4 · Foundations pages generated from the token JSON *(own batch, S3)*
Pages for colour (semantic, with Light and Dark side by side), spacing, radius, type and border width. Each row shows the swatch, the CSS name, the value chain (`→ primitive → hex`) and the Figma description.
- **A (recommended):** the doc pages **import `tokens/*.json` at build time** and render the rows, so they can't drift: a token change shows up on the next build.
- **B:** a script writes static MDX tables. That needs a CI check to catch stale tables.

Two pages can't be generated yet:
- **Type:** text styles aren't variables. The page shows the `font/*` primitives plus the text-style list, and typography tokens follow once front-end confirms the proposal.
- **Elevation:** shadow tokens are only proposed. **A:** show the 5 shadows still in use (from `no-token.css`), marked "proposed, overlays only". **B:** leave the page out until the shadow tokens are decided.

### S2-5 · Do / Don't and accessibility per component *(own batch, S3)*
- **A (recommended):** one **`<Name>.docs.ts`** per component holding the description, do, don't, accessibility notes and status. A shared doc block renders it on the Docs page.
  - **Description:** copied from Figma by a read-only export script run locally, like `tokens:export`, into `docs/figma/descriptions.json`.
  - **Do / Don't:** from the Figma docs containers.
  - **Accessibility:** from the registry and handoff (§5, §7).
- **B:** hand-written MDX per component (170 files), with no shared structure and easy drift.

### S2-6 · Status per component *(own batch, S3)*
The statuses are **stable**, **in review** and **proposal**.
- **Source of truth:** a status column in `docs/component-build-plan.md`.
- **Proposed rule:** "in review" means it's in Mustafa's v0.6 review or has open group (c) items; "proposal" means it isn't approved yet, like the new border tokens or DateInput-type patterns; everything else is "stable".

Options:
- **A (recommended):** Storybook **tags** (`tags: ['stable']`), with a badge on the Docs page and the built-in tag filter in the sidebar.
- **B:** a third-party badge addon. It's another dependency to pin and keep compatible with Storybook 11.

### S2-7 · Tidy *(fits Batch B)*
- Turn off the onboarding prompts.
- Give the History screen an `AllVariants`-style story, or note that it's a screen.

---

## 3. What goes where

| Item | Batch |
|---|---|
| S2-1 Docs addon and prop types, S2-7 tidy | **Batch B** (same scripts and config change as `build-storybook`, the deploy, `test:a11y` and CI) |
| S2-2 Usage stories, S2-3 Getting Started, S2-4 Foundations, S2-5 Do / Don't + a11y, S2-6 status | **S3, Storybook docs**: its own PR after Batch B, before or alongside T1. Proposed split: **S3a** (Getting Started, Foundations, status mechanism, the shared doc block) and **S3b** (Usage stories plus per-component docs, done in groups of about 20 components) |

**Order:** Batch A (placeholder data) → Batch B (scripts, CI, deploy, docs addon) → S3a → T1 → S3b in groups alongside the template batches. The deploy never publishes before Batch A.

## Decisions needed
1. **S2-1 docgen:** A `react-docgen-typescript` (recommended) / B `react-docgen`.
2. **S2-2 code:** A a `Usage` story per component (recommended) / B hand-written snippets.
3. **S2-3 Getting Started:** A an MDX page in Storybook (recommended) / B README only.
4. **S2-4 Foundations:** A import the token JSON at build time (recommended) / B generated static tables. Elevation page: A show the in-use shadows as "proposed" / B wait.
5. **S2-5 per-component docs:** A `<Name>.docs.ts` + a shared block, descriptions exported from Figma (recommended) / B hand-written MDX.
6. **S2-6 status:** A Storybook tags (recommended) / B a badge addon. Also the proposed status rule.
7. **Split:** S2-1 and S2-7 go into Batch B; S3a and S3b are their own PRs.
