# Open questions

## Mustafa (review page "Review · v0.6", FigJam section 9)
- **A · Accessibility (one question, all contrast findings below):** #26 Contrast pack (replaces the separate #1 `border/input`, #2 `text/subtle`, #3 StatCard info items; they are folded in).
- **B · Changes from the references:** #4 field labels Medium 14 · #5 Button secondary label #005974 · #6 soft Alert buttons · #7 selected card `bg.unread` · #8 Modal sm 560 · #9 Create New Strategy as a split modal · #10 FilterPanel · #11 Toast (reverses "Alert replaces Toast").
- **E · New component:** #27 Date field (see below).
- **C · Sets to approve:** #12 Change Package · #13 Strategy Elements (EntityTag "PR") · #14 Strategy Details, Dashboard, Analysis · #25 library check fixes.
- **D · Open:** #16 naming convention · #17 phase plan (durations, deliverables, acceptance, milestones) · #23 Arabic digits (A keep our rule / B all Arabic-Indic). Visible case (Alaa, 12 Dec): CountBadge keeps Latin digits in RTL (a 16px badge can't hold a 14px Arabic digit); the Arabic-Indic count is in the button's accessible name (TopBar bell).

### #26 Contrast pack — for Mustafa (collected 13 Dec; measured with axe in the sandbox and by the reviewer in Figma)
WCAG 2.1 AA: text 4.5:1 (3:1 at 18px / 14px bold), UI parts and graphics 3:1. Light unless noted. Grouped by token pair; each line lists where it shows.

| # | Pair | Ratio | Where (audit) |
|---|---|---|---|
| 1 | `border/input` #D9D9D9 on `bg/surface` | 1.41:1 Light · #435369 on `bg/surface` 2.0:1 Dark | every input border (UI, 3:1) — TagInput review 11 Dec |
| 2 | `text/subtle` #6C7B90 | 4.12:1 on `bg.page` · 4.3:1 on `bg.surface` | CardText subtitle; LibraryItem compact meta |
| 3 | `text/infoSubtle` on `bg/surface` | 2.95:1 (14px) | QuestionItem "Q1" (F130); StatCard `tone=info` Light colours |
| 4 | `text.link` #0081A1 | 4.32:1 on `bg.page` · 4.13:1 on `bg.surfaceSunken` · 3.68:1 hover / 3.32:1 pressed on `bg.selected` · 3.32:1 on `bg.infoSubtle` | Link default, Button outline / link labels, PageHeader back link, FilterPanel "Clear all", GanttChart "Open Q1–Q3", TableCell score values (F41) |
| 5 | `text.secondary` on tints | 4.23:1 on `bg.infoSubtle` · 4.4 / 4.23:1 on `bg.primarySubtle` · 3.75:1 on the brand tint | FileUpload dragOver hint, tinted Card / MetricCard labels, MaturityStateCard, DetailItem highlight, ProgressTreeItem, GanttRow labelled meta, Composer note (F68) |
| 6 | `text.infoStrong` on `bg.infoSubtle` | 3.32:1 (13px) | ChoiceCard `type=tile` selected label (F96) |
| 7 | `text.disabled` used for facts | 2:1 Light (2.09:1 on surface) · 4.29:1 Dark | PeriodChip `outside` (F80), EditionTimelineEntry `notEnded` period, CoverageGrid `outside`, muted BarChartColumn (F126) |
| 8 | MatrixCell | `tone=neutral` #666666 on #CCCCCC 3.57:1 (12px, F114) · `faded` (50% opacity) 1.68–2.34:1 for every tone (F84) | Matrix |
| 9 | `text.inverse` on `entityTag.project` | 4.37:1 (Light + Dark) | EntityTag "PR" letter — decorative, likely accepted (F69) |
| 10 | Chart values on fills | PillarWheelPoint 2.28:1 (`onPrimary` on `progressSuccess`), 3.76:1 (on `progressError`), 1.97:1 Dark (`primary` on `progressWarning`) (F115) · HeatmapCell count Dark 2.42–4.25:1 (F116) | Charts |
| 11 | Graphics below 3:1 on `bg/surface` | `chart/series/3, 5, 6` 2.15–2.31:1 · 9 of 14 StatusLegendItem tones (neutral 1.25:1, attention 1.44:1) (F118) · RatingDisplay empty dot 1.61:1 Light / 2.04:1 Dark (F117) | Charts, RatingDisplay |

Decided already (not in this question): `text/inverse` on `bg/brand` (1.46:1 Dark, F133) and on `bg/info` (~1.8:1 Dark, F141) → rebind to `text/onPrimary` (Figma fixes, group a).

**Question:** for each row, **A (recommended)** adjust the token or pair to meet AA (rows 1–8, 10–11; e.g. darker `text.link`, `text.secondary` → `text.primary` on tints, `text.secondary` for facts instead of `text.disabled`, a 3:1 `border/input`), or **B** record a documented exception (row 9 decorative letter; any row Mustafa accepts). Rows 7 and 8 also need a design call: is the faded / outside / not-ended state "disabled" (exempt) or readable data (must pass)?

### #27 Date field — for Mustafa (13 Dec)
The DS has no date field set (none among the 88 components, the Data display sets or the 59 patterns). The sandbox uses `DateInput` (code only, `sandbox/src/components/shared/DateInput.tsx`): TextInput `iconInside` with a calendar icon at the start; shows the date in the page's digits (Arabic-Indic in RTL, F148); accepts typing in either digit set; flags impossible dates.
- **Handoff §5 Extras (12 Nov) differs:** "TextInput pattern, not a new component: iconInside + trailing calendar IconButton (aria-label "Choose date"), format DD-MM-YYYY … No calendar popover in v1", with the open front-end question on native `type="date"`.
- **Format:** `dd-mm-yyyy` in FormSection (Figma "02-02-2026"); ChangeElementDialog and the Strategy reference show `dd / mm / yyyy` (three boxes "15 / 04 / 2026").
- **Undecided copy:** error "Enter a date as dd-mm-yyyy" / "أدخل التاريخ بصيغة يوم-شهر-سنة" (written by Claude, not in Figma or the handoff).
- **Question:** A (recommended) a DS set `DateField` (TextInput iconInside + trailing "Choose date" IconButton, one separator, the error copy above once approved); B keep it a documented TextInput pattern with no set.

## Front-end (Ahmed, Hani, Mohammed Bash)
- **Meeting list (13 Dec):** `docs/frontend-meeting.md` — every group (c) naming, token and API item in one place (incl. F112, F113, F132, F144, F147, F156).
- Grid breakpoints; lucide-react version, stroke scaling, RTL icon flip; forced dark opt-out; chart library; date input approach.
- Names: `control.*` group, `space.2xsPlus` / `xsPlus`, `bg/category/N`, split-modal component tokens.
- Token build: where the JSON lives, Style Dictionary setup, CSS output.
- Typography as CSS classes (`.nl-font-body-md`, keeps letter spacing) instead of `font:` shorthand variables (proposed 12 Dec, `docs/tokens.md`).
- Shadow tokens: `elevation/*` and `focus/*` as DTCG `shadow` tokens → `--nl-elevation-*`, `--nl-focus-ring*`; elevation colours stay raw alpha (proposed 12 Dec).
- FileUpload border (note, 12 Dec): the sandbox keeps CSS `dashed` at 2px; Figma's dash is 6 / 4, which `dashed` can't set. If the exact dash matters, use an SVG or `background` border in product code.
- For Mohammed Bash: the token export files — `tokens/*.json` (DTCG), `build/css/` and `npm run tokens` as a reference for the real build. Where they should live and how to hand them over.

## Alaa
- **ChangeElementDialog copy the Strategy reference does not settle (13 Dec, code unchanged):**
  1. Published banner: the reference (Published details · Pillar 5653:47207) has **no banner**; handoff §9 has Alert "Published in v2.1 · Read-only"; DS / code: title "Published in v2.1" + "Read-only. To change this element, add an edit to the package from Strategy Elements."
  2. Value NOMA Select: the reference has **no label** (Add · Value 5653:44026); handoff says "Source"; code names it "Assessment" (accessible name only).
  3. KPI columns conflict with the 13 Dec fix: reference goal (5653:42360) and project (5653:43242) tables have no Measurement Frequency; the enabler table (5653:43793) has Measurement Frequency + **Data Source** and no Target Year. Code now has one shape (Target Year + Measurement Frequency everywhere, per handoff §7 RecordForm); Data Source is not in code.
  4. Separators: the reference writes "Status - system-managed", "RACI - department level", "KPIs - from KPI Library", "Team Members - from staff directory", "Duration - auto", "Prioritization - auto", "Project Type - system predefined, multi-select", "Effort (1-5)"; DS / code use "(system-managed)" (round 3, stays), "·", "(auto)", "(1–5)".
  5. Project KPI table title: reference "KPIs - inherited from linked Initiative · post status updates per KPI"; code "KPIs · inherited from linked Initiative".
  6. Published fields: handoff §9 says render them read-only (`readOnly`), not disabled; code uses a disabled fieldset (focusable group for scrolling).
- Link `variant`: name for the brand link (`brand`?).
- `rangeField`, `selectedItem`, `goalRow` as patterns; AlertList (use or remove).
- EntityTag project letter "PR".
- "Data display" page (142:85): move it from "— Patterns —" to "— Components —"?

## Product owners
- Status thresholds (green / amber / red), heatmap bands, budget measure options, Strategy House initiative categories, Arabic copy review.
