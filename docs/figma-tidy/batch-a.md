# Figma tidy-up, batch (a): items 1–3 — old → new

**Status: done 15 Dec** (approved by Alaa, with both extras).
- **Saved version:** "Before docs tidy-up (a)" (`2433099201386756390`).
- **Edits:** 61 fragments in 57 text nodes, none skipped; text styles kept.
- **Changelog:** line under v0.6 › Changed (2133:2).
- **Screenshots:** before / after of Card › Changes, Panel › Overview, Button › Properties and Modal › Anatomy.
- **Left as is:** the date field's `format="DD-MM-YYYY"` code example; it's on the front-end meeting list.

**Drift scan after the writes:**
- Digits and the date format: 0 left.
- Card-rule shadows: 0 left. The remaining "shadow" mentions are overlays, drag state, TopBar, the segmented Tab and reference cells.
- New, not in this batch: Page header & footer 858:53137 "Delete = Button dangerOutline (new)"; ListCard 1403:883 "no border" (tinted ListCard now has a border); Toast 1606:216 "elevation/md" (no such style; code uses elevation/3).

Read on 15 Dec from the DS file (cx-team seat, read-only). Each row changes one text node, replacing only the quoted fragment; the rest of the node stays as it is. Text inside instances isn't touched.

**When approved:**
1. Save a Figma version, "Before docs tidy-up (a)".
2. Write the rows.
3. Take before and after screenshots of each container.
4. Add a Changelog line under v0.6: "15 Dec — docs tidy-up (a): card rule, digits and date format, danger → error in docs text."

**Scope:**
- **Item 1** (replaces F175): 28 nodes in 10 containers. DataPanel, the 11th, needs no change.
- **Item 2:** 12 digit nodes + 4 date nodes (Table 172:132 has both).
- **Item 3:** 13 `danger` nodes in Button and Modal.

That's **57 nodes in 23 containers**.

## Item 1 — card rule (1px inside border, no shadow; 14 Dec)

| Node | Container › section | Old | New |
|---|---|---|---|
| 194:202 | Card › Overview | "Card is the container (border, shadow, radius, state, dir)" | "Card is the container (1px border, radius, state, dir; no shadow)" |
| 194:217 | Card › Changes (Area) | "Border / shadow" | "Border" |
| 194:221 | Card › Changes (NuLyne v1) | "border.accentSubtle · elevation/card (both new)" | "1px border.accentSubtle (inside), no shadow" |
| 194:223 | Card › Changes (Why) | "Exact match (Alaa, 12 Nov)." | "Border as Insights (Alaa, 12 Nov); shadow removed by the card rule (14 Dec)." |
| 194:402 | Card › Anatomy | "Card: bg.surface, border.accentSubtle, radius.md, elevation/card · slot" | "Card: bg.surface, 1px border.accentSubtle (inside), radius.md, no shadow · slot" |
| 1093:826 | Card › Update 29 Nov | "bg.unread + 1px border.info, shadow elevation/card —" | "bg.unread + 1px border.info, no shadow —" |
| 252:240 | Activity & RACI › Anatomy | "MetricCard: elevation/card, padding space.md" | "MetricCard: 1px border.subtle (tinted: border.<tone>Subtle), no shadow, padding space.md" |
| 252:240 | (same node) | "warning / success = bg.<tone>Subtle, no border." | "warning / success = bg.<tone>Subtle + border.<tone>Subtle (14 Dec)." |
| 2017:329 | Activity & RACI › FactCard · covered here | "(bg.<tone>Subtle, no border)" | "(bg.<tone>Subtle + border.<tone>Subtle)" |
| 408:2094 | Panel › Overview | "Panel vs Card: both are white, radius.md and elevation/card. A Card is one record in a set (an <article> with the accent border, repeated in a CardGrid, can be clickable as a whole). A Panel is one section of the page (a <section> with no border, never repeated as an item, never clickable). If there could be a list of them, it is a Card." | "Panel vs Card: the difference is role, not border. Both are white, radius.md, with a 1px border and no shadow (14 Dec). A Card is one record in a repeated set (an <article> in a CardGrid, can be clickable as a whole). A Panel is one section of the page (a <section>, never repeated as an item, never clickable). If there could be a list of them, it is a Card." |
| 408:2120 | Panel › Changes (Area) | "Shadow" | "Shadow / border" |
| 408:2124 | Panel › Changes (NuLyne v1) | "elevation/card (0 6 16, black 5%)" | "No shadow; 1px border.subtle (inside)" |
| 408:2126 | Panel › Changes (Why) | "Nearest existing style; the 2px spread is not visible." | "Card rule (14 Dec): every card and panel has a 1px border and no shadow." |
| 408:2179 | Panel › Anatomy | "container: bg.surface, radius.md, elevation/card, padding" | "container: bg.surface, 1px border.subtle, radius.md, no shadow, padding" |
| 408:2307 | Panel › Don't | "A second white box with a shadow adds a layer without meaning" | "A second bordered box adds a layer without meaning" |
| 878:157 | DetailSection › Anatomy | "padding space.lg, radius.md, elevation/card" | "padding space.lg, radius.md, 1px border.subtle, no shadow" |
| 1239:5934 | FilterBar › layout=labelled | "bg.surface, radius.md, elevation/card, padding space.md" | "bg.surface, 1px border.subtle, radius.md, no shadow, padding space.md" |
| 643:59 | ResultSummary › Anatomy | "gap space.xs, elevation/card" | "gap space.xs, 1px border.subtle, no shadow" |
| 470:8 | StructureTree › Overview | "Styled like Panel compact: bg.surface, radius.md, padding / gap space.md, elevation/card." | "Styled like Panel compact: bg.surface, 1px border.subtle, radius.md, padding / gap space.md, no shadow." |
| 477:343 | NodeEditor › Overview | "outer corners radius.md, one elevation/card shadow." | "outer corners radius.md, no shadow." |
| 477:385 | NodeEditor › Anatomy | "Cards: padding space.lg, border.subtle, radius.md outer corners, elevation/card" | "Cards: padding space.lg, 1px border.subtle, radius.md outer corners, no shadow" |
| 145:147 | Data display › Changes (Area) | "Card shadow" | "Card shadow / border" |
| 145:151 | Data display › Changes (NuLyne v1) | "elevation/2" | "No shadow; 1px border.subtle (inside)" |
| 145:153 | Data display › Changes (Why) | "Nearest elevation token." | "Card rule (14 Dec)." |
| 145:321 | Data display › Anatomy (StatCard 1) | "bg.surface, radius.md, padding space.md, elevation/2" | "bg.surface, 1px border.subtle, radius.md, padding space.md, no shadow" |
| 2017:454 | Data display › StatCard · covered here | "padding space.md, elevation/2." | "padding space.md, 1px border.subtle, no shadow." |
| 2017:472 | Data display › ChartCard · covered here | "padding space.md, elevation/2." | "padding space.md, 1px border.subtle, no shadow." |
| 240:60 | Page header & footer › Overview | "(bg.surface, radius.md, padding space.lg, elevation/card)" | "(bg.surface, 1px border.subtle, radius.md, padding space.lg, no shadow)" |
| 240:168 | Page header & footer › Anatomy | "card (bg.surface, radius.md, padding space.lg, elevation/card)" | "card (bg.surface, 1px border.subtle, radius.md, padding space.lg, no shadow)" |

**Not changed (on purpose):**
- **Reference-column cells:** they describe Insights, not NuLyne — DataPanel 413:3797, DetailSection 878:295, Table 172:229. Their NuLyne cells ("Panel compact" / "Panel comfortable") follow Panel, so they're already right.
- **Shadows that stay:** overlays, drag state, TopBar and the segmented Tab — Select, Sortable list, Toast, Top bar, Notifications, Tabs and Modal.

## Item 2 — digits (#23: Latin 0–9) and date format ("dd / mm / yyyy")

| Node | Container › section | Old | New |
|---|---|---|---|
| 157:660 | TextInput › Pattern · Date field | "RTL: Arabic digits (16-02-2026)" | "RTL: Latin digits (16 / 02 / 2026)" |
| 210:800 | Textarea › Overview | "Arabic digits." | "Latin digits." |
| 248:947 | NumberInput › Overview | "Arabic digits." | "Latin digits." |
| 137:98 | Progress › Changes | "Arabic digits and %" | "Latin digits and %" |
| 1464:8617 | Result parts › Changes | "(Arabic-Indic in RTL)" | "(Latin digits in both directions)" |
| 172:132 | Table › Overview | "Arabic digits." | "Latin digits." |
| 172:132 | (same node) | "dates DD/MM/YYYY (\"09/02/2025\")" | "dates dd / mm / yyyy (\"09 / 02 / 2025\")" |
| 194:203 | Card › Overview | "Arabic digits." | "Latin digits." |
| 252:37 | Activity & RACI › Overview | "Arabic digits." | "Latin digits." |
| 1739:2004 | VisionRoof › table | "RTL: Arabic-Indic digits, arrow ←" | "RTL: Latin digits, arrow ←" |
| 1463:272 | AIInsightsPanel › Rules | "Arabic: percentages stay Western digits; counts and list numbers use Arabic-Indic." | "Arabic: all numbers use Latin digits (0–9): percentages, counts and list numbers." |
| 1728:4517 | GanttRow › Do / Don't | "Arabic month names and Arabic-Indic digits." | "Arabic month names and Latin digits." |
| 1728:1945 | HeatmapCell › table | "Counts use Arabic-Indic digits in RTL." | "Counts use Latin digits in both directions." |
| 172:231 | Table › Changes (NuLyne v1) | "DD/MM/YYYY" | "dd / mm / yyyy" |
| 194:302 | Card › Changes (NuLyne v1) | "28/01/2026 – 28/02/2026" | "28 / 01 / 2026 – 28 / 02 / 2026" |
| 194:304 | Card › Changes (Why) | "DD/MM/YYYY rule (Alaa, 12 Nov)." | "dd / mm / yyyy rule (Alaa, 12 Nov; spacing 13 Dec)." |
| 413:3771 | DataPanel › Overview | "DD/MM/YYYY dates" | "dd / mm / yyyy dates" |

**Check before writing:** TextInput 157:660 also has a code line `<TextInput type="date-text" format="DD-MM-YYYY" />`. That's a code example; leave it, or change it to `format="dd / mm / yyyy"`? My recommendation is to leave it: it's an API value for front-end, and the date-field API is on the front-end meeting list.

## Item 3 — `danger` → `error` (§19.4)

| Node | Container › section | Old | New |
|---|---|---|---|
| 211:759 | Button › Overview (variant table) | "danger" | "error" |
| 211:775 | Button › Overview (rules) | "Button danger only inside ConfirmDialog" | "Button error only inside ConfirmDialog" |
| 211:1226 | Button › Changes | "Button danger:" | "Button error:" |
| 211:1235 | Button › Changes | "(use danger in ConfirmDialog)" | "(use error in ConfirmDialog)" |
| 80:667 | Button › Properties | "· danger ·" | "· error ·" |
| 211:782 | Button › Do | "Use danger only for the action that destroys data" | "Use error only for the action that destroys data" |
| 211:788 | Button › Don't | "Don't use danger for a normal action" | "Don't use error for a normal action" |
| 200:263 | Modal › Overview | "intent=destructive uses Button danger" | "intent=destructive uses Button error" |
| 200:264 | Modal › Overview (rules) | "with Button danger" | "with Button error" |
| 200:300 | Modal › Changes | "Button danger (new:" | "Button error (new:" |
| 200:424 | Modal › Anatomy | "primary or danger" | "primary or error" |
| 200:513 | Modal › Do | "use a red danger button" | "use a red error button" |
| 2017:442 | Modal › ConfirmDialog · covered here | "uses Button danger." | "uses Button error." |

**Held (front-end's call, F178):** Button's Properties `disabled` → `isDisabled`, and Card's `<Card.Header>` → `<CardHeader>`. Both are left in Figma as they are; the drift check warns.

## Found while reading — outside the approved scope (your call)
1. **Page header & footer 240:60** says "Delete = Button dangerOutline". The variant is `errorOutline`. Change it with item 3?
2. **Modal 200:263** quotes "MISSION / M1 · Distinguished Sports Journeys" (client strategy text). Batch A's rule keeps it off the public site, so the docs drift check would fail on it. Replace it with "Distinguished Service Journeys", as in code?
