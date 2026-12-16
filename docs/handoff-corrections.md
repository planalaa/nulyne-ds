# Corrections to the front-end handoff (`docs/source/frontend-handoff.md`)

The handoff lives in the claude.ai Project (Alaa keeps it). These are places where the built DS and the Strategy reference show the handoff text is wrong or incomplete. Apply them in the next handoff update; code already follows the corrected version.

| # | Handoff says | Correct | Why | Recorded |
|---|---|---|---|---|
| 1 | §7 Scale editors (l.1015): remove button `aria-label` "Remove value" | "Remove {row}", e.g. "Remove Initial" | The handoff accessibility pattern: each remove button names its row, so a list of them is not "Remove value" ×5 | 13 Dec (Alaa) |
| 2 | §9 ChangeElementDialog (l.1669): "Reviewer's request" (straight apostrophe) | "Reviewer’s request" (typographic apostrophe ’) | The Strategy reference and the DS use ’ | 13 Dec (Alaa) |
| 3 | §7 RecordForm (l.1189): Team Members columns "Member · Role · remove" | Member · Role · Department · remove | The Strategy reference (Add · Project strategy element, 5653:43242) has the Department column | 13 Dec (Strategy reference check) |
| 4 | §12 (l.2053): example `meta` address for Yusuf Al-Hamdan at a real ministry domain | `yusuf.alhamdan@example.com` | Test data must not look like a real person's address; the local copy was rewritten on 13 Dec (`docs/history-rewrite.md`) | 13 Dec (step 10) |
| 5 | §7 LibraryItem (l.1975): `description?` placeholder `name@` at a `.gov` domain | `name@example.com` | Same reason; `.gov` is a real top-level domain | 13 Dec (step 10) |
| 6 | Pagination (12 Nov fix): PaginationItem outer corners `radius.sm` (4) | `radius.md` (8) | Figma binds `radius/md` and code follows Figma; Figma wins (audit F85) | 13 Dec (Batch 3) |
| 7 | Digits everywhere: §3 / §7 / §8 / §9 / §12 / §17 / §18 (Arabic-Indic counts, dates "١٠:٣٤ ص", ordinals "١. ٢.", roadmap "ه١.", quarters "ر٣", "٪", "٫"; date inputs `ar-u-nu-arab`) | Latin 0–9 for every number in Arabic and English UI ("10:34 ص", "1. 2.", "ر3 2026", "60%", "3.8"); `Intl` with `nu-latn`; inputs accept typed Arabic-Indic | Mustafa #23 (13 Dec) | 14 Dec (code sync) |
| 8 | CountBadge (Alaa 12 Dec): Latin in the badge, Arabic-Indic count in the bell's accessible name | Latin in both | Follows #23 | 14 Dec |
| 9 | §7 tokens: `border/input` #D9D9D9, `text/subtle` #6C7B90, StatCard info `text/infoSubtle` / `text/infoStrong` | `border/input` gray/400 (Dark primary/400), `text/subtle` primary/500 (Dark primary/300), StatCard info label `text/secondary`, value `text/info` | Mustafa #1–3 (13 Dec) | 14 Dec |
| 10 | Level and goal codes in Arabic: "م ٤", "ه١" | "‏L 4", "‏G1" (codes stay Latin, U+200F first) | F120 (13 Dec) | 14 Dec |
| 11 | Button `outline` label on hover / pressed: `text.link` | `text.onPrimarySubtle` (as #5 secondary) | F29 (13 Dec) | 14 Dec |
| 12 | Selected start bars (SortableItem, AnalysisListItem): 3px | `borderWidth.accent` (4) | F5 (13 Dec) | 14 Dec |
| 13 | SegmentedProgress value: `text.link` | `text.primary` (not a link) | F63 (13 Dec) | 14 Dec |
| 14 | Card surfaces (§5 Card, §7 Panel / DataPanel / FilterBar / StatRow cards, §14–§18 dashboard cards): `elevation/card` or `elevation/2` shadow | **No shadow, 1px inside border** `border.subtle` (Card keeps `border.accentSubtle`): Card, StatCard, ChartCard, Panel (+ DataPanel, DetailSection, FormSection), StructureTree, NodeEditor, SummaryPanel, ResultSummary, MetricCard, FilterBar labelled, PageHeader card, ProgressSummary | Card decision 2B (Alaa, 14 Dec); S1 | 14 Dec |
| 15 | Tinted cards: fill only, no border | 1px border matching the fill: `bg.<tone>Subtle` → `border.<tone>Subtle` (success, error, warning, accent, info, brand); `bg.surfaceSunken` → `border.subtle` — ListCard, MetricCard tinted, Card tinted, FeedbackNote (+ response), MaturityStateCard, FactCard, StrategySummary current / future | Card decision 2B; 4 new tokens `border/successSubtle`, `errorSubtle`, `warningSubtle`, `brandSubtle` (names to confirm with front-end) | 14 Dec |
| 16 | StrategySummary pillars 2px border; EmptyState `bordered` 2px dashed | 1px (pillars 1px dashed `border.accent`, EmptyState 1px dashed `border.subtle`; Figma dash 6 / 4) | Card decision 2B | 14 Dec |
| 17 | Overlays and drag state | **Unchanged:** menus, popovers, Select popup, Modal, Drawer, Toast, NotificationPanel, SortableItem `dragging`, TopBar header, segmented Tab keep their shadows | Card rule covers cards only | 14 Dec |
| 18 | Icon stroke (l.80): "keep Lucide's default scaling …, or `absoluteStrokeWidth` (always 2px)?" | **1px at every size**, from `icon/strokeWidth` (`--nl-icon-stroke-width`). Lucide: `strokeWidth` from the token + `absoluteStrokeWidth`; add `nonScalingStroke` when CSS sets the size | Review comments (Mohamed) | 16 Dec (Alaa) |
| 19 | RatingOption (l.934): tile 48, `radius.md`; selected `bg.accentSubtle` + `border.accent` + `text.accent` | One segment of a joined row: value + label on one line, 48 high, 1px `border.default` divider on the start side; selected `bg.primary` + `text.onPrimary`. Same API and keyboard | Review comments (Mohamed) | 16 Dec (Alaa) |
| 20 | TableField (l.1075): Button outline sm | Button outline **md** | Review comments (Mohamed) | 16 Dec (Alaa) |
| 21 | Change list item (l.1612): type Badge "Add success · Edit info · Delete error" | Labels **Added · Edited · Deleted** (AR مُضاف · مُعدَّل · محذوف), same tones; values stay `add`, `edit`, `delete` | Review comments (Mohamed) | 16 Dec (Alaa) |

Sample addresses in code were changed the same way: ChangeElementDialog team (`ahmed.khalil@`, `sarah.binsaud@`), DataPanel rows (`hana@`, `omar@`, `lina@`, `sami@`), FormSection (`ahmed.hassan@`) — all `@example.com`.
