# Ahmed / Hani meeting list (prepared 13 Dec, end of step 09)

Everything in audit group (c) "Needs Ahmed and Hani", plus F113. Each line: the finding, then our recommendation (A). Details and node ids: `docs/audit-2026-12-11.md`. Code keeps the Figma names until we agree; nothing renames on its own.

## 1. Property naming (one rule per idea, then rename in Figma and code)
**`state` is for interaction only.** Other meanings move to their own name:
- F13 NotificationItem `state=[unread,read]` → `status`.
- F77 RaciCell `state=[allowed,denied,none]` → `status`.
- F86 StepItem `state=[complete,current,upcoming]` → `status`.
- F89 FileItem `state=[uploaded,uploading,error]` → `status` (code already follows the handoff).
- F87 MatrixCell `state=[default,faded,selected]` → `isFaded` (or `emphasis`) + `state=[default,selected]`.
- F127 BarChartColumn `state=[default,muted]` → `isMuted`.
- F156 TableField `state=[filled,empty]` → `content=[filled,empty]`.
- F147 LibraryPicker `state=[results,noResults,grouped,checklist]` → `content=[results,empty]` + `layout=[list,grouped,checklist]`.
- F18 HeatmapCell `isSelected` → `state=[default,selected]` like other sets.

**Appearance vs kind:**
- F147 GanttRow `barStyle` → `variant=[bar,labelled]`; `rowType` → `type=[initiative,project]`.
- F101 RaciRow `variant=[header,row,note]` → `type`.
- F172 SortableItem `variant=[nav,row,item]` → `type` (same as F101; found 14 Dec).
- **Date field format string (15 Dec, Alaa):** TextInput docs (Figma 157:660) show `<TextInput type="date-text" format="DD-MM-YYYY" />`. The display rule is "dd / mm / yyyy" (13 Dec), and code formats dates that way (`digits.ts`). Decide the API: keep a `format` prop with a pattern string (which syntax: `DD-MM-YYYY`, `dd/MM/yyyy` as in date-fns, …), or no prop (the display rule is fixed). Left unchanged in Figma until then.
- **F178 / docs naming (15 Dec, held by Alaa — front-end's call):** (1) boolean state props: Button's Figma docs say `disabled`, code uses `isDisabled` (registry rule: booleans start with `is` / `has`) — keep `isDisabled` or use the HTML name `disabled`? (2) Card parts: Figma docs describe a compound API `<Card.Header>`, code uses separate `<CardHeader>` … `<CardActions>` — which one? Until decided, the docs drift check reports both as warnings, not failures.
- F112 PageHeader `type=[default,detail]` vs the handoff's `variant="detail"` → agree one name (A: keep `type` in both).
- F156 ChangeElementDialog `element` = EntityTag `type` (same 8 values) → `type`.
- F156 ModalForm `form` mixes form kinds with Create New Strategy wizard steps → split the wizard into its own set (`step=[…]`).
- F12 `tone` holding `section` / `progress` / `muted` / `brand` / `accent` → move to `variant`; `tone` for meaning only.
- F11 Link `variant=[neutral,default]` → rename `default` → `brand`, default value first.
- F98 ChoiceCard `size=[md,compact]` → `density=[default,compact]`, before `dir`.
- F100 CardActions `actions=[one,two]` → `count=[1,2]`.
- F111 TableCell `captionTone` base value → `neutral`, before `dir`.

**Same idea, different names:**
- F142 `hasLineBefore/After` vs `hasRailTop/Bottom`; `hasRelatedProjects` + `relatedProjectsList` vs `hasRelated` + `relatedProjects`; `recommendations` vs `recommendationsList`; EditionTimelineEntry `type` vs PeriodChip `status`.
- F21 one value list per idea: empty content, severity / status scales, entity kind, `side`.
  - F202 (21 Dec): LibraryCard `kind=[pillar,model,scoreScale,levelScale,template]` — no other set uses `kind`; item kind is `type` elsewhere. Rename both sides together if agreed.
- F20 one surface list (e.g. `surface=[default,tinted,outline]`).
- F19 RatingDisplay `showValue` → `hasValue`.
- F14 MenuItem `isCheckbox` → `type=[default,dot,error,checkbox]`.
- F15 AnalysisListItem `isClosing` → follow AnalysisDetail (boolean, P4 review).
- F16 Tooltip 8 slots named `list` → one `list` slot.

## 2. Tokens
- **New 17 Dec (Insights migration) — confirm the names:** `border/divider` (Semantic, → `--nl-border-divider`; Light gray/100, Dark primary/700): separator lines inside cards (LibraryCard sections, CardDivider). `space.2xsPlus` / `space.xsPlus` (6 / 10) are now used by LibraryCard too (see §4).
- **T5 — ✅ decided by design, removed 21 Dec:** `statCard/infoLabel` and `statCard/infoValue` are deleted; StatCard info label, value and suffix use `text/info` directly (`--nl-text-info`). Was: **Merge candidate (17 Dec):** `statCard/infoLabel` now aliases `text/info`, the same as `statCard/infoValue` → keep both (they may diverge) or merge into one `statCard/infoText`.
- **New 16 Dec — confirm the name:** `icon/strokeWidth` (Component, → `--nl-icon-stroke-width`, alias of `borderWidth/default`, 1px). Every icon draws a 1px stroke at any size (Mohamed's review comment). Code: Lucide `strokeWidth` from the token + `absoluteStrokeWidth`; where the size comes from CSS or the width is a `var()`, `absoluteStrokeWidth` has no effect and `nonScalingStroke` is needed (sandbox: one `LucideProvider`).
- **New 14 Dec — confirm the names:** `border/successSubtle`, `border/errorSubtle`, `border/warningSubtle`, `border/brandSubtle` (→ `--nl-border-success-subtle` …). Borders for tinted cards (card decision 2B), next to the existing `border/accentSubtle` and `border/infoSubtle`.
- **T6 — ✅ decided by design, removed 21 Dec:** primitives `font/size/10`–`13` are deleted (no style or component used them). Was: **Minimum font size 14px (management, 16 Dec; F195):** `font/size/10`–`font/size/13` stay as primitives, but no text style uses them any more, and the 11 raised styles now equal body.md, bodyStrong.md or label.lg. Decide whether product code keeps the four sizes and the separate style names.
- **Elevation after the card rule (14 Dec):** cards no longer use a shadow. Shadows still used in code (sandbox no-token values; shadow tokens only proposed): `elevation/1` Menu, Select popup, segmented Tab selected · `elevation/2` Drawer, SortableItem dragging · `elevation/3` Toast · `elevation/card` Modal, NotificationPanel (overlays only) · `elevation/header` TopBar. **Unused in code:** `elevation/4` (never used). None of the effect styles was deleted. Question: rename `elevation/card` (now overlays only), and keep `elevation/4`?
- **F144 opacity token** (GanttChart goal tint 8%, current period 6%, "not started" 45%; also F87 MatrixCell faded 50%): add alpha tokens (e.g. `bg/infoFaint`) and bind them. Code writes them once in `no-token.css`.
- F24 `chart/grid`, `chart/axis`, `chart/band` and F27 3-part numbered groups → keep (proposed in `naming.md`, 11 Dec).
- F25 component colour tokens without the property → add it (`entityTag/bg/pillar`, …).
- F26 padding token forms (incl. `modal/splitContent/padding*`) → one form `<component>/padding/<inlineStart|inlineEnd|block|inline>[/<size>]`.
- F30 icon strokes bound to `text/*` → add `icon/onPrimarySubtle`, `icon/onSuccessAction`, … .
- F71 sizes with no token (list in the audit and `sandbox/src/no-token.css`) → add component size tokens.
- **T9 — ✅ decided 21 Dec: keep as is (F64 closed).** The 22 layers keep their current tokens; no new same-value tokens. Was: **F64 role tokens used in the wrong property (22 layers, 13 Dec).** Fills that bind `icon/*`, `border/*` or `text/*`, and strokes that bind `bg/surface`. No existing token has the same Light + Dark value, and the nearest ones differ visibly (ΔE 3.5–16.6), so nothing was rebound. Decide: add same-value tokens (e.g. `bg/statusOffline`, `bg/rail`, `border/surfaceRing`) or accept the nearest:

  **Note (16 Dec):** the Light values of `border/subtle`, `border/default` and `bg/hover` changed after this was measured (now #D9D9D9, #B3B3B3, #F0F0F0). Re-measure the ring, rail-line and AlertItem-divider rows before deciding.

  | Layer(s) | Now (Light / Dark) | Nearest existing | ΔE |
  |---|---|---|---|
  | AvatarStatus offline dot `63:37` fill | `icon/subtle` #6C7B90 / #98A6B9 | `bg/toggleOff` #808080 / #6C7B90 | 16.6 |
  | AvatarStatus ring `63:37`, EditionTimeline marker ring `1516:11`, `1516:62`, GanttChart cut-off points `1574:120`, `1574:268` strokes | `bg/surface` #FFFFFF / #142236 | `border/subtle` #F0F0F0 / #1B2B40 | 5.2 |
  | TimelineItem rail lines `1356:7`, `10`, `20`, `23`, GanttChart tick `1574:67` fills | `border/default` #CCCCCC / #435369 | `bg/disabled` #D9D9D9 / #435369 | 4.6 |
  | TimelineItem dot `1356:9`, `1356:22` fill | `icon/info` #069ABD / #72CBE9 | `bg/primary` #0081A1 / #72CBE9 | 9.8 |
  | GanttChart Ellipse `1574:309` fill | `text/primary` #212B37 / #F5F5F5 | `bg/brandHover` #142236 / #F2FDFF | 7.4 |
  | AlertItem dividers `1441:1867`, `1874`, `1881`, `1888`, `1895`, `1902` fills | `border/subtle` #F0F0F0 / #1B2B40 | `bg/hover` #FAFAFA / #1B2B40 | 3.5 |
  | AlertItem info bar `1441:1891`, `1441:1898` fill | `border/info` #15A3C7 / #72CBE9 | `bg/progress` #4DB7D8 / #72CBE9 | 8.2 |

## 3. Component API
- **C10 — show / hide booleans in code (21 Dec, F212):** Figma's `has*` booleans (`hasBadge`, `hasStatus`, `hasDescription` on ChoiceCard, and the same pattern elsewhere) are separate props in code today, so `<ChoiceCard badge={<Badge/>}>` shows no badge without `hasBadge`. Panel already works the other way (`number`, `icon`: the part shows when the prop is set). **Proposal (A):** show a part when its prop is set; no `has*` boolean in code (Figma keeps its booleans). B: keep the booleans and list them in the docs. No code change until agreed.
- **New 20 Dec (Insights migration) — confirm the names:** Panel `icon` + `tone` (Figma `hasIcon`: a FeaturedIcon before the title; `tone` is the FeaturedIcon's tone, default info — or `iconTone`, as StatCard?) · ChoiceCard `icon` on `type="button"` (Figma `hasIcon`; code renders it only when given) · LibraryCard `kind="template"` + `image` · `error={true}` on TextInput / Select / Textarea shows `helperText` as the error message (Figma wires the error layer to `helperText`; code also keeps `error="text"`) · StructureTree node `type` (picks the TreeNodeIcon; never the depth).
- **F113 MenuItem help button inside a `menuitem`:** screen readers in a menu may never reach it and arrow keys skip it → give a disabled item its reason through `aria-describedby` (the Tooltip text); no button inside the item.
- **F132 Menu action mode:** add `selection=none` (items without a check) for row and overflow menus; code has it as `selection="none"`.
- F70 Badge `variant=selectable` is a behaviour → split selectable chips into their own set (e.g. `FilterChip`).
- F110 ProjectPerformanceCard has no content properties → add text properties and a status Badge swap.
- F123 PillarWheelPoint `side` acts as left / right → mirror the RTL variants (code treats it as logical).
- F125 PieChart has no `dir` → add `dir` with counter-clockwise slices (code mirrors already).
- **Date picker calendar popover:** not built. The date field is a TextInput pattern with a "Choose date" button that only focuses the field (v1, handoff §5). Decide whether v1 ships a popover (and which library), or the button is removed until it does.
- **New 16 Dec — TableCell `actions` cells, confirm the names:** `actions` (which buttons: `view`, `delete`, `print`; default all three) and `deleteLabel` (names the delete button, "Remove {row name}"). Needed because TableField rows have only delete (F191). Figma has no matching property yet: there the other buttons are removed from the cell. Decide the names, then add the property in Figma.
- **TextInput trailing button:** code makes Figma's `trailingIcon` a button with `onTrailingIconClick` + `trailingIconLabel` (Figma has the icon swap only, default `icon/x`). Agree the API, and whether Figma needs a property for the button's name.
- F126 muted BarChartColumn text 2:1 → part of Mustafa's contrast pack (#26); listed here because the fix is an API call (`isMuted` + `text.secondary`).

## 4. Other front-end items (from open-questions.md)
- Grid breakpoints; lucide-react version, RTL icon flip (stroke scaling answered 16 Dec: 1px at every size); forced dark opt-out; chart library (sandbox charts are reference SVG/CSS); date field approach (TextInput pattern + "Choose date" button, "dd / mm / yyyy", Arabic-Indic display, parses both digit sets, F148; masked input or not is still yours).
- Names: `control.*` group, `space.2xsPlus` / `xsPlus`, `bg/category/N`, split-modal component tokens.
- Token build (Mohammed Bash): where the JSON lives, Style Dictionary setup, CSS output.
