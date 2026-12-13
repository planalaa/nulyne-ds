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
- F20 one surface list (e.g. `surface=[default,tinted,outline]`).
- F19 RatingDisplay `showValue` → `hasValue`.
- F14 MenuItem `isCheckbox` → `type=[default,dot,error,checkbox]`.
- F15 AnalysisListItem `isClosing` → follow AnalysisDetail (boolean, P4 review).
- F16 Tooltip 8 slots named `list` → one `list` slot.

## 2. Tokens
- **F144 opacity token** (GanttChart goal tint 8%, current period 6%, "not started" 45%; also F87 MatrixCell faded 50%): add alpha tokens (e.g. `bg/infoFaint`) and bind them. Code writes them once in `no-token.css`.
- F24 `chart/grid`, `chart/axis`, `chart/band` and F27 3-part numbered groups → keep (proposed in `naming.md`, 11 Dec).
- F25 component colour tokens without the property → add it (`entityTag/bg/pillar`, …).
- F26 padding token forms (incl. `modal/splitContent/padding*`) → one form `<component>/padding/<inlineStart|inlineEnd|block|inline>[/<size>]`.
- F30 icon strokes bound to `text/*` → add `icon/onPrimarySubtle`, `icon/onSuccessAction`, … .
- F71 sizes with no token (list in the audit and `sandbox/src/no-token.css`) → add component size tokens.

## 3. Component API
- **F113 MenuItem help button inside a `menuitem`:** screen readers in a menu may never reach it and arrow keys skip it → give a disabled item its reason through `aria-describedby` (the Tooltip text); no button inside the item.
- **F132 Menu action mode:** add `selection=none` (items without a check) for row and overflow menus; code has it as `selection="none"`.
- F70 Badge `variant=selectable` is a behaviour → split selectable chips into their own set (e.g. `FilterChip`).
- F110 ProjectPerformanceCard has no content properties → add text properties and a status Badge swap.
- F123 PillarWheelPoint `side` acts as left / right → mirror the RTL variants (code treats it as logical).
- F125 PieChart has no `dir` → add `dir` with counter-clockwise slices (code mirrors already).
- **Date picker calendar popover:** not built. The date field is a TextInput pattern with a "Choose date" button that only focuses the field (v1, handoff §5). Decide whether v1 ships a popover (and which library), or the button is removed until it does.
- **TextInput trailing button:** code makes Figma's `trailingIcon` a button with `onTrailingIconClick` + `trailingIconLabel` (Figma has the icon swap only, default `icon/x`). Agree the API, and whether Figma needs a property for the button's name.
- F126 muted BarChartColumn text 2:1 → part of Mustafa's contrast pack (#26); listed here because the fix is an API call (`isMuted` + `text.secondary`).

## 4. Other front-end items (from open-questions.md)
- Grid breakpoints; lucide-react version, stroke scaling, RTL icon flip; forced dark opt-out; chart library (sandbox charts are reference SVG/CSS); date field approach (TextInput pattern + "Choose date" button, "dd / mm / yyyy", Arabic-Indic display, parses both digit sets, F148; masked input or not is still yours).
- Names: `control.*` group, `space.2xsPlus` / `xsPlus`, `bg/category/N`, split-modal component tokens.
- Token build (Mohammed Bash): where the JSON lives, Style Dictionary setup, CSS output.
