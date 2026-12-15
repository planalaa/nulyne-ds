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

### S2-5 · Per-component docs, generated from Figma *(S3b; investigated 15 Dec)*
**Goal:** each component's Figma docs container becomes its Storybook Docs page. The pages are generated, never copied by hand, and Figma stays the one place where docs are edited.

#### What's in Figma (read-only inventory, 15 Dec)
**100 docs containers** on the Components and Patterns pages, in three layouts (54 + 31 + 13) plus 2 one-offs (Tooltip, AuthLayout):

| Layout | Sections | Containers |
|---|---|---|
| **Standard** | Overview · Changes from the reference · Anatomy · Properties · Do · Don't · *X · covered here* … · Preview · Light / Dark / RTL | 54 — 49: Button, ButtonGroup, TextInput, Textarea, NumberInput, Select, ChoiceCard, File upload, FormulaBuilder, Tag, Progress, Result parts, Table, Card, Sortable list, TreeItem, Activity & RACI, Alert, Empty state, Sidebar, Top bar, Notifications, Page header & footer, Breadcrumb, Tabs, Pagination, Stepper, Modal, AppShell, SplitLayout, Panel, DataPanel, CardGrid, LibraryCard, DetailSection, GroupedList, FilterBar, StatRow, ResultSummary, StructureTree, QuestionFields, NodeEditor, ScalePreview, LibraryPicker, ModalForm, FormPage, TableField, ToggleSection, Data display. **Without "Changes from the reference":** Link, Controls, Badge, Avatar, Divider |
| **Light** (P-batch style) | title · Overview · Cases + table · Composition · Rules (no Properties, no Do / Don't, no Changes) | 31: ProjectPerformanceCard, ChangeLine, PeriodChip, StatusTrend, MatrixCell, AnalysisListItem, Toast, TooltipListItem, FeedbackNote, TipCard, ListCard, KpiCard, SummaryPanel, ActivityFeed, AlertList, AIInsightsPanel, CoverageGrid, AnalysisDetail, AnalysisCard, EditionTimeline, FilterPanel, RatingDisplay, DateRange, BarChartColumn, RadarLabel, ComparisonBarChart, HeatmapCell, StatusLegendItem, StatusBar, MaturityStateCard, PillarWheel |
| **P3 style** | title · Overview · Anatomy + table · Properties · Do · Don't · Preview · examples (no Changes) | 13: StrategySummary, VisionRoof, GoalColumn, LevelLabel, StrategyHouse, RoadmapChart, ProgressTreeItem, GanttChart, GanttRow, LaneHeader, ValueEntryRow, Composer, ChangeElementDialog (Anatomy, then Properties + table) |

**One-offs:**
- TextInput has a second, nested "TextInput · docs" frame (72:128) inside its Overview.
- Tooltip (1092:2) uses its own section names ("Overview and rules", "Properties (Figma ↔ code)", a loose "Preview").
- **AuthLayout (719:878) has no sections**, only its title.
- Progress has a "ProgressSummary" section without the "· covered here" suffix.
- Result parts' preview is Dark only.
- Table has an extra "Empty" frame.
- ResultSummary and FormPage use their own preview names.
- **Extra sections to keep:** TextInput "Pattern · Date field", Tabs "With icons" and "Two levels and count", Activity & RACI "RACI assignment · Table pattern", FilterBar "Filters button + Drawer" and "layout=labelled", NodeEditor "Content by builder and item type", ScalePreview "Level palette tokens".

**Coverage:** 58 sets are documented in a "covered here" section. 25 sets are matched only by page name ("File upload · docs" for FileUpload) or not at all:
- **Page-named containers** (a map entry fixes these): Checkbox, Radio, Toggle (Controls) · FileUpload · ProgressBar (Progress) · TableCell (Table) · SortableItem · EmptyState · TopBar · NotificationPanel (Notifications) · PageHeader · ProgressSummary · AlertItem (AlertList).
- **No section of their own:** IconButton (mentioned in Button's title only) · ButtonGroupItem · AvatarStatus · SegmentedProgress · AuthHero · GoalCell · DayGroup · BarChart · RadarChart · PieChart · LineChart · PillarWheelPoint.

**Dated notes:**
- Two "Update …" frames: Select (90:155) "Update 29 Nov · MenuItem hasHelpIcon, Menu hasSearch" and Card (194:198) "Update 29 Nov · state=selected".
- Inline dates ("New (22 Nov)", "(Alaa, 12 Nov)") appear in 60 of the 100 containers. They record where a decision came from.

**Stale text found** by a term scan, 29 containers with hits. Some hits are correct: overlays, drag state, TopBar and the segmented Tab still use shadows.
- **Card rule (14 Dec)** — shadow or `elevation/card` still described for cards in 11 containers: Card 194:198, Activity & RACI 252:32, Panel 408:2088, DataPanel 413:3764, DetailSection 878:97, FilterBar 410:2197, ResultSummary 643:12, StructureTree 470:2, NodeEditor 477:337, Data display 145:119, Page header & footer 240:56. Panel's also says "a <section> with no border".
- **Digits (#23)** — "Arabic digits" or "Arabic-Indic" in 12 containers: TextInput 75:482, Textarea 210:795, NumberInput 248:942, Progress 137:3, Result parts 654:126, Table 172:127, Card 194:198, Activity & RACI 252:32, VisionRoof 1739:1974, AIInsightsPanel 1463:137, GanttRow 1728:4476, HeatmapCell 1728:1919.
- **Date format** "DD/MM/YYYY" (agreed: "dd / mm / yyyy") — Table 172:127 (2), Card 194:198, DataPanel 413:3764.
- **`danger`** (renamed `error`, §19.4) — Button 80:931 (7 mentions), Modal 200:259 (6).
- **Code names** — Button's Properties says "disabled is a prop" (code: `isDisabled`) and icons "ReactNode (lucide)" (code: a `LucideIcon` component). Card's Overview describes a `<Card.Header>` compound API, but code uses separate `<CardHeader>` etc., as Card's own covered-here sections say.

#### File format in the repo
**`docs/components/<Container>.md`** — one file per Figma container, generated, never edited.
- **Front matter:**
  - `figma` (file key, container node id, URL)
  - `covers`: the sets it documents, each with its set id and story id; covered-here sets also name their section
  - `status`
  - `exported`, the date
  - `source-hash`, the raw read
  - `body-hash`, so the build can detect a hand edit
  - `lint`: drift warnings, also shown on the page
- **Body sections, in this order:**
  1. Overview
  2. Changes from the reference
  3. Anatomy (annotated image + numbered list)
  4. Properties (table)
  5. Do / Don't (pairs)
  6. any extra sections, under their Figma names
  7. Covered here (one subsection per set)
  8. History
- **Preview sections are dropped:** the live stories, with the Theme and Direction toolbar, replace them.
- **`docs/figma/docs-map.json`:** container id → sets, for the 25 page-named or missing ones above. It's kept in the repo; Figma names don't have to change.

#### How Storybook renders it
- **Packages:** `@storybook/addon-docs` 11.0.5 (S2-1) with the `autodocs` tag, and **one shared Docs page template** (`parameters.docs.page`). There's no MDX file per component.
- **Page layout, top to bottom:**
  1. **The text:** the page looks up its set in `covers` (via `import.meta.glob('docs/components/*.md')`) and renders the body.
  2. **The primary story** with its code panel.
  3. **Props table:** `Controls`, built from `react-docgen-typescript`.
  4. **Every story,** with code.
- **Covered-here sets:** a set documented inside another container shows its own subsection, plus a link to the parent page.
- **Do / Don't examples:**
  - **A (recommended):** live JSX generated from each instance's properties and text. Component names and props match Figma by the registry rule; icon swaps resolve to the lucide icon. This works for components.
  - **B:** PNG exports (`exportAsync`). These are used anyway for slot compositions (Card, Panel, patterns) and for Anatomy. They go in `docs/components/img/` and are linked from the front matter.
- **Lint warnings** show in a warning box at the top of the page until the Figma text is fixed.

#### Export script and drift check
- **Export — A (recommended), same path as the tokens:** a read-only `use_figma` script (cx-team seat) writes the raw read to `docs/figma/docs-raw/<container>.json`. `scripts/figma-docs-to-md.mjs` then turns it into `docs/components/*.md` plus images, and `npm run docs:export` runs the conversion. **No Figma token or secret is needed**, and it runs locally, like `tokens:export`.
- **Export — B:** the Figma REST API (`/v1/files/:key/nodes`) with a personal access token. It could run in CI, but needs a secret (`FIGMA_TOKEN`) and a seat, and the token must never be committed.
- **Drift check** (`scripts/check-docs.mjs`, part of `npm run build`; no Figma access needed). It **fails** on any of these:
  - (1) a story's set has no docs file or map entry;
  - (2) a `covers` set id doesn't match `docs/figma/*-sets.txt`;
  - (3) a value in a Properties table isn't one of the set's variant values (that would catch `danger`);
  - (4) a "Code prop" name isn't a prop of the component (from the docgen output). Exception (Alaa, 15 Dec): names held for the front-end meeting (`docs/frontend-meeting.md`, F178 — Button `disabled` / `isDisabled`, Card `<Card.Header>` / `<CardHeader>`) are warnings until front-end decides;
  - (5) `body-hash` doesn't match, meaning someone edited the file by hand;
  - (6) a client, person or real-domain name appears in the exported docs that `docs/placeholder-data.md` doesn't cover. **Placeholders (Alaa, 15 Dec):** the converter applies the `placeholder-data.md` table to Figma content as it converts it, including example instances (labels, names, emails, sample text) and docs text, so known names become their placeholders automatically. The build fails only on names the table doesn't cover (scanned against the list of reference names and real domains). NOMA and PlanA are our own product and company: replaced in display text, never in code names.

  It **warns** on stale terms (the list above, kept in `scripts/docs-lint.json`) and on files older than the last Figma version.

#### "Update …" notes
- **A (recommended):** "Update" frames become a **History** section at the end of the page, and each also adds a dated line to `docs/changelog.md` on export. Inline "(22 Nov)" notes stay where they are, since they record why a decision was made.
- **B:** move them to the changelog only. The page loses the "why" for the change.

#### `@storybook/addon-designs`
Pin **13.0.0**, which supports Storybook 11 and needs `addon-docs`. Each story gets `parameters.design = { type: 'figma', url }`, with the URL built from the set id in the variants snapshot, so there's nothing to type by hand. The Design tab shows the Figma frame.
- **Who can see the frames:** the file is private, so viewers see the frame only if they have access to the file. Others see a sign-in prompt and no content, which is fine on the public site.
- **Options:**
  - **A (recommended):** an embedded frame (the Design tab).
  - **B:** a plain "Open in Figma" link, with no iframe.

#### Figma tidy-up first (for Alaa's approval; nothing written)
Fix in this order, so the first export is clean:
1. **Card rule text** (F175, extended): the 11 card containers listed above.
2. **Digits and date format:** the 12 + 4 places listed above.
3. **`danger` → `error`:** Button 80:931, Modal 200:259. Also Button's Properties `disabled` → `isDisabled`, icons → "LucideIcon", and Card's Overview code line → the separate part components.
4. **AuthLayout 719:878:** add sections (it has only a title).
5. **TextInput:** rename the nested "TextInput · docs" frame 72:128 (e.g. "TextInput · rules"), so it doesn't count as a second container.
6. **Tooltip 1092:2:** rename sections to the standard names ("Overview", "Properties"); "Preview" as a frame.
7. **Progress 137:3:** rename "ProgressSummary" → "ProgressSummary · covered here".
8. **Fold the Update frames** into the main sections plus a dated line: Select 90:155, Card 194:198.
9. **Add "· covered here" sections** for the 12 sets with no section: IconButton, ButtonGroupItem, AvatarStatus, SegmentedProgress, AuthHero, GoalCell, DayGroup, BarChart, RadarChart, PieChart, LineChart, PillarWheelPoint.
10. **Layouts:** "Light" and "P3" containers keep their layout for now, and the generator maps Cases / Composition / Rules to Overview and Do / Don't. Aligning them to the standard order is F138 / F177, later.

#### Trial (15 Dec, not committed)
Button, Card and Panel were generated by hand from the Figma reads, in the format above, to test it. Findings:
- **The format holds:** the tables come through as Markdown, Do / Don't pairs map cleanly, and Button's examples become JSX.
- **Lint catches real drift:** Button `danger` ×7, `disabled`; Card shadow ×5, "Arabic digits", "28/01/2026"; Panel shadow ×5, "no border".
- **The export must handle one awkward case:** Button's "Row delete" row has several paragraphs in one cell, joined with `<br>`.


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
| S2-2 Usage stories, S2-3 Getting Started, S2-4 Foundations, S2-5 docs generated from Figma (+ addon-designs), S2-6 status | **S3, Storybook docs**: its own PR after Batch B, before or alongside T1. Proposed split: **S3a** (Getting Started, Foundations, status mechanism, the shared doc block) and **S3b** (Usage stories plus per-component docs, done in groups of about 20 components) |

**Order:** Batch A (placeholder data) → Batch B (scripts, CI, deploy, docs addon) → S3a → T1 → S3b in groups alongside the template batches. The deploy never publishes before Batch A.

## Decisions (Alaa, 15 Dec)
- **S2-5 approved as proposed:** the format, the shared page template, the read-only export + converter, the drift check (fail / warn split as listed, with the F178 exception above), a History section for Update frames, and `addon-designs` 13.0.0.
- **Figma tidy-up:**
  - **Items 1–8 approved,** with these refinements:
    - Item 1 replaces F175 and includes a Panel vs Card overview rewrite: the difference is role, not border.
    - Item 2: Latin digits per #23, dates "dd / mm / yyyy".
    - Item 3: `danger` → `error` approved; Button `disabled` → `isDisabled` and Card `<Card.Header>` → `<CardHeader>` are **held** (front-end).
  - **Item 9:** draft texts first (`docs/figma-tidy/covered-here-drafts.md`), with no Figma writes until they're approved.
  - **Item 10:** later.
- **Process for Figma writes:**
  - Save a Figma version first.
  - Per batch: the exact node list with old → new text, before / after screenshots, and a Changelog line under v0.6.
  - **Batches:** (a) items 1–3, (b) items 4–8. Batch (a)'s list goes to Alaa before writing: `docs/figma-tidy/batch-a.md`.
- **Order:** PR #4 (S1) → Batch A (placeholder data, PR #6) → tidy-up (a), (b) → Batch B (Docs addon, prop types, `build-storybook`, deploy, CI) with the docs generator. PRs #3 and #5 stay open.

## Decisions needed (before 15 Dec — answered above)
1. **S2-1 docgen:** A `react-docgen-typescript` (recommended) / B `react-docgen`.
2. **S2-2 code:** A a `Usage` story per component (recommended) / B hand-written snippets.
3. **S2-3 Getting Started:** A an MDX page in Storybook (recommended) / B README only.
4. **S2-4 Foundations:** A import the token JSON at build time (recommended) / B generated static tables. Elevation page: A show the in-use shadows as "proposed" / B wait.
5. **S2-5 per-component docs, generated from Figma** (15 Dec):
   - **Export:** A a `use_figma` read + converter, no secret (recommended) / B the REST API + token.
   - **Examples:** A live JSX (recommended) / B PNG.
   - **Updates:** A a History section + changelog (recommended) / B changelog only.
   - **addon-designs:** A an embed (recommended) / B a link.
   - **Figma tidy list:** the 10 steps above, for approval before the first export.
6. **S2-6 status:** A Storybook tags (recommended) / B a badge addon. Also the proposed status rule.
7. **Split:** S2-1 and S2-7 go into Batch B; S3a and S3b are their own PRs.
