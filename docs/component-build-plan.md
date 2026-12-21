# Component build plan (step 08)

Source of truth for building the 88 component sets on the "— Components —" pages in code (`sandbox/src/components/`). Every session reads this file first and updates it after every component.

- Figma snapshot: `docs/figma/component-sets.txt` (read 12 Dec 2026: 88 sets, 2,353 variants).
- How to build one set: `.claude/skills/build-react-component/SKILL.md`.
- Props: `docs/component-registry.md` (filled batch by batch).
- Order: a set is built after every set it contains (nested instances). Depth 0 contains no other set from the 88.

## Done (12 Dec)
All 88 component sets are built in `sandbox/src/components/`, compared with Figma, reviewed and committed (batches 1–9), plus the FeaturedIcon helper and the exported Logo / LogoMark SVGs. Every Figma variant (without `dir`) exists in code: `npm run build` checks 89 variant files against the snapshot. Components page: 88 of 88. Final axe pass over every Storybook story: see "Wrap-up pass" below. Open after this step: the Data display page (22 sets, under Patterns) and the Figma fixes in the audit.

## Insights migration sync (21 Dec, branch `sync/insights-migration-2026-12`)
Source: `docs/ds-sync-log.md` (☐ rows 17–20 Dec) and `docs/code-sync-brief-2026-12-20.md`.
- **Tokens:** `border/divider` (new Semantic), `statCard/infoLabel` → `text/info`. 469 variables; nothing else differs from Figma (all compared).
- **CardDivider:** `border.divider`. **StatCard** info: icon `icon.info`, the icon can be swapped (`icon`; default chevron). **ConfirmDialog** success: already `icon.success` through FeaturedIcon (no change).
- **ChoiceCard** `type="button"`: optional `icon` (16, no token: `--sandbox-choice-card-icon`), `currentColor`, gap `space.xs`. **Panel:** `icon` + `tone` (FeaturedIcon before the title, after the number).
- **TextInput / Select / Textarea:** `error={true}` shows `helperText` as the error message (`fieldError` in `shared/FieldLabel.tsx`), also without `hasHelperText`.
- **TreeItem / StructureTree:** the icon comes from the node `type`, never the level; StructureTree nodes take `type`.
- **LibraryCard:** separators as 1px section borders in `border.divider`; paddings per kind (Figma section heights match exactly in Storybook); new `kind="template"` (image 169, no token: `--sandbox-library-card-image`; footer CardMeta + secondary sm "Use"). Snapshot: LibraryCard 10 variants, ChoiceCard and Panel `hasIcon`.
- **Reviewer (21 Dec, 3 runs):** code matches every synced binding. Fixed: StatCard RTL chevron mirrors; ConfirmDialog success `Check`; `fieldError` empty text. Figma-only, in the audit: F199–F201, F203–F208 (a), F202 (c), F209 (Alaa decides).
- **Open:** Figma dash 3/2 (LibraryCard) and 4/4 (CardDivider) are CSS `dashed`. Template rows (BuilderTemplate, ResultTemplate, TakeAssessmentTemplate, LibraryTemplate, DashboardTemplate) have no code yet (templates plan, PR #3): carried to the template batches.

## Status
`todo` → `built` (component, CSS, stories, sandbox:check pass) → `checked` (Figma comparison and reviewer done) → `committed` (batch commit).

## Per batch
1. Build each set with the skill, in table order.
2. Compare each set with its Figma screenshot, next to the same states in Storybook; list every visible difference.
3. Run reviewer on the batch; fix FAILs in the new code; report OPEN items with their audit ids.
4. Put the reviewer's new findings straight into `docs/audit-2026-12-11.md` with F-numbers (decided 12 Dec): description escapes and visible bugs → (a); Figma content and docs fixes, contrast for Mustafa (next to F41) → (b); naming, prop and token questions, unbound sizes (join F71) → (c).
5. Commit the batch, update this file, then report (built, differences found, open items) and go on with the next batch. Stop only for decisions that can't be made from the docs.

## Blockers and open points
- **Handoff file:** `docs/source/frontend-handoff.md` (the claude.ai Project version, ending with §19.4). Newer sections win.
- **Sets outside the 88 that some sets contain (decided 12 Dec):**
  - **Flag** (Iconography) — TextInput `type=phone` shows a placeholder where the flag goes; no Flag component yet.
  - **FeaturedIcon** (Data display) — built as a helper component before batch 7 (EmptyState), also used by ConfirmDialog (batch 8). Row 0a below.
  - **Logo, LogoMark** (Logo page) — SVG assets exported from Figma before batch 9 (Sidebar). Row 0b below.

## Batch 1 notes (12 Dec)
- **How Figma was compared:** bindings read for every variant and state (size md / LTR per set, plus sizes), one Figma screenshot per set next to the Storybook matrix (Light/Dark, LTR/RTL), and DOM measurements (heights, padding, gaps). Every Figma variant without `dir` exists in code (`scripts/check-variants.mjs`: 471 / 471).
- **Accessibility:** axe on every matrix, Light + LTR and Dark + RTL: only colour contrast on `text.link` (outline Button, Link default) on `bg.page` / `bg.selected` — a token question for Mustafa, not a code bug. Dark + RTL clean.
- **Typography:** components use the `font/*` primitives (size, line height, weight) because text styles are not tokens yet (audit N1, typography proposal in `docs/tokens.md`).
- **Preview hook:** `data-nl-state="hover|focus|pressed"` forces a CSS state in previews (matrix, Components page). Not part of the component API.

### Reviewer, batch 1 (12 Dec)
All 10 Figma sets: no raw value, no primitive binding, no broken variable, RTL text all `font/ar/*`, instances all local. Code FAIL found through it and fixed: ButtonGroupItem and NumberInput default `size` is `sm` in Figma (code had `md`).
- **OPEN (known):** T1-4 / F26 padding token forms (Button, ButtonGroupItem, TextInput) · C3-1 / F11 Link `default` · C3-5 / F9 NumberInput default variant not top-left · B-1 / F28 Button description · B-3 / F30 Button icon strokes on `text/*` tokens.
- **FAIL (new, Figma only — in the audit as F42–F51: group (a) except F43 (N-2), which is group (b)):** N-1 IconButton description has literal `&amp;…` codes · N-2 IconButton description says "same variants as Button" (it has 9 of 13) · N-3 ButtonGroupItem `&amp;quot;` · N-4 Link `&amp;…` and `&quot;` · N-5 TextInput description escaped three times · N-6 Textarea, N-7 NumberInput, N-8 Checkbox, N-9 Radio, N-10 Toggle literal `&lt;` `&gt;` `&quot;` · N-11 closed: `rules.md` now says one docs container per component set (12 Dec).
- **Skipped:** B-4 / F31 (closed in docs).

## Batch 2 notes (12 Dec)
- **How Figma was compared:** bindings read for every LTR variant of all 10 sets (ProgressBar values 0/50/100 per tone and size), one Figma screenshot per set next to the Storybook matrix (Light/Dark, LTR/RTL). Variant coverage 194 / 194 (`check-variants`: 20 components). Components page: 20 of 88, 665 cells, no console errors.
- **Fixed while checking:** forced-state selectors now match through preview wrappers (FileUpload dragOver, RatingOption hover/focus); FileUpload's file input had no name (axe `label`) — now labelled by the title and described by the hint.
- **Accessibility (axe, Light + LTR and Dark + RTL):** token contrast only, for Mustafa: `text.link` on `bg.page` 4.32:1 (SegmentedProgress value, F41 / F63) · `text.inverse` on `entityTag.project` 4.37:1 (EntityTag PR letter, decorative, likely accepted: F69) · `text.secondary` on `bg.infoSubtle` 4.23:1 (FileUpload dragOver hint: F68). Disabled Tag text is exempt (inactive component).
- **No token, written once in `no-token.css`:** RatingOption segment 48 (a tile until 16 Dec), ColorSwatch 40, Tag remove 16, EntityTag letter 16 / 32, SegmentedProgress `count=5` height 6. The `size/*` primitives exist (48, 40, 16, 32, 6) but components can't use primitives (rule 1); all six are unbound in Figma (F71, group c).
- **Shared:** `useIsRtl` hook for built-in text (labels, fixed copy) — NumberInput now uses it too. `PreviewState` adds `dragOver` to the preview hook.
- **Arabic we wrote (flag for the content owner):** Tag "إزالة {label}", AvatarStatus "متصل" / "غير متصل", EntityTag type names, ColorSwatch "المستوى N". FileUpload's dragOver "أفلت الملفات للرفع" and SegmentedProgress "التقدم:" are Figma's own text.

### Reviewer, batch 2 (12 Dec)
All 10 Figma sets: no unbound fill, stroke, radius, padding, gap, text style or effect; no primitive binding; instances local; every bound token has WEB `var(--nl-…)` and a description. No code FAIL.
- **OPEN (known):** T1-2 / F27 ColorSwatch `chart/level/N` · T1-5 / F25 EntityTag `entityTag/*` · F35 `bg/progressTrack` description (ProgressBar, SegmentedProgress) · C3-6 / F9 Divider default not top-left · C3-7 / F10 ProgressBar `value` order and SegmentedProgress `count` order · C3-11 / F21 EntityTag entity kinds.
- **FAIL (new, Figma only — in the audit since 12 Dec as F52–F71):**
  - F52 (a) · N-12 SegmentedProgress: all 24 `count=5` variants store a black fallback in 72 segment paints (bound to `bg/progressTrack` / `bg/progress`), so Figma renders them black (e.g. 1739:238). High.
  - F61 (b) · N-13 ProgressBar RTL labels (104) and F62 (b) · N-14 SegmentedProgress RTL values (22) use Arabic-Indic digits (٤٠٪); our rule is Latin digits for percentages, so code is right and Figma changes. High.
  - F53 (a) · N-15 FileUpload RTL `hint` (154:16) starts with "PDF" without U+200F. Medium.
  - F63 (b) · N-16 SegmentedProgress value text binds `text/link` but isn't a link (rule 3). Code follows Figma. Medium.
  - F64 (b) · N-17 AvatarStatus `offline` fill binds `icon/subtle` (icon tokens are for strokes). Code follows Figma. Medium.
  - F70 (c) · N-18 Badge: `variant=selectable` is a behaviour, and `state` exists only for it (52, not a full matrix); `dir` before `state`. Medium.
  - F54–F60 (a) · N-19 to N-25 descriptions with escape codes: Badge and EntityTag escaped several times; FileUpload, Tag, Divider, ProgressBar, SegmentedProgress literal `&quot;` (Divider also `&lt;` `&gt;`). High.
  - F65 (b) · N-26 No docs container of their own: RatingOption, ColorSwatch (Controls), EntityTag (Badge page). Medium.
- **Skipped (closed in docs):** C1-R4 RatingOption RTL score style, C1-R5 EntityTag RTL letter styles (F4); N-11 docs containers per page.
- **Checked as fine:** Tag RTL sample "وسم ١" is a count (Arabic-Indic allowed).

## Batch 3 notes (12 Dec)
- **How Figma was compared:** bindings read for every LTR variant (CircularProgress values 0 / 50 per size and tone, plus ring geometry), hidden layers and RTL variants; Figma screenshots next to Storybook for PeriodChip, CircularProgress, ChangeLine and BulletItem. Variant coverage 98 / 98 (30 components); Components page 30 of 88, 763 cells, no console errors.
- **Arabic text is never below 14px** (handoff §3; decided again 12 Dec): every Arabic text in code is at least 14/20 in RTL — Tag, Textarea helper, RatingOption, PeriodChip (label, date, count), CardMetaItem, CardText, BulletItem `sm`. Figma's small `font/ar/*` styles are below 14 (F72, group b since 12 Dec). Scan of all 30 built components in RTL: none below 14.
- **Accessibility (axe, Light + LTR and Dark + RTL):** token contrast only, for Mustafa: CardText subtitle `cardText.subtitle` (`text.subtle`) on `bg.page` 4.12:1 (Light) · PeriodChip `outside` `text.disabled` 2:1 (Light; F80). CardText subtitle added to Mustafa #2. Dark + RTL clean.
- **Shared:** `VisuallyHidden` helper (RaciCell, ChangeLine).
- **No token, written once in `no-token.css`:** BulletItem dot 6, CardMetaItem icon 18, TreeNodeIcon 16, RaciCell 48 × 24 and icon 16, PeriodChip width 96, draft dot 8, count inset 3; visually hidden box 1px (technique). CircularProgress ring thickness is SVG geometry in the TSX.
- **Arabic we wrote (flag for the content owner):** RaciCell "مسموح" / "غير مسموح", ChangeLine "تغيّر من … إلى", PeriodChip "مسودة". Sample texts are Figma's own.

### Reviewer, batch 3 (12 Dec)
All 10 Figma sets: no unbound fill, stroke, radius, padding, gap, text style or effect; every RTL text uses `font/ar/*`; booleans are booleans; instances local; every bound token described. No code FAIL.
- **OPEN (known):** T1-5 / F25 `cardText/subtitle`, `treeNodeIcon/dimension` · C3-7 / F10 CircularProgress `size=[sm,lg,md]` · C3-11 / F21 TreeNodeIcon entity kinds · C3-13 / F12 ChangeLine `tone=muted` · C3-10 / F21 PeriodChip status scale.
- **FAIL (new, Figma only — in the audit since 12 Dec):**
  - F77 (c) · N-27 RaciCell (251:108) `state=[allowed,denied,none]`: `state` means interaction state elsewhere (same call as F13). Medium.
  - F73–F76 (a) · N-28 to N-31 descriptions with escape codes: CircularProgress (`&amp;#39;`, `&amp;quot;`), CardMetaItem (`&amp;quot;`, `&lt;`, `&gt;`; also says "16px icon", the icon is 18), FactCard (`&lt;tone&gt;`), RaciCell (`&quot;`). High.
  - F78 (b) · N-32 FactCard RTL `labelAr` default "منشور · الإصدار ٢": version number in Arabic-Indic digits (versions stay Latin) and "·" where Arabic uses "،". Code now uses "منشور، الإصدار 2" (our default text, digits rule; decided 12 Dec). High.
  - F71 (c) · N-33 Unbound sizes (same kind as F71): PeriodChip width 96, draft dot 8, count inset 3 · BulletItem dot 6 · CardMetaItem icon 18 · TreeNodeIcon 16 · RaciCell 48 × 24 and icon 16 · CircularProgress ring thickness (arc inner radius). High that they are unbound.
  - F79 (b) · N-34 No "· docs" container of their own (same kind as F65): CircularProgress, BulletItem, CardText, CardMetaItem, CardDivider, TreeNodeIcon, FactCard, RaciCell (ChangeLine and PeriodChip have one). High as a fact.
- **Low, not counted:** BulletItem description says "default dot icon.info" while the value is `neutral`; `dir` listed before `type`.
- **Skipped:** N1 (`font/*` from text styles); PeriodChip `radius/full` is the Semantic token, not F23.

## Batch 4 notes (12 Dec)
- **How Figma was compared:** bindings read for every LTR variant with hidden layers (NotificationItem info / error, PaginationItem start / middle), effect styles `elevation/1` and `/3`; Figma screenshots next to Storybook for Tab and StepItem (LTR + RTL). Variant coverage 79 / 79 (40 components); Components page 40 of 88, 842 cells, no console errors.
- **Accessibility (axe, Light + LTR and Dark + RTL):** for Mustafa: MatrixCell `faded` (50% opacity) 1.99:1 · Tab underline selected `text.link` on `bg.page` 4.32:1 (F41). Dark + RTL clean. No Arabic text below 14px (scan).
- **Shadows:** `elevation/1` (Tab selected) and `elevation/3` (Toast) are written once in `no-token.css` until the shadow tokens exist (proposed, `docs/tokens.md`).
- **Contexts for later batches:** `TabsContext` (Tab, for Tabs in batch 8). PaginationItem has a preview helper like ButtonGroupItem.
- **No token, in `no-token.css`:** status dot 8 (StatusTrendDot, CountBadge dot), MatrixCell width 160 and faded opacity, CountBadge 16 and ring 1.5, Toast icon 20 and max width 480, NotificationItem circle 32 and icon 16, TooltipListItem dot 6.
- **Arabic we wrote (flag for the content owner):** Toast "إغلاق", NotificationItem "غير مقروء", BreadcrumbItem "مستويات أخرى", StepItem "مكتمل".

### Reviewer, batch 4 (12 Dec)
All 10 sets: every RTL text uses `font/ar/*`; booleans are `has…`; default value first and default variant top-left; instances local; every bound token described. No code FAIL. Findings went straight into the audit:
- **New:** F82 (a) entity codes in 7 descriptions · F83 (a) CountBadge fixed width 16 (code hugs) · F84 (b) MatrixCell faded 1.99:1 · F81 (b) BreadcrumbItem hover underline · F85 (b) PaginationItem `radius/md` vs handoff `radius.sm` · F86 (c) StepItem `state` · F87 (c) MatrixCell `state=faded` and its opacity.
- **Joined existing rows:** F71 (new unbound sizes), F72 (MatrixCell, NotificationItem, Tab count, StepItem description), F79 (7 sets without their own docs container), F41 (underline Tab label).
- **OPEN (known):** T1-5 / F25 `notificationItem/unreadDot` · T1-2 / F27 `chart/level/*` · C3-10 / F21 status scales · C3-13 / F12 Toast `tone=progress` · C3-14 / F13 NotificationItem `state` · F39.
- **Skipped:** C1-4 CountBadge ring; N1.

## Batch 5 notes (12 Dec)
- **How Figma was compared:** bindings read for ButtonGroup, Select (md, all states), MenuItem and ChoiceCard key states, Avatar (all initials sizes + md of every type), FileItem, ProgressSummary, BreakdownItem, RatingScale, TagInput; Figma screenshots next to Storybook for ChoiceCard and MenuItem. Variant coverage 156 / 156 (50 components); Components page 50 of 88, 994 cells, no console errors.
- **ButtonGroupItem width (deferred from batch 1):** decided from the handoff (ButtonGroup items use Button padding): code hugs the label; Figma's fixed 80 is a Figma fix (F88).
- **Fixed while checking:** MenuItem error hover is `bg.errorSubtle` (code had the grey hover); ChoiceCard `button` fills its container; Select reopens on the selected option.
- **Accessibility (axe, Light + LTR and Dark + RTL):** for Mustafa: ChoiceCard tile selected `text.infoStrong` on `bg.infoSubtle` 3.32:1 (Light). Dark + RTL clean. No Arabic text below 14px (scan).
- **Keyboard:** ButtonGroup and RatingScale radiogroups (arrow keys, reversed in RTL, roving tabindex); Select select-only combobox (↑ ↓ Enter Space Esc). Checked by hand in RTL for Select.
- **No token, in `no-token.css`:** `elevation/card` shadow, ChoiceCard tile icon 20.
- **Arabic we wrote (flag for the content owner):** FileItem action names, TagInput "إضافة", ProgressSummary "التقدم:", Avatar status words.

### Keyboard test, ButtonGroup and RatingScale (12 Dec)
Real key presses in LTR (Light) and RTL (Light and Dark): Tab lands on the selected item (roving tabindex), arrows move selection and focus and wrap, reversed in RTL; focus ring visible; `role="radio"` + `aria-checked` in a named radiogroup; RatingScale summary updates (`aria-live`). Two FAILs found and fixed: a focused selected ButtonGroupItem lost its `bg.brand` fill (white label on white); RatingOption's name ran together ("5Excellent", now "5 Excellent").

### Reviewer, batch 5 (12 Dec)
All 10 sets: no raw fill, stroke, radius, padding, gap, text style or effect; T1–T3 pass; instances local. No code FAIL (code follows the handoff where Figma differs). Findings went straight into the audit:
- **New:** F90 (a) ChoiceCard tile collapse · F93 (a) MenuItem description misses `error` · F88 (b) ButtonGroup fixed 80 · F94 (b) ButtonGroup `radius/xs` vs handoff `radius.sm` · F91 (b) BreakdownItem count digits · F95 (b) score / percentage digits (RatingScale, FileItem, ProgressSummary) · F96 (b) tile contrast 3.32:1 · F97 (b) Avatar default `3xs` vs `md` · F89 (c) FileItem `state` vs `status` · F98 (c) ChoiceCard `size=compact`.
- **Joined existing rows:** F71, F72, F79, F82.
- **OPEN (known):** F1, F33, F34 (TagInput) · F2, F8, F14 (MenuItem) · F8 (ProgressSummary).
- **Open question added (Alaa):** digits for file sizes in Arabic.

## Batch 6 notes (12 Dec)
- **How Figma was compared:** bindings read for every LTR variant (slots walked one level), SortableItem hover / selected / dragging details and the Arabic text styles of the RTL variants; Figma screenshots next to Storybook for Disclosure and SortableItem. Variant coverage 41 / 41 (60 components).
- **Fixed while checking:** CardHeader used `<header>` (a banner landmark outside an article, axe) — now a `<div>`.
- **Accessibility (axe, Light + LTR and Dark + RTL):** clean after the fix. No Arabic text below 14px (scan).
- **No token, in `no-token.css`:** `elevation/2` shadow, SettingsLinkCard icon 32, SortableItem nav selected bar 3 (F5), overline letter spacing 0.6.
- **Arabic we wrote (flag for the content owner):** CardHeader "إجراءات أخرى", TableHeaderCell "تحديد الكل", SortableItem "إعادة ترتيب" / "تعديل" / "حذف".

### Reviewer, batch 6 (12 Dec)
All 10 sets: T1–T3 pass; no raw fills, strokes, radius, padding, gap, text or effects (slot content included); instances local. No code FAIL (samples already use Latin version digits). Findings went straight into the audit:
- **New:** F78 extended (CardHeader RTL version "٢٫٠") · F10 extended (TableHeaderCell `align` order) · F100 (c) CardActions `actions` vs `count`.
- **Joined existing rows:** F71, F72, F79, F82. **OPEN (known):** F5 (SortableItem bar), F12 (Disclosure tone).
- **Open question added (Alaa):** question numbers in Arabic — count or index?

## Batch 7 notes (12 Dec)
- **FeaturedIcon helper** built first (row 0a): EmptyState uses it; ConfirmDialog (batch 8) will.
- **How Figma was compared:** bindings read for key variants of every set (TreeItem sampled over variant × level × state), RTL text styles; Figma screenshots next to Storybook for MetricCard and SidebarItem (LTR + RTL). Variant coverage 111 / 111 (70 components + FeaturedIcon); Components page 70 of 88, 1142 cells, no console errors.
- **Accessibility (axe, Light + LTR and Dark + RTL):** for Mustafa: MetricCard tinted label `text.secondary` on `bg.infoSubtle` 4.23:1 and on `bg.brandSubtle` 3.75:1 (Light). SidebarItem preview wrappers were `<nav>` (duplicate landmarks, preview only) — now `div`. No Arabic text below 14px (scan).
- **No token, in `no-token.css`:** BarListItem plan marker 3 wide and 4 overhang, SidebarItem collapsed width 44; AnalysisListItem closing bar reuses the 3px bar value.
- **Arabic we wrote (flag for the content owner):** RACI abbreviation titles, Alert "إغلاق", StatusTrend sample label.

### Reviewer, batch 7 (12 Dec)
All 10 sets + FeaturedIcon: T2, T3, C2 and Rule 6 pass; slots walked (no raw values). No code FAIL. Findings went straight into the audit:
- **New / extended:** F78 (ActivityItem RTL "·"; code sample now "،") · F95 (BarListItem value digits, if money) · F12 (`tone` brand / accent in MetricCard, FeaturedIcon) · F101 (c) RaciRow `variant` → `type` (Low).
- **Joined existing rows:** F71, F72, F79, F82. **OPEN (known):** F5, F6, F15, F20, F26, F27.
- **Low, not counted:** AnalysisListItem selected is 2px taller than the others (border counted in layout); BarListItem RTL caption has a space before "،".

## Batch 8 notes (12 Dec)
- **Digits rule:** question numbers added (Arabic-Indic in a phrase, Latin as a code; handoff §7); open question closed.
- **How Figma was compared:** bindings and inner parts of every set (overlays: header / body / footer, ConfirmDialog actions, Drawer header / footer, Tooltip content, Menu sections); Storybook views of Tooltip and Stepper in RTL. Variant coverage 38 / 38 (80 components + FeaturedIcon); Components page 80 of 88, 1177 cells, no console errors.
- **Keyboard test (handoff §5), real key presses, LTR and RTL:** Modal, Drawer, ConfirmDialog, Tooltip, Menu, Tabs — all pass after two fixes: (1) a backdrop click on Modal / Drawer sent focus to the body instead of the trigger; (2) a backdrop click on ConfirmDialog moved focus out of the dialog. Both fixed with `preventDefault` on the backdrop's mousedown. Tooltip timing measured in the page (hidden at 250 ms, shown at 350 ms).
- **Shared:** `useDialog` hook (focus in, trap, Esc, return to the trigger), `Overlay.css` backdrop (`bg.backdrop`). Button now takes a React 19 `ref`.
- **Accessibility (axe):** Dark + RTL clean; Light only the known underline Tab label (F41). No Arabic text below 14px.
- **No token, in `no-token.css`:** Modal widths 560 / 784 / 960 / 1440, ConfirmDialog 448, Drawer 440, Menu 320 and list max height 320, Tooltip beak 6 and delay 300 ms, Stepper line 2, dialog margin.
- **Reviewer (Figma side):** new F102 (Tooltip `list` slots attached to nothing, a), F103 (Menu item restyled by overrides, b), F104 (Tabs test labels, b); F71, F72 (FormFooter, ConfirmDialog, Menu), F78 (FormFooter "·"), F79, F82 extended. OPEN: F8, F10, F16, F17, F26, F41. Nothing to fix in code.
- **Arabic we wrote (flag for the content owner):** "إغلاق", Pagination "السابق" / "التالي" / "الصفحة" / "التنقل بين الصفحات", Breadcrumb "مسار التنقل" / "مستويات أخرى".

## Batch 9 notes (12 Dec)
- **Logo / LogoMark:** all 3 tones of each exported from Figma as SVG (`exportAsync`, read-only), saved unchanged in `sandbox/src/assets/logo/`. Sidebar uses the inverse tone.
- **How Figma was compared:** bindings and inner parts of every set; Figma screenshots of Sidebar, FormulaBuilder and ProjectPerformanceCard next to Storybook in LTR and RTL. Variant coverage: all 88 sets + FeaturedIcon pass; Components page 88 of 88, 1273 cells, no console errors.
- **Keyboard:** Sidebar collapse button (Enter toggles, aria-expanded and label follow, focus stays); FormulaBuilder token delete (Backspace / Delete, focus moves to the previous token; fixed: focus was lost).
- **Accessibility (axe):** Dark + RTL clean apart from matrix-only duplicate landmarks (6 Sidebars, 2 NotificationPanels on one page). Light: known `text.link` 4.32:1 (F41: TableCell score, back link, outline Buttons) and `text.secondary` on `bg.infoSubtle` 4.23:1 (tinted Card text, as MetricCard). Fixed: PageHeader `<header>` made a second banner → div; TableCell progress bars and selects had no name → `fieldLabel`. No Arabic text below 14px.
- **Reviewer (Figma side):** new F105 (ProjectPerformanceCard raw padding, a), F106 (3 stale descriptions, a), F107 (achievement label vs handoff, b), F108 (PageHeader RTL meta test copy, b), F109 (Logo / LogoMark raw colours, b), F110 (ProjectPerformanceCard has no content props, c), F111 (TableCell `captionTone` base value, c); F41, F71, F72, F78, F82, F87, F95 extended. OPEN: F3, F20, F21, F26. Each set has its own docs container. Nothing to fix in code (code already uses Latin scores, `space.md`, the handoff label).
- **Decisions taken from the docs:** PageHeader keeps Figma's `type` (handoff writes `variant`); TopBar's CountBadge keeps Latin digits like CountBadge (batch 4) — see the open question on count badges; FormulaBuilder validation uses Alert's description (regular text, as Figma).
- **No token, in `no-token.css`:** elevation/header shadow, Sidebar 256 / 68 and collapse top 22, Logo 132, NotificationPanel 384, ProjectPerformanceCard 256, TableCell input 96.
- **Arabic we wrote (flag for the content owner):** Sidebar item labels, TopBar button names ("تبديل المظهر", "تبديل اللغة"), NotificationPanel empty title "لا جديد لديك", FormulaBuilder toolbar labels, TableCell action names, collapse / expand labels.

## Wrap-up pass (12 Dec)
- **axe on every Storybook story:** 417 stories × 2 (Light + LTR, Dark + RTL), 834 runs.
- **Dark + RTL:** clean apart from disabled Tag (exempt), the decorative EntityTag letter (known), MenuItem help button (F113) and matrix-only duplicate landmarks. No Arabic text below 14px anywhere.
- **Light, already in the audit:** `text.link` 4.32:1 (F41: Link, outline Button, underline Tab, SegmentedProgress, TableCell score, PageHeader back link), ChoiceCard tile 3.32 (F96), CardText subtitle 4.12 (Mustafa #2), FileUpload hint 4.23 (F68), EntityTag letter 4.37, MatrixCell faded (F84), PeriodChip outside 2:1 (F80).
- **New, added to the audit:** F41 extended (outline Button pressed 3.32, hover 3.68), F68 extended (tinted Card text 4.23, MetricCard tinted labels 4.23 and brand 3.75), F84 extended (every faded tone), F114 MatrixCell neutral 3.57:1, F113 MenuItem help button inside a menu item (nested interactive).
- **Fixed in code:** Sidebar `strategyWorkspace` is taller than a screen; its footer spilled out of the dark background (white text on the page, 1.04:1). The nav now scrolls and header and footer stay in view.
- **Accepted, no change:** Tab with a count named "Overview, 3 items" (axe label-content-name-mismatch): the name starts with the visible label, as WCAG 2.5.3 asks, and adds the count in words (handoff). Disabled Tag (1.48 / 1.81:1): disabled controls are exempt. Duplicate landmarks on matrix stories (several Sidebars / NotificationPanels on one page).

## Batch 10 · Data display (13 Dec)
The "Data display" page (142:85) sits under "— Patterns —" in Figma: 22 sets, 224 variants. FeaturedIcon was built before batch 7 (row 0a), so 21 sets with 218 variants are new. Snapshot: `docs/figma/data-display-sets.txt` (the variant check reads it). GanttRow and SummaryPanel are patterns (step 09), not here.
- **Charts are reference SVG / CSS, drawn from data props, no chart library** (front-end hasn't chosen one). Geometry is computed from values (handoff §17), not copied from Figma padding. Each chart is a `figure`: the drawing is `aria-hidden` and a visually hidden table carries the data (D1 A).
- Two commits: 10a parts and cards (10 sets, 158 variants), 10b charts (11 sets, 60 variants).

| # | Set | Node | Variants | Depends on | Commit | Status | Notes |
|---|---|---|---|---|---|---|---|
| 89 | StatCard | 142:135 | 8 | Badge, FeaturedIcon | 10a | committed | Built + Figma compared: tones × trends; info = chevron + infoLabel / infoValue. Scores Latin and Poppins in RTL (Figma "٣٫٧" — F95). Info contrast = Mustafa #3. |
| 90 | ScoreCard | 142:237 | 12 | CircularProgress, Badge | 10a | committed | Built + Figma compared: a button with `aria-pressed`; selected bg.unread + border.info. Level code "L 4" Latin in RTL (F120). Audit: F8, F121 |
| 91 | RatingDisplay | 1386:1859 | 12 | — | 10a | committed | Built + Figma compared: `role="img"`, name "Priority 4 out of 5" (handoff). Audit: F117, F119 |
| 92 | DateRange | 1387:701 | 2 | Badge | 10a | committed | Built + Figma compared: two <time>s; the line is decorative; read as one text with the duration. |
| 93 | MaturityStateCard | 1739:1954 | 4 | SegmentedProgress | 10a | committed | Built + Figma compared: current / target colours; steps aria-hidden (the level text says it; axe fix). Audit: F68, F122 |
| 94 | ChartLegendItem | 144:167 | 12 | — | 10a | committed | Built + Figma compared: li with a decorative swatch. Audit: F118 |
| 95 | StatusLegendItem | 1673:984 | 56 | — | 10a | committed | Built + Figma compared: 14 tones × inline / stacked; shared tone map with StatusBarSegment. Audit: F118, F119 |
| 96 | HeatmapCell | 1686:1082 | 32 | — | 10a | committed | Built + Figma compared: a button with `aria-pressed`; tint opacity 25 / 45 / 70 by intensity; none = "–". Fixed: severity and intensity "low" shared a class (all low cells were green). Audit: F116, F118 |
| 97 | RadarLabel | 1682:917 | 8 | — | 10a | committed | Built + Figma compared: value Latin in Poppins. Audit: F119 |
| 98 | PillarWheelPoint | 1740:1266 | 12 | — | 10a | committed | Built + Figma compared: `side` is logical in code (Figma acts physical, F123). Audit: F115 |
| 99 | BarChartColumn | 1681:800 | 16 | — | 10b | committed | Built + Figma compared: bar height = value % of the plot; muted = faded bar + text.disabled (F126, F127). Numbers stay Poppins in RTL (F119). |
| 100 | BarChart | 1682:892 | 4 | BarChartColumn | 10b | committed | Built + Figma compared (LTR + RTL): series (grouped bars on bands, 0–5) and status (columns, threshold line + label). Axis at the inline start; RTL reverses the order. Table with category / value headers (fixed during checks). Series bar order: code draws series 1 first, Figma series 2 first. |
| 101 | LineChart | 690:742 | 4 | — | 10b | committed | Built + Figma compared: points spread evenly, y from the scale; RTL mirrors x, axis on the right (F124). Value labels optional. |
| 102 | PieChart | 144:130 | 4 | — | 10b | committed | Built: arcs from shares; pie and donut (inner 60%); RTL mirrored (counter-clockwise, F125). Not screenshot-compared (Figma call limit). |
| 103 | RadarChart | 1682:969 | 4 | RadarLabel | 10b | committed | Built + Figma compared: equal angles from the top, clockwise (counter-clockwise in RTL); rings thirds (5) or 25–100% with scale (8); toned RadarLabels. Fixed: labels overlapped neighbours in the matrix (side margins). |
| 104 | StatusBarSegment | 1673:996 | 14 | — | 10b | committed | Built: grows by its share; shared tone map with StatusLegendItem. |
| 105 | StatusBar | 1673:1011 | 2 | StatusBarSegment | 10b | committed | Built + compared with Figma bindings: 12 high, radius.full, gap 3xs; segments as data so the table lists them. |
| 106 | ComparisonBarRow | 1685:936 | 6 | Badge | 10b | committed | Built + Figma compared: a tr; bars aria-hidden (the caption carries the numbers); grid at 25 / 50 / 75%. Fixed: a 0.5px gradient failed the raw-value check → 1px lines. |
| 107 | ComparisonBarChart | 1685:1213 | 2 | ComparisonBarRow, Badge | 10b | committed | Built + Figma compared: a real table with KPI / scale / Variance / Status headers. Fixed: end ticks overflowed into the next column. |
| 108 | PillarWheel | 1740:1365 | 2 | PillarWheelPoint | 10b | committed | Built + Figma compared (LTR + RTL): point i at −67.5° + 45° × i on the ring (index, not value; counter-clockwise in RTL); label on the outer side; hub, needle, legend; a visually hidden list of pillars. 4–8 pillars. |
| 109 | ChartCard | 144:256 | 2 | Badge, ChartLegendItem, Select, BarChart | 10b | committed | Built + Figma compared: a section named by its h3; legend, count, caption, filter Select; chart as children. |

### Batch 10b notes (13 Dec)
- **Figma compared:** screenshots of BarChart, RadarChart, PillarWheelPoint and the structure of every chart; Storybook in LTR and RTL for BarChart, LineChart, RadarChart (8 axes RTL), PillarWheel (RTL), ComparisonBarChart and ChartCard (RTL).
- **Screen readers:** each chart is a named `figure`; drawing `aria-hidden`; the visually hidden table read back correctly in RTL (caption, headers, rows). ComparisonBarChart is a real table; PillarWheel lists its pillars.
- **axe (53 Data display stories, Light/LTR + Dark/RTL):** only token contrast — StatCard info (Mustafa #3), MaturityStateCard label (F68), PillarWheelPoint values (F115), muted columns (F126). No Arabic text below 14px.
- **Reviewer:** first run stopped by the Figma call limit (View seat); finished 13 Dec through the cx-team connector (Full seat, Plan A Agency), read-only. All 11 sets walked. New F124–F128; F71, F72, F79, F82, F118, F119 extended.
- **RTL mirroring in Figma (measured):** StatusBar starts on the right (PASS) · ComparisonBarRow columns reversed and bars grow from the right (PASS) · ComparisonBarChart ticks 0 on the right (PASS) · PillarWheel pillars counter-clockwise from −112.5° (the mirror of −67.5°), labels on the outer side (PASS; sides compensate for F123) · ChartCard header mirrored (PASS) but its chart is the LTR BarChart (F128). Code matches the PASS cases and draws the chart in the page direction.
- **Arabic we wrote (flag for the content owner):** chart names, table headers, BarChart / RadarChart category names where Figma has none, ComparisonBarChart headers and rows, PieChart and StatusBar samples.

### Batch 10a notes (13 Dec)
- **Figma compared:** bindings of every set; screenshots of StatCard, MaturityStateCard, HeatmapCell and PillarWheelPoint next to Storybook (LTR + RTL).
- **axe:** fixed MaturityStateCard steps (no name). Remaining are token contrast: StatCard info (Mustafa #3), PillarWheelPoint values (F115), MaturityStateCard label (F68). No Arabic text below 14px.
- **Reviewer (Figma side):** new F115–F123; F68, F71, F72, F79, F82, F95 extended. Code changes from it: Latin numbers keep Poppins in RTL (StatCard, StatusLegendItem, RadarLabel); ScoreCard level codes stay "L 4".
- **Arabic we wrote (flag for the content owner):** StatCard trend labels, HeatmapCell names, RatingDisplay "من", MaturityStateCard target sample.
- **Arabic we wrote in Figma (13 Dec, Batch 3 stop 1; flag for the content owner):** PageHeader `type=detail` RTL meta "العملية: ‏employeeOnboarding، المنصة الأساسية، ‏employee-onboarding" (F108).

## Step 09 · Patterns (13 Dec)
59 sets, 394 variants on the "— Patterns —" pages outside Data display. Snapshot: `docs/figma/pattern-sets.txt`. Code: `sandbox/src/patterns/`, Storybook "Patterns/…", sandbox page `#patterns`. How they fit together: `docs/patterns.md`. Decisions (13 Dec): D1 A (ModalForm / ChangeElementDialog as configs), D2 A (own folder), D3 A (AlertItem built, AlertList question stays open), D4 A (reviewer and skill on the cx-team connector only). AppShell moved into P1.

| # | Set | Page | Node | Variants | Batch | Status | Notes |
|---|---|---|---|---|---|---|---|
| 1 | AppShell | AppShell | 370:253 | 2 | P1 | committed | Built: skip link first, Sidebar + TopBar + `main#main` (only main scrolls). Checked in Storybook LTR. |
| 2 | SplitLayout | SplitLayout | 449:1153 | 6 | P1 | committed | Built: 12-column grid spans 4/8, 6/6, 7/5. Stacking below desktop left to product code (media queries need raw widths). |
| 3 | AuthHero | AuthLayout | 719:19 | 4 | P1 | committed | Built: brand / secondary; decorative glow and grid lines as no-token raw values (handoff: decorative). |
| 4 | AuthLayout | AuthLayout | 719:52 | 2 | P1 | committed | Built: logo, form in `<main>`, hero on the end. |
| 5 | Panel | Panel | 367:20 | 4 | P1 | committed | Built: `<section>` named by its `<h2>`; compact / comfortable; number Badge. |
| 6 | DetailItem | DetailSection | 876:52 | 22 | P1 | committed | Built: dt / dd directly in a div (valid `<dl>` child; axe fix: was nested one level too deep); inline divider as a border. Score Latin. |
| 7 | DetailSection | DetailSection | 877:466 | 6 | P1 | committed | Built: Panel comfortable + `<dl>` grid 1 / 2 / 3. |
| 8 | FeedbackNote | FeedbackNote | 1158:35 | 2 | P1 | committed | Built: an article; title h3, response h4. |
| 9 | TipCard | TipCard | 1265:418 | 2 | P1 | committed | Built: `role="note"`. |
| 10 | ListCard | ListCard | 1386:1102 | 16 | P1 | committed | Built: h3 + ul of BulletItems; 4 tones × card / tinted. |
| 11 | KpiCard | KpiCard | 1623:52136 | 4 | P1 | committed | Built: the header is a disclosure button (aria-expanded / aria-controls). |
| 12 | QuestionItem | GroupedList | 978:123 | 2 | P2 | committed | Built: li; number Latin; action names include it. |
| 13 | GroupedListGroup | GroupedList | 943:41 | 4 | P2 | committed | Built: header is a disclosure button inside an h3; items ul. |
| 14 | GroupedList | GroupedList | 978:267 | 2 | P2 | committed | Built: ul of groups, divider as a border. |
| 15 | FilterBar | FilterBar | 369:44 | 4 | P2 | committed | Built: role="search"; inline (no labels, aria-label) and labelled (filter card, labels above, reset). |
| 16 | DataPanel | DataPanel | 399:2764 | 4 | P2 | committed | Built: Panel compact + FilterBar + bordered table + Pagination; empty = EmptyState; result count aria-live. |
| 17 | CardGrid | CardGrid | 399:2027 | 4 | P2 | committed | Built: ul grid 3 / 2; RTL starts on the right. |
| 18 | LevelItem | ScalePreview | 528:38 | 10 | P2 | committed | Built: li, dot chart.level.N. |
| 19 | LibraryCard | LibraryCard | 818:6363 | 8 | P2 | committed | Built: 4 kinds as Card compositions; action colours as Figma (fixed: swapped). |
| 20 | SummaryPanel | SummaryPanel | 1690:243 | 6 | P2 | committed | Built: a section; value display.md Latin; visual is the passed SegmentedProgress / StatusBar / ProgressBar. |
| 21 | StatRow | StatRow | 398:2002 | 8 | P2 | committed | Built: ul on the 12-column grid (5-up repeat(5)). |
| 22 | ResultSummary | ResultSummary | 641:45 | 2 | P3 | committed |  |
| 23 | StrategySummary | StrategySummary | 1353:128 | 2 | P3 | committed |  |
| 24 | VisionRoof | VisionRoof | 1739:1973 | 2 | P3 | committed |  |
| 25 | GoalCell | StrategyHouse | 1741:7 | 2 | P3 | committed |  |
| 26 | GoalColumn | StrategyHouse | 1741:32 | 2 | P3 | committed |  |
| 27 | LevelLabel | StrategyHouse | 1741:46 | 2 | P3 | committed |  |
| 28 | StrategyHouse | StrategyHouse | 1756:703 | 2 | P3 | committed |  |
| 29 | RoadmapGroup | RoadmapChart | 1354:7 | 2 | P3 | committed |  |
| 30 | RoadmapChart | RoadmapChart | 1354:328 | 4 | P3 | committed |  |
| 31 | ProgressTreeItem | ProgressTree | 1355:209 | 10 | P3 | committed |  |
| 32 | TimelineItem | ActivityFeed | 1356:29 | 2 | P4 | committed |  |
| 33 | DayGroup | ActivityFeed | 1356:52 | 2 | P4 | committed |  |
| 34 | AlertItem | AlertList | 1441:1903 | 6 | P4 | committed |  |
| 35 | AIInsightsPanel | AIInsightsPanel | 1443:35 | 4 | P4 | committed |  |
| 36 | CoverageGrid | CoverageGrid | 1512:421 | 2 | P4 | committed |  |
| 37 | AnalysisDetail | AnalysisDetail | 1513:383 | 4 | P4 | committed |  |
| 38 | AnalysisCard | AnalysisCard | 1514:489 | 2 | P4 | committed |  |
| 39 | EditionTimelineEntry | EditionTimeline | 1516:135 | 4 | P4 | committed |  |
| 40 | EditionTimeline | EditionTimeline | 1516:390 | 2 | P4 | committed |  |
| 41 | FilterGroup | FilterPanel | 1520:23 | 2 | P4 | committed |  |
| 42 | FilterPanel | FilterPanel | 1520:678 | 4 | P4 | committed |  |
| 43 | GanttRow | GanttChart | 1691:786 | 40 | P5 | committed |  |
| 44 | LaneHeader | GanttChart | 1754:595 | 2 | P5 | committed |  |
| 45 | GanttChart | GanttChart | 1517:237 | 4 | P5 | committed |  |
| 46 | StructureTree | StructureTree | 469:337 | 4 | P5 | committed |  |
| 47 | QuestionFields | QuestionFields | 475:117 | 2 | P5 | committed |  |
| 48 | NodeEditor | NodeEditor | 476:481 | 4 | P5 | committed |  |
| 49 | ScalePreview | ScalePreview | 528:83 | 4 | P5 | committed |  |
| 50 | LibraryItem | LibraryPicker | 580:282 | 16 | P5 | committed |  |
| 51 | LibraryPicker | LibraryPicker | 581:820 | 8 | P5 | committed |  |
| 52 | FormSection | FormPage | 638:253 | 4 | P6 | committed |  |
| 53 | FormPage | FormPage | 639:436 | 2 | P6 | committed |  |
| 54 | TableField | TableField | 888:44 | 4 | P6 | committed |  |
| 55 | ToggleSection | ToggleSection | 888:287 | 6 | P6 | committed |  |
| 56 | ValueEntryRow | ValueEntryRow | 1623:52028 | 4 | P6 | committed |  |
| 57 | Composer | Composer | 1623:52085 | 2 | P6 | committed |  |
| 58 | ModalForm | ModalForm | 523:2068 | 34 | P6 | committed |  |
| 59 | ChangeElementDialog | ChangeElementDialog | 1138:38968 | 68 | P6 | committed |  |

### Read-only forms and the date field button (13 Dec, branch fix/readonly-and-date-field)
- Published ChangeElementDialog: controls get `aria-readonly` (combobox, checkbox, radio group, switch), not `aria-disabled`; system-managed disabled fields become read-only too; no action buttons inside (Add, row actions, Choose date; chips and score tabs show as values) via `ReadOnlyContext`. Checked: 0 disabled / aria-disabled, every control `aria-readonly`, 0 buttons in all 6 published variants; Space / Arrow keys change nothing; fields stay focusable.
- TextInput: `trailingAction` renamed to Figma's `trailingIcon` names (`hasTrailingIcon` + `trailingIcon`, a button via `onTrailingIconClick` + `trailingIconLabel`). Figma has the icon swap only (default `icon/x`) → front-end meeting list. Calendar popover: not built (story note + meeting list).

### Copy check · ModalForm, ChangeElementDialog, FormPage vs the handoff (13 Dec, not changed)
Most labels match the handoff word for word. Differences, for Alaa to decide (wording not changed in code):
- `Reviewer’s request` (curly apostrophe) vs handoff §9 "Reviewer's request" (l.1669).
- Published banner: code title "Published in v2.1" + "Read-only. To change this element, add an edit to the package from Strategy Elements." (from Figma) vs handoff §9 "Published in v2.1 · Read-only" (l.1670).
- `Status (system-managed)` matches round 3 (l.1719); the older 29 Nov table says "Status · system-managed" (l.1667, outdated).
- Value form: the NOMA Select is named "Assessment"; handoff says "Source" (l.1659, l.1718: no visible label).
- Fixed score scale remove button: code "Remove {value}"; handoff "Remove value" (l.1015).
- "Create a Contact" vs the menu item "Create a contact" (l.949; the handoff gives no dialog title).
- Select Workshop: participants are text in the description ("Completed … · 12 Participants"); handoff shows a Badge "12 Participants" (l.1858, l.1905).
- RACI / Team Members add buttons "Add Department" / "Add Member" vs the pickers they open, "Add Departments" / "Pick Team Members" (l.2040–2041; near match only).
- Dialog titles: "Add · Goal strategy element" etc. — the handoff truncates after "·", so " strategy element" can't be confirmed.
- Missing vs handoff: `Measurement Frequency` column in goal / initiative / project KPI tables and `Target Year` in the enabler table (one KPI shape, §7 l.1187); Team Members has an extra `Department` column (handoff: Member · Role, l.1189); Aligned Goals in createStrategyConfigurationAligned is a one-line text, not the TableField Goal · Pillar · Mission (l.1909); pillar status shown in add mode only (29 Nov "always", round 3 unclear).
- **Decided 13 Dec:** keep "Remove {row}" labels (handoff a11y pattern) and the curly apostrophe in "Reviewer’s request" — both are **handoff corrections** (handoff says "Remove value", "Reviewer's request"); "Status (system-managed)" round 3 stands (closed); fixed in code: "Create a contact", one KPI shape, Aligned Goals table, pillar status always, participants Badge (Figma fixes F157–F161).
- **Checked in the Strategy reference (13 Dec, Edit Startegy page, section 5653:42015):** titles "Add · Goal strategy element", "Revise & respond · Goal", "Published details · Goal" match code; "Add Department" and "Add Member" match; Team Members columns Member · Role · Department match code (the handoff's "Member · Role" was incomplete — a handoff correction). Value is Modal md (handoff §9; code fixed). Not settled → `open-questions.md`, Alaa: banner, value select name, KPI columns, separators, project KPI title, published read-only.
- **Follow-up 13 Dec:** banner "Published in v2.1 · Read-only" only (F162); value Select label "Source" (F163); project KPI title with "· post status updates per KPI" (F164); separators keep our rule (closed); KPI shape stays (Data Source → Alaa); published fields read-only, not disabled; handoff corrections in `docs/handoff-corrections.md`; the date field is a TextInput pattern ("dd / mm / yyyy", end "Choose date" button), its error text is open question #27.

### P6 notes (13 Dec)
- **ModalForm and ChangeElementDialog** (D1 A): one shell each, every Figma variant driven by a config file (`ModalForm.config.tsx`: 17 forms; `ChangeElementDialog.config.tsx`: 8 elements × modes × forms = 34). Copy word for word in English; Arabic our own for most (Figma's RTL text sits in slots), for the content owner.
- **Figma review** (reviewer agent): T1–T3, C2, C4, rule 6 pass; every combination has an LTR and an RTL variant. New F149–F154, F156; open for Alaa F148 (date inputs), F155 (section numbers); F26, F41, F68, F72, F78, F79, F82, F129, F137, F138 extended.
- **Fixed while checking:** TextInput drew an empty add-on box when it had no icon or text (component fix); list items placed outside lists (LevelItem, ActivityItem, StepItem); the read-only published dialog is one focusable group, so it can be scrolled by keyboard; Arabic names beside EntityTags (tag keeps the Latin code).
- **axe** (16 stories × 2): no Arabic below 14px in the pattern code; left F41, F68, the selected ChoiceCard tile label (Mustafa) and matrix-only landmarks. **Keyboard:** ModalForm and ChangeElementDialog — focus to the first field, Esc closes, focus returns to the trigger (LTR and RTL); ToggleSection switch named by its title, controls its content, Space turns it on.

### P5 notes (13 Dec)
- **Figma review** (reviewer agent): T1–T3, C2, C4, rule 6 pass; GanttChart RTL mirrors in both layouts. New F143–F147; F9, F41, F64, F68, F71, F72, F78, F79, F82, F119, F129, F137, F138 extended. Known: F24 (`chart/band`), F27 (`chart/level/N`), F21 (`content=[filled,empty]`).
- **GanttChart:** geometry from data (positions are fractions of the track, RTL through inset-inline); editions layout as a figure with a data table, the "Open Q1–Q3" buttons stay outside it; roadmap rows are GanttRows in a list. Late planned-end labels sit before their line, as in Figma.
- **Fixed while checking:** GanttRow toggle name now its visible title (axe label-in-name); LibraryItem selected = checked only (no extra border); LRM around "70%" in Arabic.
- **axe** (18 stories × 2): no Arabic text below 14px; left F41, F68, `text.subtle` 4.3:1 (Mustafa #2) and matrix-only landmarks. **Keyboard:** StructureTree in RTL — one tab stop, ↑ ↓ Home End, ← opens / → closes, Enter selects; GanttRow toggles.

### P4 notes (13 Dec)
- **Figma review** (reviewer agent, cx-team connector): no raw values except EditionTimeline's 3px ring (F136); all instances local, RTL variants use `dir=rtl` instances. RTL variants are complete: their text sits in slots and nested instances. New F136, F137, F139–F142; F41, F64, F72, F78, F79, F80, F82, F119, F129 extended.
- **Code changes from the review:** TimelineItem time Arabic-Indic in RTL (times of day added to the digits rule 13 Dec, F139); PeriodChip count pill uses `text.onPrimary` (F141).
- **axe** (22 stories, Light + LTR and Dark + RTL): no Arabic text below 14px; left are F41 (link colour), F80 (`text.disabled` facts) and matrix-only duplicate landmarks.
- **Keyboard:** FilterPanel search → Hide filters (aria-expanded, groups hidden, label switches) → segmented controls (one tab stop, Left arrow = next in RTL, selection follows); EditionTimelineEntry Collapse / Expand.
- Fixed while checking: the visually hidden text showed on pages that did not load `VisuallyHidden.css` (also DataPanel, P2).

### P3 notes (13 Dec)
- **Figma review** (reviewer agent, now on the cx-team connector): T1–T3, C2, C4, rule 6 pass. New F133–F135, F138; F71, F72, F78, F79, F82, F98, F119, F120, F129 extended.
- **Dark bug fixed in code:** `text.inverse` on `bg.brand` is 1.46:1 in Dark (StrategySummary, VisionRoof, RoadmapGroup, and AuthHero from P1); code uses `text.onPrimary` (F133).
- **RoadmapChart:** bars come from start / end / progress (Figma's quarter scale is broken, F134); the quarter sample uses Figma's labels (years 2026–2031, test data).
- **axe:** after the fix, only F68 (ProgressTreeItem initiative meta) and matrix-only duplicate landmarks. **Keyboard:** ProgressTreeItem goal and initiative rows open with Enter / Space (RTL), aria-expanded follows.

### Screen check · Assessment History (13 Dec)
ListTemplate `case=history` (Figma 760:3 LTR, 771:4611 RTL) built only from our parts in `sandbox/src/screens/AssessmentHistory.tsx`: AppShell (Sidebar insights, History selected; TopBar) → PageHeader → StatRow 4 → FilterBar labelled (filter card: Search, Date Range, Sort By, Status, reset) → DataPanel (captioned table: name, status Badge, score "out of 5.0", start / end twoLine, completion ProgressBar, row actions) → Pagination. Open it at `http://localhost:5173/#screen-history` (`?dir=rtl&theme=dark`) or Storybook "Screens".
- **Compared with Figma (LTR + RTL):** same blocks, order, copy (Figma's words, incl. the lowercase stat labels and "مجموعة تركيز تجربة العملاء"), mirrored in RTL (sidebar right, progress fills from the right), dates Arabic-Indic, scores and percentages Latin. Differences: counts and page numbers Arabic-Indic in code, Latin in the Figma RTL template (F131).
- **axe:** Light + LTR and Dark + RTL clean (whole page). No Arabic text below 14px.
- **Keyboard pass (real keys):** skip link is first and visible on focus, Enter moves focus to `main` · landmarks: navigation (Sidebar), banner (TopBar), main, search (filter card), the history section, Pagination nav; one h1 · table: caption, 7 column headers, progress bars named per row · row menu: Enter opens an action menu (plain menuitems) with focus on View, ↓ / End move and wrap, Esc closes and focus returns to the row button; Delete opens the ConfirmDialog with focus on Cancel, Esc returns focus to the row button · Pagination: disabled Previous skipped, Enter on page 2 makes it current and keeps focus · search: typing filters the rows and announces "2 assessments".
- **Code changes it needed:** Menu `selection="none"` (code only) for action menus — row menus and Breadcrumb levels were radio items before; StatCard `iconTone` (override on the exposed FeaturedIcon); SidebarSample can mark the selected item.
- **Note:** in the sandbox the skip link changes the hash to `#main`, so a reload leaves the screen route; product routing doesn't have this.

### P2 notes (13 Dec)
- **Figma review** (by me, cx-team connector): no raw values, no primitives, all local; LTR + RTL; Changelog entries for all. New F129 (SummaryPanel docs without a Code line), F130 (QuestionItem number 2.95:1); F72, F79, F82, F119 extended.
- **axe:** only F130 and matrix-only duplicate landmarks.

### P1 notes (13 Dec)
- **Figma review:** run by me through the cx-team connector (the reviewer agent can't see that connector until a new session loads its new tool list). No raw values, no primitives, all instances local. Rule 5: every set has LTR + RTL, a docs container with a "Code:" line (the front-end handoff) and a Changelog entry; AuthHero and DetailItem share their page's docs container (F79). F72, F78, F79, F82, F119 extended.
- **axe:** fixed DetailItem's `dl` structure. Left: token contrast (F41, F68 extended); duplicate landmarks only on matrix stories.

## Icons (lucide-react 1.90.0)
1,666 Figma `icon/*` names compared with lucide-react 1.90.0 (2,505 icons, 12 Dec): **1,648 match exactly** (the kebab name is the same); 18 don't:
- **Brand logos, not in lucide-react 1.x (16):** chromium, codepen, codesandbox, dribbble, facebook, figma, framer, github, gitlab, instagram, linkedin, slack, trello, twitch, twitter, youtube.
- **No lucide equivalent (2):** `pocket` (closest: `pocket-knife`, a different icon), `rail-symbol` (closest: `train-track`).
Not yet checked: whether any of the 18 is the default icon of a component set. Each batch checks its sets' icons (skill step 2); a set that uses one gets a note in its row.

| Figma icon | lucide-react 1.90.0 | Note |
|---|---|---|
| chromium | — | brand logo, removed from lucide 1.x |
| codepen | — | brand logo |
| codesandbox | — | brand logo |
| dribbble | — | brand logo |
| facebook | — | brand logo |
| figma | — | brand logo |
| framer | — | brand logo |
| github | — | brand logo |
| gitlab | — | brand logo |
| instagram | — | brand logo |
| linkedin | — | brand logo |
| slack | — | brand logo |
| trello | — | brand logo |
| twitch | — | brand logo |
| twitter | — | brand logo |
| youtube | — | brand logo |
| pocket | — | no equivalent (`pocket-knife` is a different icon) |
| rail-symbol | — | no equivalent (closest `train-track`) |

## Setup (12 Dec)
- Storybook 11.0.5 (`npm run storybook`, port 6006) with `@storybook/addon-a11y` 11.0.5 and `storybook-addon-pseudo-states` 11.0.5 (the release for Storybook 11). Toolbar: Theme (Light/Dark → `data-theme`) and Direction (LTR/RTL → `dir`). CSF 4 (`definePreview`, `preview.meta`, `meta.story`). No sample stories; one setup story (`Setup/Toolbar check`) to delete after batch 1.
- TypeScript: `tsc` is TypeScript 7.0.2 (`@typescript/native`); the `typescript` package is 6.0.2 so Storybook can read prop types for Controls.
- `npm run build` = tokens + type check + `scripts/check-sandbox.mjs` (scans all of `sandbox/src`, components included) + `vite build`. Proved with a red test file: 4 raw values → exit code 1; file removed → passes.
- Sandbox Components page: `#components`, groups and sets read from `docs/figma/component-sets.txt`; a set shows once it is in `sandbox/src/components/catalog.tsx`.

## Sets
| # | Set | Page | Node | Variants | Depends on | Depth | Batch | Status | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Button | Button | 51:980 | 390 | — | 0 | 1 | committed | Built + Figma compared (12 Dec): 13 variants × 5 states, 3 sizes, colours/heights/padding match the bindings. isLoading kept as built (decided 12 Dec). a11y outline label text.link 4.32:1 on bg.page and ~3.7:1 on hover bg.selected (F41, F29, Mustafa); secondary icon bound to text token (F30). Focus fill bg.surface on outline/ghost/link as Figma. Audit: F28, F29, F30 |
| 2 | IconButton | Button | 51:1581 | 135 | — | 0 | 1 | committed | Built + Figma compared: same colours as Button except secondary icon icon.link and errorSubtle = bg.errorSubtle + icon.error (as Figma). Not in Figma: isLoading (handoff). 1 icon |
| 3 | ButtonGroupItem | ButtonGroup | 103:291 | 72 | — | 0 | 1 | committed | Built + Figma compared: position from :first-child/:last-child, selected from ButtonGroup context (batch 5). Figma items are a fixed 80 wide, code hugs the label (decide in batch 5); padding ignores the 1px border (±1px). 1 icon |
| 4 | Link | Link | 69:28 | 12 | — | 0 | 1 | committed | Built + Figma compared. Hover underline kept (handoff §5; Figma fix F39). a11y default link text.link 4.32:1 on bg.page (F41, Mustafa). Not in Figma: external (handoff). Audit: F11. 2 icons |
| 5 | TextInput | TextInput | 71:1644 | 108 | — (Flag@Iconography) | 0 | 1 | committed | Built + Figma compared: heights 32/36/40, add-on 32 + 1px border, text 16 after the add-on, 8/8 for iconInside — match. type=phone: flag placeholder (decided 12 Dec). labelMeta = font.label.lg text.secondary (read from StrategyAnalysis editAnalysis 12 Dec, code fixed); HTML input type vs Figma `type` name (Ahmed and Hani). 3 icons |
| 6 | Textarea | TextInput | 207:585 | 10 | — | 0 | 1 | committed | Built + Figma compared: min height 80, label gap 8 — match. Native vertical resize handle (handoff). Open: counter shows 'n/max' only; localised counter text not in Figma |
| 7 | NumberInput | TextInput | 247:1070 | 24 | — | 0 | 1 | committed | Built + Figma compared: container, steppers and states match. Western digits in RTL (handoff §7/§8; Figma fix F40). − / + aria-labels "تقليل" / "زيادة" in RTL (our translation, flag for the content owner). Steppers out of the tab order (spinbutton keys). Audit: F9. 2 icons |
| 8 | Checkbox | Controls | 66:107 | 24 | — | 0 | 1 | committed | Built + Figma compared: all checked × state match, LTR and RTL. 2 icons |
| 9 | Radio | Controls | 66:164 | 16 | — | 0 | 1 | committed | Built + Figma compared: all checked × state match, LTR and RTL. |
| 10 | Toggle | Controls | 66:229 | 16 | — | 0 | 1 | committed | Built + Figma compared: knob on the end when on, left in RTL — matches Figma RTL. |
| 11 | RatingOption | Controls | 735:408 | 8 | — | 0 | 2 | committed | Built + Figma compared: matches (tile hidden on bg.page by default, as Figma). `selected` comes from RatingScale's context (batch 5); role radio. Tile 48 no token. |
| 12 | ColorSwatch | Controls | 790:565 | 20 | — | 0 | 2 | committed | Built + Figma compared: matches. Fill `chart.level.N`; `<button>` with "{label}: Level N". Square 40 no token. |
| 13 | FileUpload | File upload | 154:41 | 6 | — | 0 | 2 | committed | Built + Figma compared: matches; preview copy word for word from Figma. Real file input over the zone (labelled by the title, described by the hint); focus ring added (Figma has no focus variant: F66). Dash stays CSS `dashed` (Figma 6/4; note for front-end). 1 icon |
| 14 | Badge | Badge | 58:260 | 52 | — | 0 | 2 | committed | Built + Figma compared: matches. `selectable` is a `<button>` with `aria-pressed`. Selected shows the `check` icon (handoff §7; Figma fix F67). 2 icons |
| 15 | Tag | Badge | 237:272 | 8 | — | 0 | 2 | committed | Built + Figma compared: matches. Remove button "Remove {label}" / "إزالة {label}" (our translation). Remove 16 no token. Audit: F32 1 icon |
| 16 | EntityTag | Badge | 941:792 | 32 | — | 0 | 2 | committed | Built + Figma compared: matches (code after the letter, mirrored in RTL; codes stay Latin). `role=img`, name "{type} {code}"; Arabic type names our translation. Letter boxes 16/32 no token. Audit: F21, F25 |
| 17 | AvatarStatus | Avatar | 63:38 | 2 | — | 0 | 2 | committed | Built + Figma compared: matches. Size `avatar.statusSize.sm` alone; Avatar (batch 5) sets the rest. "Online"/"Offline" (Arabic ours). |
| 18 | Divider | Divider | 69:32 | 2 | — | 0 | 2 | committed | Built + Figma compared: matches. `<hr>` / `role=separator`. Audit: F9 |
| 19 | ProgressBar | Progress | 135:333 | 208 | — | 0 | 2 | committed | Built + Figma compared: matches; fills from the start (right in RTL). Value Latin digits, our rule (Figma RTL shows ٥٠٪: F61). Audit: F10 |
| 20 | SegmentedProgress | Progress | 135:679 | 46 | — | 0 | 2 | committed | Built + Figma compared: matches the bindings. Figma's own render of `count=5` shows black segments (F52). Title "Progress:" / "التقدم:" fixed copy (matches Figma). count=5 height 6 no token. Audit: F10 |
| 21 | CircularProgress | Progress | 135:917 | 60 | — | 0 | 3 | committed | Built + Figma compared: matches. SVG ring from 12 o'clock, clockwise; thickness from Figma's arc (geometry in the SVG). `label` prop from handoff §5. Audit: F10 |
| 22 | BulletItem | Result parts | 650:19 | 20 | — | 0 | 3 | committed | Built + Figma compared: matches. An `<li>`; dot 6 no token. |
| 23 | CardText | Card | 193:467 | 4 | — | 0 | 3 | committed | Built + Figma compared: matches. Subtitle `cardText.subtitle` 4.12:1 on `bg.page` (axe, Light). Audit: F25 |
| 24 | CardMetaItem | Card | 193:476 | 12 | — | 0 | 3 | committed | Built + Figma compared: matches. Icon 18 no token. 1 icon |
| 25 | CardDivider | Card | 193:561 | 2 | — | 0 | 3 | committed | Built + Figma compared: matches. `<hr>`, CSS `dashed` (Figma 4/4). Figma frame is 2 high with a 1px top line; code draws the 1px line only. |
| 26 | TreeNodeIcon | Tree | 472:243 | 4 | — | 0 | 3 | committed | Built + Figma compared: matches; decorative. Icon 16 no token. Audit: F21, F25 4 icons |
| 27 | FactCard | Activity & RACI | 251:83 | 6 | — | 0 | 3 | committed | Built + Figma compared: matches (neutral border adds to the box, as Figma). |
| 28 | RaciCell | Activity & RACI | 251:108 | 3 | — | 0 | 3 | committed | Built + Figma compared: matches. Visually hidden "Allowed" / "Not allowed" (Arabic ours). 48 × 24 and icon 16 no token. 2 icons |
| 29 | ChangeLine | Activity & RACI | 1622:724 | 4 | — | 0 | 3 | committed | Built + Figma compared: matches (arrow → / ← by direction, aria-hidden; hidden "changed from … to", Arabic ours). Audit: F12 |
| 30 | PeriodChip | Analysis parts | 1507:75 | 12 | — | 0 | 3 | committed | Built + Figma compared: matches. Width 96, dot 8, count inset 3 no token. `outside` text 2:1 (axe). Draft dot "Draft" / "مسودة" (ours). Audit: F21 |
| 31 | StatusTrendDot | Analysis parts | 1507:83 | 7 | — | 0 | 4 | committed | Built + Figma compared: matches; decorative. Dot 8 no token. |
| 32 | MatrixCell | Analysis parts | 1507:203 | 38 | — | 0 | 4 | committed | Built + Figma compared: matches. `faded` 50% opacity is 1.99:1 (axe, Light). Width 160 no token. |
| 33 | Toast | Alert | 1502:776 | 6 | — | 0 | 4 | committed | Built + Figma compared: matches the bindings. `elevation/3` as a no-token shadow; icons 20 and max width 480 no token. Region (placement, auto-dismiss) is product code. Needs Mustafa's OK (B #11). 3 icons |
| 34 | CountBadge | Top bar | 213:7 | 2 | — | 0 | 4 | committed | Built + Figma compared: matches (code hugs; Figma width fixed 16: F83). "9+" above 9, nothing at 0 (handoff). Ring 1.5 and sizes no token. Audit: C1-4 (1.5px ring, known) |
| 35 | NotificationItem | Top bar | 219:375 | 20 | — | 0 | 4 | committed | Built + Figma compared: matches. Link `<li>`, `<time dateTime>`, hidden "Unread". Inset focus ring (Figma has none; the panel scrolls). Audit: F13 1 icon |
| 36 | BreadcrumbItem | Breadcrumb | 98:91 | 10 | — | 0 | 4 | committed | Built + Figma compared: matches; hover underline from the handoff (Figma has none: F81). Ellipsis is a `<button>` "More levels" (Arabic ours). |
| 37 | Tab | Tabs | 94:94 | 12 | — | 0 | 4 | committed | Built + Figma compared: matches. `role=tab`, selected from Tabs context. Arabic count pill 14/20 (grows to 20). Underline selected `text.link` 4.32:1 (F41). 1 icon |
| 38 | PaginationItem | Pagination | 147:63 | 30 | — | 0 | 4 | committed | Built + Figma compared: matches; position from `:first-child` / `:last-child`, `radius.md` (handoff says sm; Figma wins). |
| 39 | StepItem | Stepper | 152:31 | 12 | — | 0 | 4 | committed | Built + Figma compared: matches. `aria-current=step`; hidden "(completed)" (Arabic ours). Description Arabic 14/20. 1 icon |
| 40 | TooltipListItem | Tooltip | 1686:1327 | 12 | — | 0 | 4 | committed | Built + Figma compared: matches. Dot 6 no token. |
| 41 | ButtonGroup | ButtonGroup | 103:324 | 2 | ButtonGroupItem | 1 | 5 | committed | Built + Figma compared: single choice = radiogroup with arrow keys (reversed in RTL), roving tabindex added to ButtonGroupItem. Items hug the label (handoff: Button padding; decided 12 Dec from the handoff); Figma items are fixed 80 with radius/xs corners (F88). |
| 42 | Select | Select | 88:364 | 60 | Badge | 1 | 5 | committed | Built + Figma compared: field matches TextInput; focus = open. Listbox of MenuItem sm with ↑ ↓ Enter Esc; multi shows first value as a chip + "+n". Full Menu (search, actions) comes in batch 8. 2 icons |
| 43 | MenuItem | Select | 89:322 | 76 | Badge, Checkbox | 1 | 5 | committed | Built + Figma compared: matches (error hover bg.errorSubtle, fixed during the check). `role` from the parent; disabled = aria-disabled with an enabled help button. Arabic sm 14/20. Audit: F2, F8, F14 3 icons |
| 44 | ChoiceCard | Controls | 233:323 | 50 | Radio, Badge, Checkbox | 1 | 5 | committed | Built + Figma compared: matches except the tile, which Figma collapses to 54 wide (F90); code sizes the tile to its content. Tile selected label 3.32:1 (axe). 1 icon |
| 45 | RatingScale | Controls | 735:459 | 2 | RatingOption | 1 | 5 | committed | Built + Figma compared: matches. Radiogroup with arrow keys (reversed in RTL), summary aria-live. |
| 46 | FileItem | File upload | 154:98 | 6 | ProgressBar | 1 | 5 | committed | Built + Figma compared: matches. `status` as the handoff (Figma `state`, F89); action button named "Remove file: name" etc. (Arabic ours). 5 icons |
| 47 | TagInput | Badge | 237:363 | 2 | TextInput, Button, Tag | 1 | 5 | committed | Built + Figma compared: matches (TextInput + Button secondary + Tags). Enter adds. Audit: F1, F33, F34 |
| 48 | Avatar | Avatar | 63:543 | 108 | AvatarStatus | 1 | 5 | committed | Built + Figma compared: matches all 54. Status in the accessible name (role=img). Arabic initials 14/20 for 3xs–sm. 1 icon |
| 49 | ProgressSummary | Progress | 244:193 | 4 | ProgressBar, Link | 1 | 5 | committed | Built + Figma compared: matches. `elevation/card` as a no-token shadow. "Progress:" Arabic ours. Audit: F8 |
| 50 | BreakdownItem | Result parts | 650:54 | 2 | Badge, ProgressBar | 1 | 5 | committed | Built + Figma compared: matches. Arabic subtitle sample uses "٤٤ سؤالاً" (counts Arabic-Indic; Figma "44": F91). |
| 51 | Disclosure | Result parts | 652:38 | 12 | Badge, Button | 1 | 6 | committed | Built + Figma compared: matches (section chevron at the start, mirrored in RTL). Header is a button with aria-expanded; the section action sits outside it. 4 icons |
| 52 | GapCard | Result parts | 652:209 | 6 | Badge, BulletItem | 1 | 6 | committed | Built + Figma compared: matches. `GapCardSection` helper for the section boxes; compact overline letter spacing 0.6 no token. |
| 53 | RecommendationCard | Result parts | 652:282 | 2 | Badge, BulletItem | 1 | 6 | committed | Built + Figma compared: matches. |
| 54 | TableHeaderCell | Table | 170:247 | 20 | Checkbox | 1 | 6 | committed | Built + Figma compared: matches. `<th scope=col>` with `aria-sort`; sortable label is a button; checkbox "Select all" (Arabic ours). 3 icons |
| 55 | CardHeader | Card | 193:458 | 8 | IconButton, Badge | 1 | 6 | committed | Built + Figma compared: matches. A `<div>` (axe: `<header>` became a banner landmark). Menu IconButton "More actions" (Arabic ours). |
| 56 | CardMeta | Card | 193:541 | 4 | CardMetaItem | 1 | 6 | committed | Built + Figma compared: matches; any number of CardMetaItems. |
| 57 | CardProgress | Card | 193:558 | 2 | ProgressBar | 1 | 6 | committed | Built + Figma compared: matches; bar gets `aria-valuetext` from the value text. |
| 58 | CardActions | Card | 193:630 | 4 | Button | 1 | 6 | committed | Built + Figma compared: matches; one / two from the number of children. |
| 59 | SettingsLinkCard | Card | 714:2471 | 2 | Button | 1 | 6 | committed | Built + Figma compared: matches; `hasAction=false` makes the card one link (handoff). Icon 32 no token. 1 icon |
| 60 | SortableItem | Sortable list | 235:228 | 22 | Badge, IconButton, TreeNodeIcon | 1 | 6 | committed | Built + Figma compared: matches all 11. Handle is a button "Reorder …"; edit / delete IconButtons (Arabic ours). Nav selected bar 3px (F5, no token), `elevation/2` no token. 1 icon |
| 61 | TreeItem | Tree | 466:771 | 128 | TreeNodeIcon, Badge | 1 | 7 | committed | Built + Figma compared: matches (outline / builder, 4 levels, chevron mirrored in RTL). `role=treeitem` with aria-level / -expanded / -selected; the tree (StructureTree pattern) owns the keys. Audit: F21, F25 5 icons |
| 62 | ActivityItem | Activity & RACI | 251:33 | 6 | Badge, ChangeLine | 1 | 7 | committed | Built + Figma compared: matches. An `<li>`, meta in `<time>` when dated; changes slot = ChangeLines. |
| 63 | MetricCard | Activity & RACI | 251:74 | 20 | ProgressBar | 1 | 7 | committed | Built + Figma compared: matches all 10. `elevation/card` no token. Tinted label 4.23:1 / 3.75:1 (axe). 1 icon |
| 64 | BarListItem | Activity & RACI | 251:100 | 16 | ProgressBar, Badge | 1 | 7 | committed | Built + Figma compared: matches. Plan marker from `plan` % (3 wide, no token). Audit: F6 |
| 65 | RaciRow | Activity & RACI | 251:169 | 6 | RaciCell | 1 | 7 | committed | Built + Figma compared: matches. A `<tr>`: header letters in `<abbr>` (Arabic titles ours), RaciCells, note across 4 cells. |
| 66 | StatusTrend | Analysis parts | 1507:94 | 2 | StatusTrendDot | 1 | 7 | committed | Built + Figma compared: matches. `role=img` with a text label; dots decorative. |
| 67 | AnalysisListItem | Analysis parts | 1507:447 | 8 | Badge, CardMetaItem | 1 | 7 | committed | Built + Figma compared: matches. Code Latin (`dir=ltr`); closing bar 3px (no token). Audit: F5, F15 |
| 68 | Alert | Alert | 150:120 | 8 | Button | 1 | 7 | committed | Built + Figma compared: matches; action variant per tone as Figma; role status / alert. "إغلاق" ours. 5 icons |
| 69 | EmptyState | Empty state | 156:792 | 4 | Button (FeaturedIcon@Data display) | 1 | 7 | committed | Built + Figma compared: matches; uses the FeaturedIcon helper (brand). Bordered dash stays CSS `dashed`. Audit: F20 |
| 70 | SidebarItem | Sidebar | 107:948 | 24 | Badge | 1 | 7 | committed | Built + Figma compared: matches all 12 (LTR + RTL). A link with aria-current; collapsed keeps the label as aria-label. 2 icons |
| 71 | FormFooter | Page header & footer | 239:122 | 4 | Badge, Button | 1 | 8 | committed | Built + Figma compared: matches; three exposed Buttons lg, message / meta, bar sticky. |
| 72 | Breadcrumb | Breadcrumb | 98:110 | 2 | BreadcrumbItem | 1 | 8 | committed | Built + Figma compared: matches. `<nav><ol>`, "›" aria-hidden; more than 4 levels → "…" opens a Menu of the hidden levels. |
| 73 | Tabs | Tabs | 94:133 | 28 | Tab | 1 | 8 | committed | Built + Figma compared: matches. Keyboard tested LTR + RTL: roving tabindex, ← → reversed in RTL, Home / End, wraps. Audit: F10 |
| 74 | Pagination | Pagination | 147:94 | 2 | PaginationItem | 1 | 8 | committed | Built + Figma compared: matches. `<nav>`, aria-current page, Previous / Next disabled at the ends, 1 … p−1 p p+1 … last; Arabic-Indic page numbers in RTL (counts). |
| 75 | Stepper | Stepper | 152:68 | 10 | StepItem | 1 | 8 | committed | Built + Figma compared: matches (connectors 2px no token, mirrored in RTL). |
| 76 | Modal | Modal | 199:326 | 8 | EntityTag, Badge, IconButton, TextInput, Textarea, Button | 1 | 8 | committed | Built + Figma compared: matches. Keyboard tested LTR + RTL: focus to the first field, trapped, Esc / ✕ / backdrop close, focus back to the trigger (backdrop FAIL fixed). Widths no token. |
| 77 | ConfirmDialog | Modal | 199:433 | 8 | Button (FeaturedIcon@Data display) | 1 | 8 | committed | Built + Figma compared: matches. Keyboard tested: alertdialog, focus on Cancel (error / warning), trapped, Esc closes, backdrop doesn't (backdrop focus FAIL fixed). Uses FeaturedIcon. Audit: F8 |
| 78 | Drawer | Modal | 199:510 | 2 | IconButton, TextInput, Button | 1 | 8 | committed | Built + Figma compared: matches. Keyboard tested LTR + RTL: from the inline end (left in RTL), focus in / trapped / Esc / backdrop / back to the trigger. |
| 79 | Tooltip | Tooltip | 1091:37 | 8 | TooltipListItem | 1 | 8 | committed | Built + Figma compared: matches; placements mirror in RTL. Tested: hover opens at ~300 ms (hidden at 250, shown at 350), focus opens at once, Esc and leave close, aria-describedby. No flip yet (product code). Audit: F16, F17 |
| 80 | Menu | Select | 89:399 | 4 | TextInput, MenuItem, Button | 2 | 8 | committed | Built + Figma compared: matches. Keyboard tested LTR + RTL: focus to the selected item, ↑ ↓ wrap, Home / End, Enter chooses and returns focus, Esc closes, type-ahead. Audit: F2, F8, F14 |
| 81 | FormulaBuilder | Formula builder | 907:105 | 4 | Badge, Button, Alert | 2 | 9 | committed | Built + Figma compared: matches (edit box 2px border.focus, readOnly sunken). Expression is an LTR list; Backspace / Delete removes a focused token and focus moves to the previous one (tested). Validation in aria-live. Audit: F3 |
| 82 | TableCell | Table | 171:265 | 150 | Avatar, Badge, Link, IconButton, ProgressBar, Checkbox, Select, TextInput, EntityTag, Button, StatusTrend | 2 | 9 | committed | Built + Figma compared: all 19 types, 75 variants. A td; hover CSS, selected bg.selected. Scores Latin (Figma RTL "٣٫٨ / من ٥" — F95). Progress bars and selects named by `fieldLabel`. |
| 83 | Card | Card | 193:703 | 12 | CardHeader, CardText | 2 | 9 | committed | Built + Figma compared: matches. An article; hover / focus-within border.accent, selected bg.unread + border.info + aria-current. Audit: F20 |
| 84 | Sidebar | Sidebar | 108:214 | 12 | SidebarItem, Avatar (Logo@Logo, LogoMark@Logo) | 2 | 9 | committed | Built + Figma compared: 3 products × collapsed, LTR + RTL; Logo / LogoMark from the exported SVGs. Collapse button tested by keyboard (aria-expanded, label, focus kept). SidebarItem follows the Sidebar's collapsed state (context). |
| 85 | TopBar | Top bar | 213:67 | 2 | IconButton, CountBadge, Avatar | 2 | 9 | committed | Built + Figma compared: matches. A banner; bell / theme / language IconButtons named; CountBadge decorative (count in the bell's name). |
| 86 | NotificationPanel | Top bar | 220:357 | 4 | NotificationItem, EmptyState | 2 | 9 | committed | Built + Figma compared: matches (list and empty). Section named by its h2; Mark all as read is a button. Audit: F21 |
| 87 | PageHeader | Page header & footer | 239:55 | 4 | Badge, Select, ButtonGroupItem, Button, Breadcrumb, Link, Alert | 2 | 9 | committed | Built + Figma compared: default and detail, LTR + RTL. A div (TopBar is the banner); h1 title; view toggle a radiogroup; RTL back arrow mirrored. |
| 88 | ProjectPerformanceCard | Card | 1687:1271 | 6 | Card | 3 | 9 | committed | Built + Figma compared: matches; RTL achievement label is the handoff's "نسبة التحقيق" (Figma: "نسبة الإنجاز"). |

### Helpers outside the 88 (decided 12 Dec)
| # | Helper | From | Needed by | Before | Status | Notes |
|---|---|---|---|---|---|---|
| 0a | FeaturedIcon | Data display (142:85), set 142:104 | EmptyState, ConfirmDialog | batch 7 | built (12 Dec) | Built with the skill: 6 tones, all bound (`featuredIcon.size`, `featuredIcon.iconSize`, `bg.<tone>Subtle`, `icon.<tone>`); aria-hidden. Storybook "Helpers"; variant check reads `docs/figma/data-display-sets.txt`. Not on the Components page (it lists the 88). |
| 0b | Logo, LogoMark | Logo page (120:2) | Sidebar | batch 9 | built | Exported 12 Dec with Figma's own SVG export (read-only), not redrawn: `sandbox/src/assets/logo/` logo-{default,inverse,dark}.svg, logomark-{default,inverse,dark}.svg. |

## Batches
| Batch | Sets | Variants | Status |
|---|---|---|---|
| 1 | 10 | 807 | committed (12 Dec) |
| 2 | 10 | 384 | committed (12 Dec) |
| 3 | 10 | 127 | committed (12 Dec) |
| 4 | 10 | 149 | committed (12 Dec) |
| 5 | 10 | 312 | committed (12 Dec) |
| 6 | 10 | 82 | committed (12 Dec) |
| 7 | 10 | 222 | committed (12 Dec) |
| 8 | 10 | 76 | committed (12 Dec) |
| 9 | 8 | 194 | committed (12 Dec) |
| **Total** | **88** | **2353** | **all 88 built, checked and committed (12 Dec)** |
