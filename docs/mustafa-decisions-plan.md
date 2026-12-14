# Mustafa's v0.6 decisions — Figma change plan

Source: `docs/source/mustafa-decisions-2026-12-13.md` (13 Dec, last column of each table). Written 13 Dec 2026, **read-only**: nothing in Figma or code changed. Every number below was read from the DS file `RngKUPOsHTpz8bVBrAzQ7M` (cx-team, Full seat) and the Strategy reference `4Rm6r41kta39TcqM43sXgK`.

How to approve: one batch at a time. Each batch says exactly what changes; nothing is applied without Alaa's OK (CLAUDE.md). Recommended order: **1 → 2 → 3 → 4**, Batch 5 needs no Figma work.

## Status (Alaa, 13 Dec)

- **Batch 1: approved.** `border/input` Light → `gray/400`, **Dark → `primary/400` (option B)**. `text/subtle` Light → `primary/500`, Dark unchanged. StatCard info **option A** (label `text/secondary`, value `text/info`). The Light subtitle / secondary order inversion is a visual check for Mustafa, no change. Save a Figma version "Before Mustafa decisions · Batch 1" first.
- **Batch 2: done and accepted (13 Dec).** Pilot AnalysisDetail, then Tier 1 components, Tier 2 patterns, Tier 3 templates; ~4,230 layers / ~15,670 characters; 0 Arabic-Indic left outside Review · v0.6 (kept as the record). Figma versions "Before Mustafa decisions · Batch 2", "Batch 2 · Tier 1/2/3". Report below.
- **Batch 3: Part A done (13 Dec)** — descriptions, token descriptions, docs containers (option B), exceptions, handoff row; Figma version "Batch 3 · Part A". Part B (two stops) next; contrast rows wait for #26. F120 decided: A ("‏L 4"). **Part B stop 1 done (13 Dec)**: bindings, text styles (F72 14/20), copy and test data; Figma version "Batch 3 · Part B · Stop 1". Stop 2 next (layout incl. F72 fixed heights, variant order, missing states, F138 Properties sections). **Part B stop 2 done (13 Dec)**: overflow parts, template separators, layout rows, defaults, missing states (FileUpload 6 → 8 variants), F138 Properties. Open: F134 (needs data), F8 / F10 value order (manual drag in Figma), F64 (front-end meeting), SignIn authForm and RadarChart label overlap, "Changes from the reference" in 13 pattern containers. **Stop 2 follow-ups done (14 Dec)**: FileUpload focus ring as an outside stroke (zone stays transparent, as code), KPI headers wrap to 2 lines, RadarChart top label and SignIn authForm fixed; value-order checklist below.
- **Batch 4: on hold** until Alaa confirms which Strategy item list is current.
- **Batch 5: closed, no change.**

| Batch | Decision | Figma work | Size |
|---|---|---|---|
| 1 | #1–3 tokens | 4 variable aliases (2 Semantic, 2 Component) | ~3,300 bindings follow automatically |
| 2 | #23 Latin digits | Retype Arabic-Indic digits in RTL text | **5,384 text layers** (components 499 · patterns 664 · templates 4,178 · Review page 43) |
| 3 | Audit group (a) + (b) | 121 pending fixes → 105 apply, 5 split, 6 move to Batch 2, 5 dropped | per row |
| 4 | #15 sidebar | Restyle 1 Sidebar product, swap 268 template sidebars | 4 variants + 268 instances |
| 5 | #14 / #24 Campus + timeline | Compare only | **Matches; one open point (sidebar items) → Batch 4** |

---

## Batch 1 — tokens (#1, #2, #3)

Measured with WCAG 2.1 relative luminance. Light = `bg/surface` #FFFFFF, `bg/page` #FAFAFA, `bg/unread` #F2FDFF. Dark = `bg/surface` #142236, `bg/page` #081424, `bg/unread` secondary/a12 on surface ≈ #122E43.

### 1.1 `border/input` → `gray/400` (#808080) — #1

| Mode | Now | After | Ratio now → after (surface / page) |
|---|---|---|---|
| Light | `gray/150` #D9D9D9 | **`gray/400` #808080** | 1.41 → **3.95** / 3.78 (needs 3:1) |
| Dark | `primary/500` #435369 | see choice | 2.04 / 2.36 — **fails today** |

Dark is not covered by #1 but fails 3:1 too:
- **A (recommended):** Dark → `gray/400` as well: **4.05 / 4.68**. One value in both modes, matches Mustafa's "#808080".
- **B:** Dark → `primary/400` #6C7B90: 3.72 / 4.29, keeps the blue-grey Dark palette.

**Affected (direct bindings, slot-aware, 3,326 in all):**
- Components: Color docs 2 · TextInput page 191 (TextInput 114, Textarea 4, NumberInput 6, docs 67) · Select page 52 (Select 24, Menu 8, docs 20) · ChoiceCard 8 · TagInput 2 + Tag docs 4 · TableCell 12 · Modal page 29 (Modal 16, Drawer 2, docs 11).
- Patterns: AppShell docs 6 · Panel docs 3 · DataPanel 27 · FilterBar 48 · CoverageGrid 3 · FilterPanel 27 · QuestionFields 15 · NodeEditor 34 · LibraryPicker 16 · ModalForm 210 · ChangeElementDialog 968 · FormPage 24 · TableField 21 · ToggleSection 21 · ValueEntryRow 8 · Composer 4.
- Templates: Builder 178 · Dashboard 16 · Result 4 · Settings 68 · SignIn 6 · TakeAssessment 22 · List 218 · Library 82 · Detail 130 · RecordForm 331 · Wizard 240 · ChangePackage 4 · AnalyticsDashboard 16 · StrategyAnalysis 148 · ProjectWorkspace 68.
- Review · v0.6 page 147 (the #1 "Now vs If no" cards: update the card text to "decided").

All follow the variable; no layer edits. Check after: TextInput, Select, TagInput and NumberInput in every state (focus and error borders are other tokens and don't change).

### 1.2 `text/subtle` → `primary/500` (#435369) in Light — #2

| Mode | Now | After | Ratio (surface / page / unread) |
|---|---|---|---|
| Light | `primary/400` #6C7B90 (4.31 / 4.13) | **`primary/500` #435369** | **7.84 / 7.51 / 7.56** |
| Dark | `primary/300` #98A6B9 | **unchanged** | 6.47 / 7.47 — passes. `primary/500` in Dark would be 2.04:1, so Dark must not follow. |

**Affected:** direct bindings LibraryItem 8 · LibraryPicker 12 · RecordFormTemplate 64; and through the alias `cardText/subtitle → text/subtle`: the CardText set (193:467, subtitle) and Card docs (194:198), so **every CardText subtitle** wherever Card parts are used (Card, CardGrid, LibraryCard, Library / List / Dashboard / Detail templates). No layer edits.

Note: Light `text/subtle` becomes darker than `text/secondary` (#666666, 5.74 on surface). The hierarchy subtitle < secondary flips in Light. Not a contrast problem; flag for Mustafa's visual check.

### 1.3 StatCard `tone=info`, Light — #3

`statCard/infoLabel → text/infoSubtle` (L #15A3C7) and `statCard/infoValue → text/infoStrong` (L #0081A1), on `bg/unread`. The **Component collection has one mode**, so changing these aliases changes Dark too (Dark ratios below all pass).

| Option | Label | Value | Light (unread) | Dark (unread) |
|---|---|---|---|---|
| Now | `text/infoSubtle` | `text/infoStrong` | 2.86 / 4.35 ✗ | 6.06 / 9.55 |
| **A (recommended)** | **`text/secondary`** | **`text/info`** | **5.54 / 7.56** | 5.67 / 7.64 |
| B | `text/info` | `text/info` | 7.56 / 7.56 | 7.64 / 7.64 |
| C | `text/info` | `text/primary` | 7.56 / 13.83 | 7.64 / 12.53 |

A keeps a quieter label and an info-tinted value, like the other StatCard tones; B loses the label/value hierarchy. If Dark must stay exactly as today, the alternative is two new Semantic tokens with Light/Dark modes — not recommended (rule 1: no token without need).

**Affected:** StatCard (Data display, 8 label / 8 value) · Library template 32 / 16 · Detail 36 / 36 · Wizard 20 / 20 · Review page 9 / 8. Not affected: QuestionItem "Q1" (F130) also uses `text/infoSubtle` but is not a StatCard; it stays in Batch 3 (row F130).

### Later, code and docs for Batch 1
- `tokens/semantic.light.json`: `border.input` → `{color.gray.400}`, `text.subtle` → `{color.primary.500}`; `tokens/semantic.dark.json`: `border.input` per A/B; `tokens/components.json`: `statCard.infoLabel` / `infoValue` per A. `npm run tokens`; `build/css` regenerates.
- Sandbox: re-run axe on TextInput, Select, Card, StatCard, LibraryItem (Light + Dark).
- `docs/open-questions.md` #26: rows 1, 2 and the StatCard half of row 3 answered (13 Dec); QuestionItem stays open. Review-page cards #1–3 marked decided.
- `docs/tokens.md` value notes; `docs/decisions.md` row; handoff §7 token table (handoff-corrections list).

---

## Batch 2 — Latin digits everywhere (#23)

**New rule:** Latin 0–9 for every number in Arabic UI — dates, counts, durations, times, percentages, money, scores, versions, ordinals / section numbers, BulletItem numbers, quarters, page numbers, file sizes. Keep RTL, keep "،" and the U+200F mark before codes.

**Character map** (only these change; Arabic words stay):

| Before | After | Example |
|---|---|---|
| ٠ ١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩ | 0–9 | "٢٢ نوفمبر ٢٠٢٦، ٩:١٠ ص" → "22 نوفمبر 2026، 9:10 ص" |
| ٪ | % | "جارٍ الرفع… ٦٠٪" → "جارٍ الرفع… 60%" |
| ٫ (decimal) | . | "٣٫٨" → "3.8" · "١٤٫٨ مليون" → "14.8 مليون" |
| ٬ (thousands) | , | "بحد أقصى ٢٬٠٠٠" → "بحد أقصى 2,000" |
| ر١ (quarter) | ر1 | "ر٣ ٢٠٢٦" → "ر3 2026" |
| ١. (ordinal) | 1. | BulletItem "١." → "1." |

Kept as is: "،", "·" rules (separate fixes in Batch 3), U+200F before codes ("‏L 4", "‏CR-093").

### 2.1 Count (slot-aware: walks SLOT and instance content; text layers with any of ٠–٩ ٪ ٫ ٬)

**Total 5,384 text layers.** Template counts are mostly instance text: fixing the source component first updates every instance that has **no** text override, so the real template work is smaller. Rescan after 2.2 to get the true override count.

**Components — 499**

| Page | Layers | By set (sample node → after) |
|---|---|---|
| TextInput | 103 | TextInput 60 (`1499:1540` "— مطلوب للنشر، بحد أقصى ٢٬٠٠٠" → "2,000"), docs 6 (`71:1598` "٠٩٥٥ ١٢٣ ٤٥٦" → "0955 123 456"), Textarea 10 (`207:512` "٠/٥٠٠ حرف" → "0/500 حرف") + docs 2, NumberInput 12 (`247:923` "١" → "1") + docs 13 |
| Progress | 137 | ProgressBar 104 (`135:20` "٠٪" → "0%"), SegmentedProgress 23 (`135:367`), ProgressSummary 2 (`244:187` "٥٠٪"), docs 8 |
| Analysis parts | 34 | PeriodChip 12 (`1507:11` "٣١ يناير"), MatrixCell 19 (`1507:100` "٣ فجوات، ٢ توصيات"), docs 3 ("ر٢") |
| Card | 29 | CardHeader 4 (`193:419` "الإصدار ٢٫٠" → "2.0"), CardMetaItem 6 (`193:475` "٧ محاور"), CardMeta 4, CardProgress 1 (`193:553` "٢/٥ مُرسلة"), Card 6, docs 8 |
| Activity & RACI | 29 | ActivityItem 5 (`251:7` "١٢ يونيو"), MetricCard 10 (`251:41`), FactCard 3 (`251:80`), BarListItem 8 (`251:95` "١٤٫٨ مليون"), docs 3 |
| Pagination | 28 | PaginationItem 15 (`147:6` "٢"), Pagination 4 ("١٢"), docs 9 |
| Stepper | 28 | StepItem 4 (`152:21`), Stepper 22, docs 2 |
| Table | 27 | TableCell 15 (`244:10` "٣٫٨" → "3.8"), docs 12 (`171:60` "٠٩/٠٢/٢٠٢٥") |
| Top bar | 20 | NotificationItem 10 (`219:191`), NotificationPanel 5, docs 5 |
| Modal | 18 | docs 18 (`142:130` "٣٫٧") |
| Tabs | 10 | Tab 6 (`282:185` "٣"), docs 4 |
| File upload | 8 | FileUpload 1 (`154:16` "حتى ١٠ ملفات"), FileItem 3 (`154:55` "٤٢٨ ك.ب", `154:75` "٦٠٪"), docs 4 (`155:271` "(٢)") |
| Badge | 8 | Tag 4 (`237:238` "وسم ١"), Tag docs 4 |
| Select · Sidebar | 5 · 5 | Menu (`92:674` "٣ أبعاد") · Sidebar count "٣" 4 + docs 1 |
| Tree · Breadcrumb · Result parts | 3 · 2 · 2 | TreeItem docs "١٤ عنصر" · `98:86` "٢٠٢٦–٢٠٣٠" · BulletItem `1441:296` "١." |
| Controls · Alert · Page header & footer | 1 · 1 · 1 | RatingScale `735:458` "٥/٥" · Alert docs · FormFooter `1286:1223` "٣١ مايو ٢٠٢٦ · ٩:١٤ ص" |

Zero: Button, ButtonGroup, Link, Formula builder, Avatar, Divider, Sortable list, Empty state, Tooltip, Foundations, Playground.

**Patterns — 664** (incl. Data display 86)

| Pattern | Layers | Sample |
|---|---|---|
| Data display | 86 | StatCard 12 (`142:131` "/ ٥"), ScoreCard 18 (`58:155` "م ٤" → "L 4", see F120), DateRange 3 (`1387:688`), StatusLegendItem 28 (`1673:778`), HeatmapCell 15 (`1686:1021`), docs 10 |
| ChangeElementDialog · ModalForm | 82 · 70 | `71:1055` · `71:1016` "١" |
| CardGrid | 68 | 46 + docs 22 |
| GanttChart | 52 | GanttChart 50 (`1574:391` "ر١" → "ر1"), LaneHeader 1 (`1754:592` "٨ من ٣٢ هدفًا"), docs 1 |
| EditionTimeline | 36 | Entry 8 (`1516:68`), Timeline 28 (`1516:277` "ر٤") |
| CoverageGrid · AnalysisDetail | 34 · 33 | `1512:236` · `1513:152` "٣٠ سبتمبر ٢٠٢٦" |
| RoadmapChart | 26 | `1354:268` "٢٠٢٩", docs 8 |
| StatRow · LibraryCard · DetailSection | 21 · 17 · 16 | "١٥٠" · docs "أولي (٠–٢٠٪)" → "(0–20%)" |
| ToggleSection · DataPanel · TableField | 14 · 12 · 11 | `895:1241` "١٠٠٪" · — · `58:149`, `887:916` "٪" |
| SummaryPanel · AnalysisCard · ProgressTree · ActivityFeed | 10 · 9 · 8 · 8 | "٢٠ مبادرة ، ٤٠ مشروعًا" · `1514:312` "(٤)" · `1355:46` · TimelineItem `1356:18` "١٠:٤٢" → "10:42" |
| FilterPanel · GroupedList · LibraryPicker · AlertList · VisionRoof | 7 · 6 · 5 · 4 · 4 | `1520:20` · — · `1059:16606` "عرض ٤ من ٤ · تم اختيار ٢" · `1441:1872` "٤٧ يومًا" · `1739:1971` "٢٠٢٣ ← ٢٠٢٧" |
| AuthLayout · FeedbackNote · KpiCard · FilterBar docs · AIInsightsPanel · StructureTree · NodeEditor | 3 each | `719:10` · `1158:30` "٧٢٪" · — · "عوامل التصفية · ٢" · `1673:1140` · "٤ عناصر" · "٧٢/٥٠٠ حرف" |
| AppShell · StrategySummary | 2 · 2 | — · `1353:141` "٥" |

Zero: QuestionFields, ScalePreview, FormPage, ValueEntryRow, Composer, SplitLayout, Panel, TipCard, ListCard, ResultSummary, StrategyHouse.

**Templates — 4,178** (template own layers 0; all are instance text in RTL variants)

| Template | Layers | RTL variants | Sample |
|---|---|---|---|
| StrategyAnalysis | 1,262 | 25 | 1,261 + docs 1 |
| List | 719 | 33 | "١٠ / ١٠ / ٢٠٢٦", "١٢:١٤ ص" |
| Detail | 618 | 38 | — |
| ChangePackage | 296 | 25 | "CR-093 · الجولة ١" → "الجولة 1" |
| AnalyticsDashboard | 287 | 5 | 249 + docs 38, "…١٥ نوفمبر" |
| Library | 212 | 13 | "٠ أبعاد", "أولي (٠–٢٠٪)" |
| ProjectWorkspace | 176 | 11 | "١ مارس ٢٠٢٦ – ٣٠ سبتمبر ٢٠٢٦" |
| Dashboard · Wizard · Result · TakeAssessment | 121 · 121 · 118 · 110 | 4 · 17 · 5 · 10 | "٣ تقييمات" · StepItem "٣" · — · "السؤال ١ من ٦" |
| StrategyCampus · RecordForm · Settings · Builder · SignIn | 54 · 36 · 24 · 22 · 2 | 1 · — · 3 · 14 · — | "٢٠٢٣ ← ٢٠٢٧" · — · "٠٩/٠٢/٢٠٢٥" · "٧٢/٥٠٠ حرف" · — |

StrategyHouse template: 0. **Review · v0.6 page: 43** (own 5, e.g. `1830:7586`); the #23 A/B card becomes "decided: Latin".

### 2.2 How to apply (order)
1. Component property defaults (`*Ar` text properties, e.g. `valueAr`, `labelAr`, `hintAr`) and RTL variant text in the **Components** pages (499).
2. Patterns (664), then rescan templates.
3. Template RTL variants: only the overrides left after steps 1–2 (rescan gives the list; full per-node IDs come from the script in the appendix, as the list is too long for this doc).
4. Docs containers last (they are counted above, by page).

Same pass: Pagination RTL page numbers → Latin, which also closes F131.

### Later, code and docs for Batch 2
- `sandbox/src/components/shared/digits.ts`: Arabic display → Latin (`ar-u-nu-latn` / identity). Keep **parsing both digit sets** in the date field (users may still type ٠–٩).
- `Panel.tsx` number formatting; date field display (`dateField.ts`); 59 sandbox files hold 362 Arabic-Indic digit runs in sample strings (`t(…)` Arabic) → retype.
- CountBadge: the Latin-badge exception (#23 visible case) is no longer an exception; the bell's accessible name goes Latin too.
- `docs/rules.md` RTL bullet (line 24): replace the whole digits rule with "Latin 0–9 for all numbers in Arabic and English (Mustafa #23, 13 Dec); keep RTL, "،", U+200F before codes; quarters "ر1 2026"".
- `docs/open-questions.md`: close #23; #27 date error text Arabic example keeps "يوم / شهر / سنة" (no digits).
- Audit: close F40, F61, F62, F91, F95, F131, F139, F148, F149, F153, F155 (see Batch 3).
- Handoff: §7 (ListTemplate dates and times, "١٠:٣٤ ص"), §8 (number inputs), §9 (ChangePackage "الجولة ١"), §12 (digits), roadmap "ه١." → add to `docs/handoff-corrections.md`.
- Registry: remove "Arabic-Indic" notes on Pagination, CountBadge, DateField, StatCard.

### Batch 2 report (13 Dec)

| Tier | Pages | Layers | Characters | Left | Notes |
|---|---|---|---|---|---|
| Pilot | AnalysisDetail | 24 | 90 | 0 | 5 Arabic defaults followed their bound layers |
| 1 Components | 30 | 258 + Stepper | 804 | 0 | own layers first, then 80 overrides + 7 hidden; no line or overflow change |
| 2 Patterns | 44 (incl. Data display) | 420 | 1,182 | 0 | 116 own + 304 overrides; no line or overflow change |
| 3 Templates | 17 | 3,544 | 13,595 | 0 | rescan first: 3,576 left (from 4,178); only overrides converted |

Method: character by character in place (styled ranges kept), Arabic text property defaults included. Truncation checked by measuring each truncated text now and with the old digits: nothing was cut off by Batch 2.

---

## Batch 3 — pending audit fixes, groups (a) and (b)

121 rows in `docs/audit-2026-12-11.md` (64 in (a), 57 in (b)). Before → after comes from each row's finding and its option A. Status:
- **Apply** 105 rows.
- **Split** 5 rows (F78, F104, F120, F134, F146): the digit part follows #23, the rest stays.
- **Moves to Batch 2** 6 rows (F40, F61, F62, F95, F149, F153): pure digit fixes.
- **Drop** 5 rows made obsolete by #23: **F91, F131, F139, F148, F155**. Each says why.

Contrast rows (F41, F68, F69, F80, F84, F96, F114–F118, F130) are still Mustafa's #26 rows 3–11: apply only after his answer to #26. #1–3 answer only #26 rows 1–2 and the StatCard half of row 3.

| F | Grp | Node(s) | Before (finding) | After (fix A) | Status |
|---|---|---|---|---|---|
| F52 | a | `135:679`, `1739:238` | N-12 SegmentedProgress (135:679): all 24 `count=5` variants store a black fallback colour in 72 segment paints bound to `bg/progressTrack` / `bg/progress` (e.g. 1739:238), so Figma renders them black. Visible bug. | Re-apply the bound variables (or set the fallback to the resolved colour) on every `count=5` segment. | Apply |
| F1 | a | `237:319` | C1-R1 TagInput RTL label (237:319) | Apply the matching `font/ar/label/*` style. | Apply |
| F28 | a | — | B-1 Button description | Rewrite: full `variant` list with `errorOutline`, a clean Code line. | Apply |
| F33 | a | — | T-4 TagInput description `&quot;` | Replace with a plain quotation mark. | Apply |
| F35 | a | `44:3` | Semantic `bg/progressTrack` (VariableID:44:3) description says "Light: gray/150" | The value is right (`gray/100` = #E6E6E6, per 12 Nov): change the description to "Light: gray/100". | Apply |
| F36 | a | — | `&quot;` in 4 token descriptions: `bg/primary`, `bg/accentSubtle`, `chart/series/1`, `chart/series/2` | Replace with plain quotation marks in Figma. (The converter decodes them meanwhile.) | Apply |
| F37 | a | — | 4 text styles with no variables bound: `font/title/xs`, `font/ar/title/xs`, `font/bodyStrong/xl`, `font/ar/bodyStrong/xl` | Bind family, size, weight and line height to the `font/*` primitives, like the other styles. | Apply |
| F38 | a | — | font weight not bound on `font/overline` (and `font/ar/overline`) | Bind font weight to `font/weight/semibold`. | Apply |
| F42 | a | `51:1581` | N-1 IconButton (51:1581) description: 10 literal `&amp;…` codes | Replace the codes with the plain characters (`<`, `>`, `"`, `&`). | Apply |
| F44 | a | `103:291` | N-3 ButtonGroupItem (103:291) description: 2× `&amp;quot;` | Replace the codes with the plain characters (`<`, `>`, `"`, `&`). | Apply |
| F45 | a | `69:28` | N-4 Link (69:28) description: 10× `&amp;…` and 2× `&quot;` | Replace the codes with the plain characters (`<`, `>`, `"`, `&`). | Apply |
| F46 | a | `71:1644` | N-5 TextInput (71:1644) description escaped three times (`&amp;amp;amp;lt;`, 10×) and `&amp;quot;` | Replace the codes with the plain characters (`<`, `>`, `"`, `&`). | Apply |
| F47 | a | `207:585` | N-6 Textarea (207:585) description: literal `&lt;` `&gt;` `&quot;` | Replace the codes with the plain characters (`<`, `>`, `"`, `&`). | Apply |
| F48 | a | `247:1070` | N-7 NumberInput (247:1070) description: literal `&lt;` `&gt;` `&quot;` | Replace the codes with the plain characters (`<`, `>`, `"`, `&`). | Apply |
| F49 | a | `66:107` | N-8 Checkbox (66:107) description: literal `&lt;` `&gt;` `&quot;` | Replace the codes with the plain characters (`<`, `>`, `"`, `&`). | Apply |
| F50 | a | `66:164` | N-9 Radio (66:164) description: literal `&lt;` `&gt;` `&quot;` | Replace the codes with the plain characters (`<`, `>`, `"`, `&`). | Apply |
| F51 | a | `66:229` | N-10 Toggle (66:229) description: literal `&lt;` `&gt;` `&quot;` | Replace the codes with the plain characters (`<`, `>`, `"`, `&`). | Apply |
| F53 | a | `154:16` | N-15 FileUpload RTL `hint` (154:16) starts with "PDF" without U+200F (`rules.md`: code-led labels start with U+200F) | Add U+200F at the start of `hintAr`. | Apply |
| F54 | a | `58:260` | N-19 Badge (58:260) description escaped several times (`&amp;amp;quot;`, `&amp;amp;lt;`, 18 codes) | Replace the codes with the plain characters (`<`, `>`, `"`, `&`). | Apply |
| F55 | a | `941:792` | N-20 EntityTag (941:792) description escaped several times (`&amp;amp;lt;`, `&amp;amp;quot;`) | Replace the codes with the plain characters (`<`, `>`, `"`, `&`). | Apply |
| F56 | a | `154:41` | N-21 FileUpload (154:41) description: literal `&quot;` | Replace the codes with the plain characters (`<`, `>`, `"`, `&`). | Apply |
| F57 | a | `237:272` | N-22 Tag (237:272) description: literal `&quot;` | Replace the codes with the plain characters (`<`, `>`, `"`, `&`). | Apply |
| F58 | a | `69:32` | N-23 Divider (69:32) description: literal `&quot;`, `&lt;`, `&gt;` | Replace the codes with the plain characters (`<`, `>`, `"`, `&`). | Apply |
| F59 | a | `135:333` | N-24 ProgressBar (135:333) description: literal `&quot;` | Replace the codes with the plain characters (`<`, `>`, `"`, `&`). | Apply |
| F60 | a | `135:679` | N-25 SegmentedProgress (135:679) description: literal `&quot;` | Replace the codes with the plain characters (`<`, `>`, `"`, `&`). | Apply |
| F73 | a | `135:917` | N-28 CircularProgress (135:917) description: `&amp;#39;`, `&amp;quot;` | Replace the codes with the plain characters (`<`, `>`, `"`, `&`). | Apply |
| F74 | a | `193:476` | N-29 CardMetaItem (193:476) description: `&amp;quot;`, `&lt;`, `&gt;`; also says "16px icon", the icon is 18 | Replace the codes and correct the icon size to 18. | Apply |
| F75 | a | `251:83` | N-30 FactCard (251:83) description: `&lt;tone&gt;` | Replace the codes with the plain characters (`<`, `>`, `"`, `&`). | Apply |
| F76 | a | `251:108` | N-31 RaciCell (251:108) description: `&quot;` | Replace the codes with the plain characters (`<`, `>`, `"`, `&`). | Apply |
| F82 | a | `1507:203`, `1502:776`, `213:7`, `219:375` | descriptions with literal entity codes: MatrixCell (1507:203) `&#39;` · Toast (1502:776) `&quot;` ×4 · CountBadge (213:7) `&quot;` ×4 · NotificationItem (219:375) `&lt;` `&gt;` `&quot;` · BreadcrumbItem (98:91) `&quot;` ×4 ·… | Replace the codes with the plain characters (`<`, `>`, `"`, `&`). | Apply |
| F83 | a | `213:4` | CountBadge `type=count` (213:4) root width is fixed at 16, so "9+" can't fit (description and handoff say min 16) | Set the width to hug with min width 16. | Apply |
| F90 | a | `790:409`, `790:463` | ChoiceCard `type=tile` (790:409 … 790:463, all 10) hugs its width while `label` fills, so the label wraps letter by letter (54 × 132); `description` is fixed at 410. Visible bug. Code sizes the tile to its content | Set the tile text frame to hug (or the tile to a fixed / min width) and the description to fill. | Apply |
| F93 | a | `89:322` | MenuItem (89:322) description lists `type: default · dot` and leaves out `error` (and its `bg/errorSubtle` hover) | Add `error` and its hover to the description. | Apply |
| F102 | a | `1091:37`, `1686:1353` | Tooltip (1091:37) 8 `list` SLOT properties are attached to no node; `list` is a plain frame (1686:1353) with 2 fixed TooltipListItems, so the slots take no content (High) | Turn the `list` frame into one SLOT bound to one `list` property (with F16). | Apply |
| F105 | a | `1687:1271`, `I1687:930;193:632;1687:981` | ProjectPerformanceCard (1687:1271) `achievement` row (I1687:930;193:632;1687:981, all walked variants) has raw padding 16 on left, right and bottom, not bound (High). Code uses `space.xs` / `space.md` | Bind `space/md` (and the row's block padding as the other Card parts). | Apply |
| F106 | a | `171:265`, `239:55`, `108:214` | description fixes — TableCell (171:265) lists 7 of the 19 types and still describes "number type: NumberInput" (now `input`); PageHeader (239:55) says Delete = "Button dangerOutline" (now `errorOutline`); Sidebar (108:214)… | Update the three descriptions (Sidebar: say `insights` is the default). | Apply |
| F121 | a | `142:237` | ScoreCard (142:237) description says "tone by result: success / warning / error"; the set has `neutral / error / success` (Low) | Fix the description. | Apply |
| F124 | a | `690:742` | LineChart (690:742) description says RTL puts "the y axis on the end side"; a mirrored y axis sits on the inline start (right in RTL), as handoff §17 says. Code follows the handoff (Medium: Figma geometry not read, call limit) | Fix the description (or the drawing, if it really is on the end). | Apply |
| F122 | a | `1739:1954` | Reviewer, batch 10a (13 Dec; moved to (a) 13 Dec: visible wrong text): MaturityStateCard (1739:1954) `side=target` shows "Current state" / "Builder": both sides bind the same `label` / `level` text properties, so target can't… | Give target its own text properties (or leave label / level unbound in target). | Apply |
| F128 | a | `144:256` | ChartCard (144:256) `dir=rtl` holds `BarChart palette=series, dir=ltr` (I-node "chart"), so the RTL card shows a left-to-right chart (axis on the left, English order) (High). Code renders the chart in the page direction | Swap the RTL card's chart to `BarChart dir=rtl`. | Apply |
| F133 | a | `46:1`, `1353:128`, `1739:1973`, `1354:7` | `text/inverse` on `bg/brand` = **1.46:1 in Dark** (white on #C6D2E3): StrategySummary vision block (1353:128), VisionRoof (1739:1973), RoadmapGroup (1354:7). The sandbox AuthHero (P1) had the same pair (its Figma binding not… | Rebind those text layers to `text/onPrimary` (and `icon/onPrimary`). Code is right: Button `brand` = `bg.brand` + `text.onPrimary` (handoff §5; decided 13 Dec). | Apply |
| F134 | a | `1354:328` | RoadmapChart `scale=quarter` (1354:328) is not drawn to scale: bars keep the year positions, the last-column bars widen to 487 with a 337 mask, so in LTR they run past the chart (x 1526 of 1392) and "12%" / "8%" are cut off;… | Redraw the quarter variants from the data and use quarter labels ("Q3 2026" / "ر٣ ٢٠٢٦"). | **Split** — Keep the redraw here; the quarter labels become "Q3 2026" / "ر3 2026" (Latin, Batch 2 rule). |
| F135 | a | `1367:8`, `1367:71`, `1367:10` | RoadmapChart raw values: inline-end padding 23 on all 24 bars (1367:8, 17, 27 … LTR; 1367:71, 80, 90 … RTL) and `#000000` fills on 24 mask vectors (1367:10, 19, 29 …) (High; mask fills Medium, they do not render) | Bind the padding (`space/lg` + the tip) and leave the masks unfilled or bound. | Apply |
| F136 | a | `1516:11`, `1516:62` | EditionTimelineEntry marker ring stroke weight 3 unbound (1516:11 LTR, 1516:62 RTL), same kind as F5 (High) | Bind `borderWidth/strong` (2) or add a 3 token. | Apply |
| F140 | a | `1441:1903` | AlertItem (1441:1903) default description "Impacts Goal G04 and two digital milestone" — missing "s" (test data, rule 7: copied word for word in code) | "… two digital milestones". | Apply |
| F141 | a | `1507:75`, `I1512:165;1507:20` | PeriodChip (1507:75) count pill `text/inverse` on `bg/info` = ~4.5:1 Light, **~1.8:1 Dark** (seen in CoverageGrid I1512:165;1507:20). Code uses `text.onPrimary` (High) | Rebind the count text to `text/onPrimary`. Code is right (handoff §5 pairing; decided 13 Dec). | Apply |
| F143 | a | `1574:310`, `1574:118`, `1574:132`, `1574:472` | GanttChart raw values: legend swatches and goal segment radius 3 (1574:310 ×14, 1574:118 ×2) and `tags` padding 18 (1574:132, 1574:472 ×10) — the run-6 "GanttChart 18 / 3" item, numbered here (High) | Bind `radius/xs` and `space/*` (or round to 16 / 4). | Apply |
| F145 | a | `580:149`, `580:143` | LibraryItem `layout=default, dir=rtl` sets the Arabic title, description and meta label in English styles (`font/bodyStrong/md`, `font/body/sm`; 580:149, 165, 167 and the same in 580:143, 180, 213, 249), so every LibraryPicker… | Apply `font/ar/*` styles. | Apply |
| F146 | a | `1691:666`, `I1574:702;58:167`, `I581:468;199:216;55:343`, `I581:741` | RTL copy and digits: GanttRow `captionAr` default "مبادرة ، أبريل 2024 – سبتمبر 2026" has Latin dates (1691:666; the GanttChart overrides use "٢٠٢٤"); the legend Badge "أقل من 70%" has no LRM and renders "%70"… | Fix the copy. | **Split** — Digit part: GanttRow `captionAr` Latin dates are now right; the GanttChart overrides with "٢٠٢٤" go Latin in Batch 2. Keep here: the copy fix (space before "،"). |
| F149 | a | `895:1241`, `895:1352`, `1054:830` | ToggleSection RTL description ends "مجموع الأوزان ١٠٠٪" (895:1241, 895:1352, 1054:830 and the `descriptionAr` default) — a percentage, so Latin "100%" by the digits rule (kind F95). Code: "100%" (High) | Fix the copy. | **Moves to Batch 2** — ToggleSection "١٠٠٪" → "100%" |
| F150 | a | `I1623:51978;71:145`, `I1623:51999;71:964`, `1623:56`, `I1138:29223` | test data (rule 7, copied word for word in code): ValueEntryRow edit input "478,000" (I1623:51978;71:145, I1623:51999;71:964) while readOnly and `value` say "450,000"; Composer LTR note "Update post . All RACI notified."… | Align the input with `value`, fix the note, use placeholder emails (example.com). | Apply |
| F151 | a | — | raw values: ModalForm stroke weight 1 unbound on the scale preview frames, the createStrategy "context" panel, aiReasoning, lockedPreview and rangeField (66–74 sides), raw gap 2 on rangeField labels (×36); ChangeElementDialog… | Bind `borderWidth/default` and `space/*`. | Apply |
| F152 | a | `1623:52015` | ValueEntryRow RTL "السابق: 455,000 درهم" (1623:52015, 52027) uses the English style `font/body/sm` (High) | Apply `font/ar/body/sm` (14, per F72). | Apply |
| F153 | a | `791:1600`, `791:2245`, `I1270:9156` | ModalForm RTL digits: score values, min / max, level codes and thresholds in Arabic-Indic (createScoreScaleRange, createScoreScaleFixed 791:1600, createLevelScale 791:2245 …) — scores, codes and percentages are Latin;… | Fix the RTL overrides. | **Moves to Batch 2** — ModalForm scores, min/max, thresholds → Latin |
| F154 | a | `638:253` | FormSection (638:253) description mentions `hasActionRow`, which does not exist (only `columns`, `dir`) (Medium) | Fix the description. | Apply |
| F157 | a | `523:2068` | ModalForm `form=createContact` (523:2068) title "Create a Contact" → sentence case "Create a contact", as the menu item (handoff §7 l.949). Code fixed | Retype the title. | Apply |
| F158 | a | `5653:47207` | ChangeElementDialog pillar shows "Status (system-managed)" only in `mode=add`; handoff §9 and the reference (Published details · Pillar 5653:47207) show it always. Code: always | Add the disabled Status Select to pillar edit / revise / published. | Apply |
| F159 | a | — | ModalForm `createStrategyConfigurationAligned` "Aligned Goals" TableField has one `Goal` column; handoff §10 (l.1909) asks Goal · Pillar link · Mission link · remove. Code: four columns, Pillar and Mission as links | Add the Pillar and Mission link columns. | Apply |
| F160 | a | — | ModalForm `createStrategySelectWorkshop` puts "12 Participants" in the ChoiceCard description; handoff §10 (l.1858, 1905) shows a Badge (outline). Code: description "Completed …" + Badge | Move the count into the ChoiceCard badge. | Apply |
| F161 | a | — | ChangeElementDialog goal, initiative and project KPI tables lack Measurement Frequency; enabler tables lack Target Year. Code: KPI · Definition · Baseline · Target · Target Year · Measurement Frequency everywhere. Note: the… | Add the missing columns. | Apply |
| F162 | a | — | ChangeElementDialog `mode=published` Alert has title "Published in v2.1" + "Read-only. To change this element, add an edit to the package from Strategy Elements." Code: "Published in v2.1 · Read-only" only | Replace the Alert text with "Published in v2.1 · Read-only" (no description). | Apply |
| F163 | a | — | ChangeElementDialog value (`element=value`, NOMA tab) assessment Select has no visible label. Code: label "Source" | Show the label "Source" on the Select. | Apply |
| F164 | a | `5653:43242` | ChangeElementDialog project KPI table title "KPIs · inherited from linked Initiative" lacks the reference suffix. Code: "KPIs · inherited from linked Initiative · post status updates per KPI" | Add the suffix. | Apply |
| F165 | a | — | FormSection `columns=1` "My Profile" Email default is a real-looking address (`Ahmed.Hassan@` at the NOMA product domain; I638:… TextInput "Email", LTR and RTL) — test data, rule 7. Code: `ahmed.hassan@example.com` | Use `ahmed.hassan@example.com` (an example.com address). | Apply |
| F2 | b | `89:47` | C1-R2 MenuItem RTL `trailingText` (89:47) | If it can hold Arabic, switch to `font/ar/body/md`; if it's Latin only (shortcut, count), keep and say so in the docs. | Apply |
| F3 | b | — | C1-R3 FormulaBuilder RTL `number`, `formulaText` | Keep English styles (formulas are codes) and add the line to its "Changes from the reference" / docs. | Apply |
| F5 | b | — | C1-1, C1-2 3px accent border on the start side (SortableItem, AnalysisListItem) | Bind each side to the matching `borderWidth/*` token. | Apply |
| F6 | b | — | C1-3, D-5 radius 1 (BarListItem `planMarker`, ComparisonBarRow `target` / `actual`) | Add to the C1 exception list as data geometry (no radius token of 1). | Apply |
| F7 | b | — | D-2 BarChart line stroke 1.5 | Add to the C1 exception list (chart art). | Apply |
| F8 | b | — | C3-2, C3-3, C3-4, D-9 default value not first (MenuItem, ProgressSummary, ConfirmDialog, ScoreCard) | Reorder the variant values so the default is first (API stays the same). | Apply |
| F9 | b | `581:820` | C3-5, C3-6 default variant not top-left (NumberInput, Divider) · P5 review (13 Dec): LibraryPicker (581:820) default `state=results` is not top-left (`state=checklist, dir=ltr` is) | Move the default variant to the top-left. | Apply |
| F10 | b | — | C3-7 value order (ProgressBar, CircularProgress, SegmentedProgress, Tabs; batch 6: TableHeaderCell `align=[start,end,center]` → `start, center, end`) | Default first, then ascending (`sm, md, lg`; numbers low → high). | Apply |
| F22 | b | — | C5-1 Flag set without description | Add a description. | Apply |
| F29 | b | — | B-2 Button `outline` label on hover / pressed | Bind the label to `text/onPrimarySubtle` in hover and pressed, same as Mustafa #5. | Apply |
| F72 | b | `1286:1212`, `1286:1223`, `199:359`, `700:996` | Batch 3 (12 Dec; moved to (b) 12 Dec: whether these styles should exist is open since 10 Nov and changes every RTL screen): Arabic text below 14px. The Arabic text styles `font/ar/body/sm` (13), `/xs` (12), `/2xs` (11),… | Set those Arabic styles to 14/20 (one change; every RTL variant updates), then check fixed heights (Tag 24, PeriodChip). | Apply |
| F41 | b | `32:1`, `51:1`, `68:1`, `13:1` | `text.link` (#0081A1) on `bg.page` (#FAFAFA) = **4.32:1**, below 4.5:1 — Link `default` and Button `outline` labels on the page background (4.51:1 only on white; outline hover on `bg.selected` ≈ 3.7:1, see F29). Also the… | Darken `text.link` in Light (e.g. `secondary/900`, as Mustafa #5) so it passes on `bg.page`. | Apply |
| F68 | b | `23:1`, `75:1`, `40:1` | `text.secondary` on `bg.infoSubtle` = **4.23:1** — FileUpload `dragOver` hint (Light). For Mustafa. · wrap-up axe (12 Dec): same pair in the tinted Card text (CardText in `surface=tinted`) and MetricCard `tone=info,… | Bind the dragOver hint to a darker text token (e.g. `text/primary`) or darken `text/secondary` on tinted fills. | Apply |
| F69 | b | `37:1` | `text.inverse` on `entityTag.project` = **4.37:1** — EntityTag "PR" letter (Light and Dark). Decorative (the tag's name is in its label), likely accepted. For Mustafa. | Accept as decorative and record it. | Apply |
| F84 | b | `99:1`, `68:1` | MatrixCell `state=faded` (layer opacity 50%) = **1.99:1** for label and caption (Light). For Mustafa. · wrap-up axe (12 Dec): every tone when faded fails — success 1.99, warning 2.0, error 2.34, accent 2.05, info 2.13, neutral… | Keep faded cells readable: tint the fill only (e.g. 50% on the background) and keep the text colour. | Apply |
| F114 | b | `57:1` | MatrixCell `tone=neutral` (default and selected) label and caption `#666666` on `#CCCCCC` = **3.57:1** at 12px (Light). For Mustafa. | Lighten the neutral fill or darken its text so it reaches 4.5:1. | Apply |
| F96 | b | `32:1` | ChoiceCard `type=tile` selected label `text.infoStrong` on `bg.infoSubtle` = **3.32:1** (Light, 13px). For Mustafa. | Use a darker label token on the tint (e.g. `text.onPrimarySubtle`). | Apply |
| F80 | b | `29:1`, `09:1` | PeriodChip `status=outside` label and date `text.disabled` = **2:1** (Light). It states a fact (period outside the range), so the disabled exemption may not apply. For Mustafa. · P4 axe (13 Dec): EditionTimelineEntry… | Use `text.secondary` for `outside` and keep the dashed border as the signal. | Apply |
| F43 | b | `51:1581` | N-2 IconButton (51:1581) description says "same variants and states as Button"; it has 9 of Button's 13 `variant` values | Correct the text to match the set (9 variants). | Apply |
| F61 | b | `135:333` | N-13 ProgressBar (135:333) RTL labels show Arabic-Indic percentages (`٤٠٪`, 104 labels); our rule is Latin digits for percentages (code is right) | Change the RTL labels to Latin digits (`40%`). | **Moves to Batch 2** — ProgressBar RTL "٤٠٪" → "40%" (104 labels) |
| F62 | b | `135:679` | N-14 SegmentedProgress (135:679) RTL values show Arabic-Indic percentages (22 labels); same rule | Change the RTL values to Latin digits. | **Moves to Batch 2** — SegmentedProgress RTL values → Latin (22) |
| F63 | b | `135:352` | N-16 SegmentedProgress value text (135:352, all 46 variants) binds `text/link` but isn't a link (rule 3) | Bind a non-link token with the same intent (e.g. `text/brand` or `text/primary`) — also fixes its 4.32:1 contrast (F41). | Apply |
| F64 | b | `63:37`, `1356:7`, `1441:1863`, `1516:11` | N-17 AvatarStatus `status=offline` (63:37) fill binds `icon/subtle` (icon tokens are for strokes) · P4 review (13 Dec): TimelineItem rail lines `border/default` and marker dot `icon/info` as fills (1356:7, 9, 10, 20, 22, 23);… | Bind a `bg/*` token with the same value (or add `bg/statusOffline`). | Apply |
| F65 | b | `735:408`, `790:565`, `941:792` | N-26 RatingOption (735:408), ColorSwatch (790:565) and EntityTag (941:792) have no docs container of their own (`rules.md`: one per set) | Add a "· docs" container for each. | Apply |
| F78 | b | `193:419`, `193:447`, `1250:1141`, `1250:1157` | N-32 FactCard RTL `labelAr` default "منشور · الإصدار ٢": version number in Arabic-Indic digits (versions stay Latin) and "·" where Arabic uses "،". Code uses "منشور، الإصدار 2". Batch 6: CardHeader RTL title "تطوير CMMI… | Change the default to "منشور، الإصدار 2" in the RTL variants. | **Split** — Digit part ("٢" → "2") moves to Batch 2. Keep here: "·" → "،" ("منشور، الإصدار 2"). |
| F79 | b | `145:119`, `1403:499`, `1607:1859`, `1608:935` | N-34 No "· docs" container of their own (same kind as F65): CircularProgress, BulletItem, CardText, CardMetaItem, CardDivider, TreeNodeIcon, FactCard, RaciCell · batch 4: StatusTrendDot, CountBadge, NotificationItem,… | Same decision as F65. | Apply |
| F81 | b | `98:91` | BreadcrumbItem (98:91) hover has no underline; code underlines on hover (handoff Breadcrumb, 11 Nov), same as F39 | Add the underline to `type=link, state=hover` (LTR + RTL). | Apply |
| F85 | b | `147:63` | PaginationItem (147:63) outer corners bind `radius/md` (8); the handoff says `radius.sm` (4). Code follows Figma | Update the handoff to `radius.md` (Figma wins). | Apply |
| F88 | b | `103:324`, `103:293` | ButtonGroup (103:324) items are fixed at 80 wide (103:293 …); the handoff says items use Button padding, so code hugs the label (decided 12 Dec from the handoff) | Set the items to hug. | Apply |
| F94 | b | — | ButtonGroup item outer corners bind `radius/xs` (2); the handoff's 12 Nov fix says ButtonGroup corners are `radius.sm` (4). Code uses `radius.sm` | Rebind the outer corners to `radius/sm` (in ButtonGroupItem). | Apply |
| F91 | b | `650:41` | BreakdownItem (650:41) RTL subtitle default "44 سؤالاً" is a count in Western digits (counts are Arabic-Indic). Code sample uses "٤٤ سؤالاً" | Change `subtitleAr` to "٤٤ سؤالاً". | **Drop** — Obsolete: "44 سؤالاً" in Latin is now right. |
| F95 | b | `735:458`, `244:187`, `251:100`, `244:10` | Arabic-Indic digits where the rule says Latin: RatingScale summary "٥/٥" (735:458, a score), FileItem uploading meta "٦٠٪" and ProgressSummary percent "٥٠٪" (244:187, percentages) — same kind as F61 / F62. Batch 7: BarListItem… | Change them to Latin digits. | **Moves to Batch 2** — RatingScale "٥/٥" → "5/5", FileItem "٦٠٪" → "60%", ProgressSummary |
| F97 | b | `63:543` | Avatar (63:543) `size` default is `3xs` (first value, top-left), but its description and the handoff say md 36 is the default. Code defaults to `md` | Move `md` to be the default (first value, top-left). | Apply |
| F103 | b | `92:903` | Menu `selection=single` item 92:903 is a MenuItem restyled by hand with overrides (`bg/unread`, `border/info`, `borderWidth/strong`, `radius/xs`, fixed h40): a highlight drawn outside the MenuItem variants (Medium). Code shows… | Remove the overrides; if a keyboard-highlight look is wanted, add it to MenuItem as a state. | Apply |
| F104 | b | `94:133` | test data — Tabs (94:133) RTL labels "تبويب 5", "تبويب 6" use Latin digits in an Arabic phrase, and `count=7` / `count=8` repeat "Tab 6" / "تبويب 6" for tabs 7 and 8 (rule 7: flagged, not fixed). Code samples use real tab names | Fix the labels ("تبويب ٥" …, "Tab 7", "Tab 8"). | **Split** — Digit part obsolete ("تبويب 5" in Latin is now right). Keep here: `count=7` / `count=8` repeat "Tab 6" → "Tab 7", "Tab 8" (and Arabic). |
| F107 | b | — | ProjectPerformanceCard RTL achievement label "نسبة الإنجاز"; the handoff (8 Dec) says "نسبة التحقيق". Alaa, 12 Dec: keep "نسبة التحقيق" (handoff 8 Dec Arabic pass); code follows it | Change the Figma label to "نسبة التحقيق". | Apply |
| F108 | b | `951:2531`, `951:2535` | test data — PageHeader `type=detail` RTL meta (951:2531–951:2535) shows untranslated English "Process: employeeOnboarding · Core Platform · employee-onboarding" (rule 7: flagged, not fixed) | Translate the RTL meta sample (and use "،"). | Apply |
| F109 | b | `121:2626`, `120:35`, `120:31`, `120:33` | Logo (121:2626) art has 24 unbound solid fills; LogoMark `tone=dark` (120:35) has a raw fill while `default` / `inverse` (120:31, 120:33) bind primitives `color/primary/600`, `color/gray/0`. Brand art; not recorded as an… | Record logo art as a documented exception to C1 / C2 (fixed brand colours) and make the three LogoMark tones consistent (all raw). | Apply |
| F115 | b | `1740:1266`, `28:1`, `76:1`, `97:1` | PillarWheelPoint (1740:1266) value text 12px: Light `text/onPrimary` on `bg/progressSuccess` **2.28:1**, on `bg/progressError` **3.76:1**; Dark `text/primary` on `bg/progressWarning` **1.97:1**. Handoff §18 fixed only Light… | Use `text/primary` on success and warning in both modes and a darker error fill (or dark text). | Apply |
| F116 | b | `1686:1082`, `25:1`, `45:1` | HeatmapCell (1686:1082) count in Dark: `text/primary` on the `chart/level/*` tint (same tint in both modes) is 2.42–4.25:1 at high intensity, 4.45:1 major medium (High). For Mustafa. | Dark-mode text on high tints: `text/onPrimary`-style dark text, or Dark values for `chart/level/*`. | Apply |
| F117 | b | `1386:1859`, `61:1`, `04:1` | RatingDisplay (1386:1859) empty dot fills with `border/default` (a border token as a fill, as F64) and is 1.61:1 Light / 2.04:1 Dark on `bg/surface`; with `showValue` off nothing else shows the scale (Medium) | Bind a fill token that reaches 3:1 (e.g. `bg/progressTrack` darkened) or add a 1px `border/strong` ring. | Apply |
| F118 | b | `31:1` | chart colours below 3:1 on `bg/surface` in Light (UI 1.4.11): `chart/series/3, 5, 6` 2.15–2.31:1 (ChartLegendItem), 9 of 14 StatusLegendItem tones (neutral 1.25, attention 1.44), PillarWheelPoint success / warning dots 2.28 /… | Record an exception: colour is never the only cue (labels, values and the data tables carry it). | Apply |
| F119 | b | `1386:1818`, `1673:779`, `1682:907`, `1681:762` | Latin-only text in `font/ar/*` in RTL — RatingDisplay "0 / 5" (1386:1818…1858), StatusLegendItem percent (1673:779), RadarLabel value (1682:907); rules.md keeps Latin-only text in the English style (F4). Code keeps Poppins… | Switch those text nodes to the English styles in the RTL variants. | Apply |
| F120 | b | `I142:175;58:155`, `1367:77` | ScoreCard RTL level Badge "L 4" becomes "م ٤" (I142:175;58:155 and 2 more). Levels are codes, so Latin with U+200F (digits rule). Code shows "L 4" (Medium) · P3 review (13 Dec): RoadmapChart RTL goal codes "G1" become "ه١"… | Use "L 4" in the RTL variants. | **Split** — Digit part moves to Batch 2. Keep here: the level code letter "م" → "L" ("L 4", with U+200F). |
| F66 | b | — | FileUpload has no focus state in Figma; code shows the focus ring on the zone (keyboard users open the file dialog from it) | Add `state=focus` (focus/ring) to FileUpload. | Apply |
| F67 | b | — | Badge `selectable` `state=selected` has no check icon in Figma; handoff §7 decided selected chips show `check` (code does) | Show the leading `check` icon in the selected variants (LTR + RTL). | Apply |
| F32 | b | — | T-1 Tag remove icon contrast | Bind the remove icon to a darker icon token that reaches 3:1 on `bg/infoSubtle`. Change it in Tag (237:272); every Tag updates. | Apply |
| F39 | b | — | Link hover has no underline in Figma; code underlines on hover (handoff §5, 11 Nov — kept) | Add the underline to Link `state=hover` (both variants, LTR + RTL). | Apply |
| F40 | b | — | NumberInput RTL variants show the value in Arabic-Indic digits (١); number inputs keep Western digits (handoff §7/§8) | Change `valueAr` in the RTL variants to Western digits (1). | **Moves to Batch 2** — NumberInput RTL "١" → "1" |
| F129 | b | `1690:243`, `1403:44`, `1739:1974`, `1742:1967` | SummaryPanel (1690:243) "· docs" container has no "Code:" line, the front-end handoff part of rule 5 (other P1–P2 docs containers have one) (Medium) · P3 + P4 review (13 Dec): no Code line in 7 P3 containers (StrategySummary… | Add the Code line (`<SummaryPanel title description value visual footer />`, handoff §17). | Apply |
| F130 | b | `95:1` | QuestionItem number "Q1" `text/infoSubtle` on `bg/surface` = **2.95:1** at 14px (Light). Same token as Mustafa #3 (StatCard info). For Mustafa. | Use `text/infoStrong` (or `text/link`) for the number. | Apply |
| F131 | b | `771:4611`, `147:94` | ListTemplate `case=history` RTL (771:4611) shows the Pagination page numbers "1 2 3 … 12" in Latin digits, but the Pagination component's own RTL variant (147:94) uses Arabic-Indic ("١ ٢ ٣ … ١٢"); code follows the component.… | Use the Pagination component's RTL variant (Arabic-Indic page numbers) in the RTL template. | **Drop** — Obsolete: the template's Latin page numbers are now right; the Pagination component itself goes Latin in Batch 2. |
| F137 | b | `1356:53`, `1607:236`, `1607:1859`, `1757:1555` | rule 5 RTL — the composed ActivityFeed example exists only in LTR (1356:53); the CoverageGrid and EditionTimeline docs previews hold only `dir=ltr` instances (1607:236, 1607:1859) (Medium) · P5 review (13 Dec): GanttChart docs… | Add the RTL (and Dark) previews. | Apply |
| F138 | b | `643:12`, `1658:309`, `1106:27853` | 7 P3 pattern docs containers use Overview / Cases / table / Composition / Rules instead of the order in rules.md (Overview → Changes from the reference → Anatomy → Properties → Do / Don't → Preview). ResultSummary (643:12)… | Rework StrategySummary, VisionRoof, GoalColumn, LevelLabel, StrategyHouse, RoadmapChart and ProgressTreeItem docs to the rules.md order. | Apply |
| F139 | b | `١٠:٣٤`, `1403:518`, `1673:1140`, `1673:1230` | TimelineItem's docs (1403:518) say "24-hour time, Western digits in both languages"; AIInsightsPanel meta (1673:1140, 1673:1230) shows "9:10 ص" in Latin. TimelineItem RTL "١٠:٤٢" (1356:18) is right. Code: Arabic-Indic times in RTL | Fix the TimelineItem docs line and the AIInsightsPanel RTL meta ("٩:١٠ ص"). | **Drop** — Obsolete: times of day are now Latin. AIInsightsPanel "٩:١٠ ص" → "9:10 ص" moves to Batch 2; TimelineItem's Figma docs line ("24-hour, Latin") is already right. |
| F148 | b | `I638:186;373:397;638:236;71:1310`, `638:238;71:1310`, `638:238`, `I639:352;638:186;638:236;71:1310` | FormSection / FormPage RTL date values show Latin "02-02-2026" / "02-03-2026" (I638:186;373:397;638:236;71:1310, …;638:238;71:1310; FormPage I639:352;638:186;638:236;71:1310 / 638:238). Code: the date field pattern shows "٠٢ /… | Override the RTL date values in Arabic-Indic and use "dd / mm / yyyy" with an end "Choose date" IconButton. | **Drop** — Obsolete: date inputs show Latin; FormSection already shows Latin dates. "dd / mm / yyyy" + the end "Choose date" IconButton stay as a TextInput pattern fix. |
| F155 | b | `1140:16504`, `1142:21728`, `1141:23774` | FormSection / Panel number Badges in RTL show "1"–"10"; TableField count Badges show Latin "3", "+1" in ChangeElementDialog RTL (1140:16504, 21950, 26341, 30775; 1142:21728; 1141:23774, 24923). Code: Arabic-Indic for both | Override the RTL number and count Badges in Arabic-Indic. | **Drop** — Obsolete: section numbers are now Latin, which is what Figma shows. |

**Added 13 Dec (from Batch 2 Tier 1, Alaa):**

| F | Grp | Node(s) | Before | After | Status |
|---|---|---|---|---|---|
| new | a | `75:482`, `I73:1155;71:1598` | TextInput · docs RTL phone example stores the groups reversed: shows "456 123 0955" (the component shows "0955 123 456"). Test data, already wrong before Batch 2. | "0955 123 456", same as the component | ✅ Done (stop 1) |
| new | a | `I157:745;71:1142`, `I157:718;71:1142`, `I157:732;71:1142` | TextInput · docs date fields show "16-02-2026" style | Agreed format "dd / mm / yyyy": "16 / 02 / 2026", "31 / 03 / 2026", "01 / 01 / 2026" | ✅ Done (stop 1) |

F120 decided (Alaa, 13 Dec): **A**, "‏L 4" — apply in Batch 3.

**Added 13 Dec (from Batch 2 Tier 3, Alaa):**

| F | Grp | Node(s) | Before | After | Status |
|---|---|---|---|---|---|
| new | a | List RTL variant `I1244:29037…` cells `…1244:29064/65/74/75/84/85/94/95/104/105/114/115;171:60` | Date cells "10 / 10 / 2026" wrap to 2 lines (since Latin digits) | Widen the date column so the date fits on one line, LTR and RTL; keep the format | ✅ Done (stop 2): date columns 120 → 124 / 128, width taken from the widest column; 0 dates wrap |
| new | a | ChangePackage `…;1157:3676` in `I1161:12677`, `I1161:15636`, `I1161:17906`, `I1161:20389`, `I1161:22753`, `I1162:27588`, `I1162:29689`, `I1178:16954`, `I1178:28500`, `I1178:33652`, `I1178:36155`, `I1178:38656` | Goal line "رفع الرضا إلى 90% بحلول 2028 من خلال الت…" wraps to 2 lines | Reference ("Edit Startegy" page, e.g. `5660:5010`, `5891:4985`) shows the same sentence on 2 lines, no ellipsis (auto height) | **Accept as is** — no change |
| new | — | Detail RoadmapChart "G3. Increase customer satisfaction to 90…" (4×), StrategyAnalysis GanttChart G-02 / P-02 / P-04 / P-06 / P-10 labels, "Satisfaction is 71 / 73 …" sentences (EN + AR `I1600:93366…1584:18614`) | Cut off with ellipsis (before Batch 2 too) | **Record only, as designed:** full text in a tooltip in code. No Figma change. | Record |

### Value order to drag in Figma (F8, F10, F97, F171) — for Alaa

The Plugin API cannot reorder variant values. Defaults are already first in the panel's top-left position. Drag the values in each set's Properties panel to this order:

- [ ] **MenuItem** (89:322) · `size`: sm, md
- [ ] **ProgressSummary** (244:193) · `layout`: summary, question
- [ ] **ConfirmDialog** (199:433) · `tone`: neutral, success, warning, error
- [ ] **ScoreCard** (142:237) · `tone`: success, neutral, error
- [ ] **Avatar** (63:543) · `size`: md, 3xs, 2xs, xs, sm, lg, xl, 2xl, 3xl
- [ ] **ProgressBar** (135:333) · `value`: 0, 10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90, 100
- [ ] **CircularProgress** (135:917) · `size`: sm, md, lg
- [ ] **Tabs** (94:133) · `count`: 4, 2, 3, 5, 6, 7, 8
- [ ] **TableHeaderCell** (170:247) · `align`: start, center, end
- [ ] **FileUpload** (154:41) · `state`: default, focus, dragOver, error (F171, added 14 Dec)
- SegmentedProgress (135:679) · `count`: 10, 5 — already default first; no change.

---

## Batch 4 — one sidebar design (#15)

**Decision** (Mustafa 9 Dec, confirmed 13 Dec; Alaa 9 Dec): one sidebar design for every product, the **Insights** design; Strategy keeps its own items and uses the **newer items** (workspace switcher, sections).

**What the Sidebar set (108:214) holds today** — 12 variants, `product × isCollapsed × dir`:

| product | Design | Items |
|---|---|---|
| `insights` (108:18) | Insights: logo header · flat nav + 1 titled section · footer name + role · collapse button | Dashboard · Assessment Models · Pillar Library · My Assessments (3) · History · Lists · *Configuration:* Score Scales · Level Scales · Settings |
| `strategy` (115:582) | Same Insights design | Strategies · Reports · KPI Library · Workshops ▸ My Workshops (2) · Workshop History · My Projects · Lists · Audit log · *Configurations:* Roles and Permissions · Users |
| `strategyWorkspace` (1198:886) | Different: logo + "Strategy" product label · workspace switcher card · 4 titled sections · footer license + help + avatar user · 986 tall | Workspace switcher (Ministry of Sport / Executive) · *Command Center:* Home · My Work · Strategy · *Strategy:* Strategies · Workshops · Approval Inbox (3) · *Capabilities:* Enablers · Gaps & Recommendations · KPI Library · *System:* Notifications (12) · Admin · License · Organization + AI · Help & Documentation · user Sarah Chen / Strategist |

**Which templates use which** (slot-aware, every variant):

| Sidebar | Templates (instances) | Total |
|---|---|---|
| `insights` | Builder 28 · Dashboard 8 · Result 10 · Settings 10 · TakeAssessment 20 · List 24 · Library 26 | 126 — **no change** |
| `strategy` | List 40 · Detail 76 · RecordForm 16 · Wizard 34 · ChangePackage 50 · StrategyAnalysis 50 · StrategyCampus 2 | **268 — swap** |
| `strategyWorkspace` | List 2 · AnalyticsDashboard 10 · ProjectWorkspace 22 | **34 — follow the restyle** |
| none | SignIn 4 · StrategyHouse 2 (no shell, by design) | — |

**Exact change**
1. **Restyle `product=strategyWorkspace`** (4 variants: LTR/RTL × expanded/collapsed) to the Insights design, keeping the newer Strategy items:
   - Header: logo only (remove the "Strategy" product label), 83 high like Insights.
   - **Keep the workspace switcher** (newer items) as the first nav block, using Insights spacing (`space/sm` inline).
   - Nav: the 4 titled sections in Insights styling (same `sectionTitle`, SidebarItem level 1/2, `space/2xs` gaps, `space/xl` between groups).
   - Footer: Insights footer (name + role, `border/inverse` top). License and Help & Documentation: **A (recommended)** move into the System section as SidebarItems; **B** drop them.
   - Collapse button and widths unchanged (256 / 68).
2. **Swap the 268 `product=strategy` instances** in the 7 Strategy templates to `product=strategyWorkspace`, then set the selected item per template (the old selected item doesn't carry over because the layer names differ): "Strategies" in all 7 by default; the exact item per template variant is listed at apply time.
3. Then **A (recommended):** rename `strategyWorkspace` → `strategy` and delete the old `strategy` variants (deleting needs its own OK); **B:** keep both and mark the old one deprecated.

**Open (for Alaa, not blocking):** the newest Strategy reference (Campus, 7784:32477) shows yet another item list: workspace switcher "WORKSPACE · PlanA Dev"; Executive · Home · *Strategy:* Strategies · Programs · My Projects · Workshops ▸ My Workshops · Workshop History · Capabilities · KPI Library · *Workflow:* Workflow Manager · binding-definitions · Handler Capabilities · Component Catalog · My Tasks · *System:* Audit Logs · Notifications (4) · *Configuration:* Lists · Roles & Permissions · Users; footer "Nulyne Strategy v1.0 · © 2026 | All rights reserved". Which list is current — the `strategyWorkspace` one or this one? Items are business content (#15: "defined with the business"); the design is the same either way. To add to open questions under Alaa when the docs are updated.

### Later, code and docs for Batch 4
- Sandbox `Sidebar`: `product` union after step 3; restyle the workspace variant; Strategy screens use it.
- Registry Sidebar section; handoff Sidebar section (handoff-corrections); `open-questions.md` #15 closed with the item-list question added under Alaa.

---

## Batch 5 — Strategy Campus + Strategy Timeline (#14, #24): compare only

Reference: Strategy file, page "Strategy Campus", frame "Strategy Campus · Option A · 1728" (in node 7784:32477). Ours: `StrategyCampusTemplate` (1751:4664), `case=default, dir=ltr`. Compared: structure, every text string (156 unique in the reference vs 141 in ours; the difference is all sidebar items), and text positions in the Pillar health and Gaps blocks.

**Result: matches.** Same blocks in the same order: TopBar ("Strategy Campus" / "NuLyne Strategy Management", notifications 4, user Morhaf Alwassouf · Blueprint Super Admin), PageHeader ("Department Strategy · HR Department · Version 3.2 · From vision to results", "Package history"), VisionRoof, Assessment result (maturity cards Builder → Leader, "2 levels to the target", Pillar health wheel with 8 pillars and the same values, legend "On track ≥ 70% · At risk 50–69% · Off track < 50%"), Strategy timeline (2023 → 2027 with quarters, Today · Nov 22, 2026, 8 goals and 10 initiatives with the same values, Performance "KPIs achieved by year", Gaps and recommendations, "Goal 1 of 8 · ordered by risk", "Previous / Next goal", "Showing 8 of 32 goals and 10 of 20 initiatives, by start date", "View full roadmap"). Copy is word for word.

Differences found:
| # | Where | Reference | Ours | Real? |
|---|---|---|---|---|
| 1 | Sidebar | Workspace switcher + the newer item list + version footer | `product=strategy` items, user footer | **Yes → handled in Batch 4** (and its open item-list question) |
| 2 | TopBar height | 80 | 76 (TopBar component) | No: our component size; not a Campus change |
| 3 | Vertical rhythm | Pillar health block 31 px shorter; goal rows in Gaps 73 px apart (ours 65) | DS spacing tokens | No: spacing from our DS components (rule 6); same layout |
| 4 | Vision text | Manual line break after "public services" | Wraps by width | No: same text |

**Batch 5 closes with no Figma change** for the Campus content and timeline. Only the sidebar (row 1) changes, through Batch 4. Strategy House is out of scope (approved as is). Not checked here: the RTL variant against the reference (the reference has no RTL frame).

---

## Appendix — scan script (read-only)

Slot-aware scan used for Batch 1 and 2 counts. `findAll` skips SLOT content, so it walks `children` by hand. Replace `__PAGES__` with page ids; run in `use_figma` (read-only). Returns digit layers, token bindings and two sample node ids per set.

```js
const PAGES = __PAGES__;
const vars = await figma.variables.getLocalVariablesAsync();
const watch = {}; for (const v of vars) if (['border/input','text/subtle','statCard/infoLabel','statCard/infoValue'].includes(v.name)) watch[v.id] = v.name;
const AR = /[٠-٩٪٫٬]/;
const lines = [];
for (const pid of PAGES) {
  const page = await figma.getNodeByIdAsync(pid); await page.loadAsync();
  const sets = {};
  for (const top of page.children) {
    const key = top.name + ' [' + top.id + ']';
    const g = (sets[key] ??= { digits: 0, slot: 0, variants: new Set(), tok: {}, samples: [], own: 0 });
    function walk(n, vname, inSlot) {
      if (n.type === 'TEXT') { let s = ''; try { s = n.characters; } catch {} if (AR.test(s)) { g.digits++; if (inSlot) g.slot++; if (!n.id.includes(';')) g.own++; if (vname) g.variants.add(vname); if (g.samples.length < 2) g.samples.push(n.id.split(';').slice(-1)[0] + (n.id.includes(';') ? '(inst)' : '') + ' "' + s.replace(/\n/g, ' ').slice(0, 30) + '"'); } }
      const b = n.boundVariables; if (b) for (const nm of new Set([...(b.fills || []), ...(b.strokes || [])].map(a => watch[a.id]).filter(Boolean))) g.tok[nm] = (g.tok[nm] || 0) + 1;
      if ('children' in n) for (const c of n.children) walk(c, vname, inSlot || n.type === 'SLOT');
    }
    if (top.type === 'COMPONENT_SET') for (const v of top.children) walk(v, v.name, false); else walk(top, null, false);
  }
  const tot = Object.values(sets).reduce((a, g) => a + g.digits, 0);
  const tokTot = {}; for (const g of Object.values(sets)) for (const [k, v] of Object.entries(g.tok)) tokTot[k] = (tokTot[k] || 0) + v;
  lines.push(`## ${page.name} [${page.id}] · digits ${tot} · tokens ${JSON.stringify(tokTot)}`);
  for (const [k, g] of Object.entries(sets)) if (g.digits || Object.keys(g.tok).length) lines.push(`- ${k}: ${g.digits} (own ${g.own}, slots ${g.slot}, variants ${g.variants.size})${Object.keys(g.tok).length ? ' · ' + JSON.stringify(g.tok) : ''}${g.samples.length ? ' · ' + g.samples.join(' | ') : ''}`);
}
return lines.join('\n');
```
