# Code sync brief — Insights migration DS changes (20 Dec 2026)

For Claude Code in `~/Documents/nulyne-ds` (GitHub `planalaa/nulyne-ds`). Source list: `ds-sync-log.md` (put next to this file in `docs/`) — every row with ☐ (19 rows, 17–20 Dec). DS file `RngKUPOsHTpz8bVBrAzQ7M`, changelog under v0.6 (page 3:3). Publish the DS library before starting (BuilderTemplate page-height change, 20 Dec, is not published yet).

## Rules (repo CLAUDE.md applies)
- One branch `sync/insights-migration-2026-12`, one PR, Alaa merges (squash). Split into several PRs only if the token re-export makes the diff hard to review.
- Re-export tokens and docs from Figma first (REST export, read-only token in `.env`), then components, then stories / templates.
- Checks before the PR: build (variant check, docs drift check, Storybook check, 14px check), a11y Light+LTR and Dark+RTL, keyboard, reviewer agent vs Figma (`descriptionMarkdown`).
- Report per row: done / not applicable in code / blocked (why). Then tick the rows in `ds-sync-log.md`.

## Work list (grouped)

### 1. Tokens (re-export)
- New semantic `border/divider` (Light gray/100 #E6E6E6, Dark primary/700) → `--nl-border-divider`.
- `statCard/infoLabel` now aliases `text/info`; StatCard info icon `icon.info`.
- Semantic space `space.2xsPlus` / `space.xsPlus` used by LibraryCard.

### 2. Components
- **CardDivider**: colour `var(--nl-border-divider)` (solid + dashed).
- **LibraryCard**: separators as 1px section borders in `border/divider` (pillar solid border-bottom; model dashed border-top on Created By and actions; scale/template dashed border-top on actions); paddings per the sync-log row; new `kind="template"` (image area, header, text, footer with CardMeta + secondary sm "Use").
- **Panel**: optional `icon` (+ `tone`, default info) rendered as a FeaturedIcon before the title.
- **ChoiceCard** `type="button"`: optional `icon`, centred icon + label, gap `space.xs`, icon colour = label colour (`currentColor`).
- **TextInput / Select** error state: `helperText` renders as the error message (red, `aria-describedby` / `role="alert"`), shown in error even when `hasHelperText` is false.
- **TreeItem / TreeNodeIcon**: icon from `node.type` (pillar / dimension folder / subDimension list / question), never from depth.
- **ConfirmDialog** `tone="success"`: icon colour `icon.success`.
- **StatCard** info: see tokens.

### 3. Templates / stories
- **BuilderTemplate**: sidebar selected = pillarLibrary (pillar) / assessmentModels (assessment); page height grows with content (no fixed / viewport height, `min-height` only); pillar validation copy "Pillar Name Is Required" / "Please Select Pillar Type" (AR اسم المحور مطلوب / يرجى اختيار نوع المحور); pillar level-1 node icon = dimension.
- **ResultTemplate**: sidebar selected = history on every tab; gap-analysis chart LTR with English labels (Operating Model & Structure, Process Excellence, Governance & Risk, Human Resources & Capability, Digital Enablement & Data Management, Performance Management); new 6th tab `history` showing the assessments history table.
- **TakeAssessmentTemplate**: My Assessments card — dashed dividers above and below the date row, badge beside the title; pillar card footer `justify-content: space-between`.
- **LibraryTemplate**: StatCard icons (gallery-vertical-end, list-filter, circle-question-mark), pillar preview "Created By / Updated" row space-between, modelsLibrary header secondary action "Models Library" (outline lg, AR مكتبة النماذج).
- **DashboardTemplate** Create New menu: item padding 12/16, md size, top-aligned icon + text, list padding `space.xs`.

### 4. Front-end meeting list (add, don't decide)
- New token names: `border/divider`, `space.2xsPlus`, `space.xsPlus`.
- `statCard.infoLabel` = `statCard.infoValue` → merge candidate.
- Panel `icon` / `tone` and ChoiceCard `icon` prop names.

## Prompt to paste into Claude Code
> Sync the nulyne-ds repo with the DS changes from the Insights migration. Read `docs/code-sync-brief-2026-12-20.md` and `docs/ds-sync-log.md` (all ☐ rows). Follow CLAUDE.md: branch `sync/insights-migration-2026-12`, re-export tokens and docs from Figma first, then components, then templates/stories; run all checks (build, variant, docs drift, Storybook, 14px, a11y Light+LTR and Dark+RTL, keyboard, reviewer vs Figma); open one PR and report per row (done / n.a. / blocked). Don't merge.
