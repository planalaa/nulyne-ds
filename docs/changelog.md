# Changelog (repo)

The design system's own version history is the Figma **Changelog** page (semantic versions; current v0.6). This file records what changed in this repo (tokens, code, docs), newest first. Each entry names its PR.

## 21 Dec 2026 — Token removals T5 / T6 (branch `sync/docs-2026-12-21c`)
- **Tokens re-exported** (all collections compared with Figma: the only differences are these removals): `statCard/infoLabel`, `statCard/infoValue` (T5) and `font/size/10`–`13` (T6) deleted → 463 variables (Primitives 188, Semantic 157, Component 118). CSS: 6 declarations fewer.
- **StatCard** info label, value and suffix use `--nl-text-info` directly. No code used `--nl-font-size-10`–`13`.
- **Docs re-exported:** Data display (StatCard row). Modal, Button, NodeEditor, Panel and ChoiceCard were already current (#22); Settings, TakeAssessment, ChangePackage are template pages, outside the docs export.
- **Front-end meeting:** T5 and T6 decided by design (removed); C10 was logged in #22.
- **Reviewer:** StatCard bindings and description match code; new F215 (stale Data display Anatomy line 145:321), F216 (262 board texts bound to the deleted font sizes); F214 still open.
- **Follow-up:** Data display re-exported after the Anatomy fix (F215 closed). Front-end meeting T9 = keep as is (F64 closed).

## 21 Dec 2026 — Last docs fixes re-exported (branch `sync/docs-2026-12-21b`, PR #22)
- **Re-exported:** Modal (200:265 `tone=error`, 200:329 neutral uses warning), Button (211:1235 `tone=error`), NodeEditor (`tone=error`), Panel (Code line with `number`), ChoiceCard (Code line covers `type="button"`). Settings, TakeAssessment and ChangePackage are template pages, outside the docs export.
- **Audit:** F210, F212 fixed in Figma; new F213 (the reviewer's three Code-line items), fixed; new F214 (4 "danger" texts on the Settings and ChangePackage template pages, open).
- **Front-end meeting:** C10 — `has*` show / hide booleans in code (proposal: show when the prop is set).

## 21 Dec 2026 — Docs fixes re-exported (branch `sync/docs-2026-12-21b`, PR #22)
- **Re-exported:** Modal (tone values, FeaturedIcon tones, Anatomy, Code line with `icon`), Panel (Code line `icon tone`, `hasNumber` row), LibraryCard (Separators row), ChoiceCard (`type` values, `badge`, `status`, `size` rows).
- **Audit:** F201, F204 fixed in Figma · F210 mostly fixed (Modal 200:329, Button 211:1235, NodeEditor docs still stale) · F212 mostly fixed (ChoiceCard `badge` / `status` need `hasBadge` / `hasStatus` in code: decision open).

## 21 Dec 2026 — Docs follow-up to #21 (branch `sync/docs-2026-12-21b`)
- **Docs re-exported:** Modal and Button (`tone=error`, not `intent=destructive`; focus rule), Panel and ChoiceCard (`hasIcon` rows).
- **ConfirmDialog (F211, A):** only `tone=error` is destructive and starts focus on Cancel; neutral, success and warning start on the confirm button. New story `NonDestructiveFocus` (warning).
- **Audit:** F199 fixed in Figma (12 / 12 separators bound) · F204 and F210 mostly fixed, with a few Modal / Panel docs texts still stale (listed in the rows) · F211 decided (A) · F205 closed by design · F201 open (narrowed to 2270:960, "36px" in 2270:962 unclear) · new F212 (incomplete ChoiceCard / Panel property tables, Low).

## 21 Dec 2026 — Docs follow-up to #20 (branch `sync/docs-2026-12-21`)
- **Docs re-exported** (REST, all 100 containers): no content change — the 21 Dec Figma edits were to set descriptions and bindings, which the docs export doesn't carry. Descriptions checked directly: the 7 rewritten ones have no escape codes.
- **ConfirmDialog:** default icon and FeaturedIcon tone per `tone` as the Figma variants (neutral circle-alert on warning, success check, warning save, error user-x); `icon` stays a prop, chosen per use (F209, Alaa).
- **LibraryCard:** CSS already used `--nl-border-width-default`; no change.
- **Audit F199–F209:** fixed in Figma F200, F203, F206, F207 · closed by decision F208, F209 · moved to the meeting list F202 · still open F199 (6 CardActions separator widths), F201, F204, F205. New from the reviewer: F210 (stale Modal / Button docs texts), F211 (focus in a `warning` dialog, Alaa decides).

## 21 Dec 2026 — Insights migration DS sync (branch `sync/insights-migration-2026-12`)
- **Tokens re-exported** (all 469 variables compared with Figma): new Semantic `border/divider` (→ `--nl-border-divider`; Light gray/100, Dark primary/700); `statCard/infoLabel` aliases `text/info`.
- **Docs re-exported** (REST): ChoiceCard, LibraryCard, TextInput, Select, Textarea, Data display; drift check clean.
- **Components:** CardDivider `border.divider` · LibraryCard section separators, paddings and `kind="template"` · ChoiceCard `type="button"` `icon` · Panel `icon` + `tone` · StatCard info icon `icon.info` (swappable) · `error={true}` shows `helperText` as the error (TextInput, Select, Textarea) · StructureTree node `type` picks the tree icon.
- **After the reviewer (vs Figma):** StatCard info default chevron mirrors in RTL (Figma chevron-right) · ConfirmDialog success glyph `Check` (was CircleCheck) · `fieldError` ignores an empty helper text. Figma-only findings in the audit: F199–F209.
- **Not in code yet:** the five template rows (Builder, Result, TakeAssessment, Library, Dashboard) — no template code exists; they go to the template batches.
- **Front-end meeting list:** `border/divider`, `statCard.infoLabel` = `infoValue` merge candidate, Panel `icon` / `tone`, ChoiceCard `icon`, `error={true}`, StructureTree node `type`.

## 16 Dec 2026 — F196–F198 (branch `docs/f196-f198`)
- **Figma only:** RadarChart top label 270 wide; small BulletItem dot centred on its line. Code was already right.
- **Docs re-exported:** Tabs and Tag (count pill 20, letter box 20).

## 16 Dec 2026 — F192–F194 and the bell badge (branch `fix/f192-f194`)
- **Token:** `tab/countSize` size/18 → size/20.
- **As in Figma:** EntityTag letter box 20 × 20 · TopBar badge centred on the top end corner of the bell button · name and role on one line with an ellipsis (TopBar max 200 wide, Sidebar fills) · EditionTimelineEntry period 100 wide · BarChart series labels 4px under the plot.
- LineChart value labels, threshold label and the gap between status bars were already right in code.
- **CardGrid:** its four `cards` slot properties are one in Figma now; snapshot in `docs/figma/pattern-sets.txt` updated.
- **Open:** F196–F198.

## 16 Dec 2026 — Docs texts for the 14px minimum (branch `docs/min-14px`)
- **Figma:** 44 docs texts, 21 text style descriptions and 3 set descriptions now say 14px (version 2433564780654993945, changelog 2229:2). "Reference" columns unchanged.
- **Re-exported:** Button, Badge, Avatar, Select, Sidebar, Table, Activity & RACI, Top bar, Data display. The Typography page has no exported page.
- **Front-end meeting list:** TableCell `actions` / `deleteLabel`, and the unused sizes 10–13 (F195).

## 16 Dec 2026 — TableField as in Figma, F191 (branch `fix/table-field-f191`)
- **TableField:** the empty text is centred; its Arabic sample text is Figma's. Rows show only the delete button, named "Remove {row name}", here and in the TableFields of ChangeElementDialog and ModalForm.
- **TableCell `actions`:** new props `actions` (which buttons, default all three) and `deleteLabel`.
- **Samples:** the actions column header is hidden visually, as in Figma; its style was not loaded in some stories.

## 16 Dec 2026 — Minimum font size 14px (branch `typography/min-14px`)
- **158 font sizes** of 10–13px in 94 CSS files are now 14/20. No token changed: text styles are not exported, code writes them from the font primitives.
- **Build check:** `npm run build` fails on any font size below 14px (tokens, no-token values, CSS, inline styles).
- **As in Figma:** CountBadge 20 × 20 (TopBar badge moved) · TableCell avatar name and email on one line with an ellipsis · LineChart labels 40 high · RadarChart labels 176 wide · EntityTag sm letter box 16 × 20 · Tab count pill 20 high.
- **BarChartColumn, BarChart status:** category labels max 2 lines with an ellipsis; a cut label shows its full name in a Tooltip on hover and keyboard focus.
- **Open:** F192–F195.

## 16 Dec 2026 — Docs for the review-comment changes, F186–F189 (branch `docs/figma-2026-12-16`)
- **Docs re-exported:** Controls (RatingOption, RatingScale), Stepper, TableField, Pagination, Select. Iconography, ChangePackage and TakeAssessment changed in Figma only (no exported page).
- **Token:** `icon/strokeWidth` is now an alias of `borderWidth/default` (still 1px).
- **RatingOption:** the focus ring is drawn inside the segment, as in Figma. F187 and F188 are Figma-only fixes; code was already right.
- **Handoff corrections** 18–21.

## 16 Dec 2026 — Table row hover (branch `fix/table-row-hover`)
- **TableCell:** hover now colours the whole row with `bg.hover`, as the Table docs say; it coloured only the cell under the mouse. A selected row keeps `bg.selected`. Closes F183.
- **Open:** F185 logged, the progress bar track is hard to see on a hovered row in Light (possible `bg/progressTrack` → gray/150). No change now.

## 16 Dec 2026 — After Mohamed's review comments (branch `sync/figma-2026-12-16-comments`)
- **New token:** `icon/strokeWidth` = 1 (`--nl-icon-stroke-width`, Component; 468 variables now). Every Lucide icon draws a 1px stroke at any size, set once in `sandbox/src/IconDefaults.tsx` (app and Storybook). `border/default` has a new description; no other token changed.
- **RatingOption / RatingScale:** joined segmented scale instead of the 48px tiles (value + label on one line, selected `bg.primary` + `text.onPrimary`). Same API and keyboard.
- **StepItem:** the current step is filled (`bg.primary`, `text.onPrimary`). **TableField:** the header action is Button md.
- **Change types:** shown as Added · Edited · Deleted (مُضاف · مُعدَّل · محذوف); values stay `add | edit | delete`. No story or sample in code shows a change-type label yet, so nothing to replace; recorded in `component-registry.md` for the ChangePackage template.
- Before / after: `docs/screenshots/figma-2026-12-16-comments/`.

## 16 Dec 2026 — Follow-up to the token sync (branch `fix/contrast-follow-up-2026-12-16`)
- **Known a11y list:** F180 (Alert), F181 (TableCell) and F182 (CardMetaItem in ModalForm) added with a #26 reference (Alaa, 16 Dec). #26 is marked "send to Mustafa now".
- **F184:** 5 variable descriptions and the AppShell, Pagination and Select docs now give the new Light values in Figma; `tokens/` descriptions and the 3 docs pages re-exported.

## 16 Dec 2026 — Token sync: background option F, Light only (branch `sync/tokens-2026-12-16`)
- **Tokens (Light):** `bg/page` gray/25 → gray/50 · `bg/surfaceSunken` gray/50 → gray/75 · `bg/hover` gray/25 → gray/75 · `border/subtle` gray/75 → gray/150 · `border/default` gray/200 → gray/300. Dark, Primitives and Component tokens unchanged (467 variables compared).
- **By decision:** a hovered table row now has the same colour as the table header (`bg/hover` = `bg/surfaceSunken`).
- **Contrast:** 3 new Light findings (F180–F182), none in Dark; #26 ratios updated. Also recorded: F183 (table hover colours one cell) and F184 (Figma texts with the old values).

## 15 Dec 2026 — Batch A: placeholder data on the public site (PR #6)
- About 107 display-text replacements in 22 sandbox files: organisation names (Ministry of Sport, PlanA Agency, NOMA, CDO Office) → "Organisation A" / "Platform A" / "Digital Office"; sports-sector strategy text → neutral service text; 14 person names → an invented cast with matching example.com addresses and initials. Product copy and code names (keys, prop values, story IDs) are unchanged. Table: `docs/placeholder-data.md`.

## 14 Dec 2026 — S1: sync of the 14 Dec Figma decisions (branch `sync/figma-2026-12-14`)
- **Tokens:** 4 new Semantic tokens from Figma — `border/successSubtle` (green/300 · green/800), `border/errorSubtle` (red/300 · red/800), `border/warningSubtle` (amber/400 · amber/800), `border/brandSubtle` (primary/300 · primary/600). Nothing else changed (467 variables compared). Token check counts 192 / 156 / 156 / 119.
- **Card rule (card decision 2B):** all cards have no shadow and a 1px inside border; tinted cards get the border that matches their fill. StrategySummary pillars and EmptyState `bordered` 2px → 1px (dashed). Overlays and drag state keep their shadows. Details: `docs/handoff-corrections.md` rows 14–17.
- **CardGrid:** fixed column tracks (can't drop a column); `--_gap` for the Detail workshop override (`space.md`); stories for the Library 3-column and workshop 2-column grids.
- **Docs:** handoff corrections, front-end meeting (new token names, elevation use), token counts.
