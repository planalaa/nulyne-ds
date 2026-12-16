# Open questions

## Mustafa (review page "Review · v0.6", FigJam section 9)
- **A · Accessibility (one question, all contrast findings below):** #26 Contrast pack. Rows 1–3 answered by Mustafa 13 Dec (#1–3: revert to AA-passing tokens, applied); rows 3 (QuestionItem "Q1", F130) and 4–11 still open.
- ~~**B · Changes from the references:** #4–11~~ — **kept as built (Mustafa, 13 Dec).** #9: include scrolling, keyboard and small screens in final QA.
- **E · Undecided copy:** #27 date field error text (see below).
- ~~**C · Sets to approve:**~~ — **#12, #13 (keep `PR`), #25 approved; #14 approved with changes (Campus + Strategy Timeline follow reference 7784:32477 — compared 13 Dec, matches) (Mustafa, 13 Dec).**
- **D · Open:** #17 phase plan (durations, deliverables, acceptance, milestones) — Alaa. Closed 13 Dec: #16 naming approved · ~~#23 Arabic digits~~ → **Latin 0–9 for all numbers in Arabic and English UI** (rules.md; the CountBadge case and the Arabic count in the bell's name are now plain Latin too).

### #26 Contrast pack — for Mustafa (collected 13 Dec; measured with axe in the sandbox and by the reviewer in Figma)
**➡ Send to Mustafa now (Alaa, 16 Dec).** New since 13 Dec, all from background option F: F180 Alert action 4.45:1 (row 10c), F181 TableCell warning caption on hover 4.4:1 (row 10b), F182 CardMetaItem success on `bg.surfaceSunken` 4.4:1 (row 10d), and `text.link` now 4.13:1 on `bg.page` and 3.95:1 on `bg.hover` (row 4).

**Updated 16 Dec** (background option F, Light: `bg.page` gray/50, `bg.surfaceSunken` and `bg.hover` gray/75). Light ratios that moved are given as old → new in rows 4–7 and 10b; rows 10c and 10d are new. Dark is unchanged.
WCAG 2.1 AA: text 4.5:1 (3:1 at 18px / 14px bold), UI parts and graphics 3:1. Light unless noted. Grouped by token pair; each line lists where it shows.

| # | Pair | Ratio | Where (audit) |
|---|---|---|---|
| 1 ✅ answered 13 Dec: gray/400 Light (3.95:1), primary/400 Dark (3.72:1) | `border/input` #D9D9D9 on `bg/surface` | 1.41:1 Light · #435369 on `bg/surface` 2.0:1 Dark | every input border (UI, 3:1) — TagInput review 11 Dec |
| 2 ✅ answered 13 Dec: primary/500 Light (7.84:1), Dark unchanged | `text/subtle` #6C7B90 | 4.12:1 on `bg.page` · 4.3:1 on `bg.surface` | CardText subtitle; LibraryItem compact meta |
| 3 ◐ StatCard half answered 13 Dec (label `text/secondary`, value `text/info`); QuestionItem "Q1" (F130) open | `text/infoSubtle` on `bg/surface` | 2.95:1 (14px) | QuestionItem "Q1" (F130); StatCard `tone=info` Light colours |
| 4 | `text.link` #0081A1 | 4.32 → 4.13:1 on `bg.page` · 4.13 → 3.95:1 on `bg.surfaceSunken` · 4.32 → 3.95:1 on `bg.hover` · 3.68 → 3.55:1 on `bg.selected` · 3.32 → 3.2:1 on `bg.infoSubtle` over the page | Link default, Button outline / link labels, PageHeader back link, FilterPanel "Clear all", GanttChart "Open Q1–Q3", TableCell score values (F41) |
| 5 | `text.secondary` on tints | 4.23 → 4.07:1 on `bg.infoSubtle` over the page · 4.4 / 4.23:1 on `bg.primarySubtle` · 3.75:1 on the brand tint | FileUpload dragOver hint, tinted Card / MetricCard labels, MaturityStateCard, DetailItem highlight, ProgressTreeItem, GanttRow labelled meta, Composer note (F68) |
| 6 | `text.infoStrong` on `bg.infoSubtle` | 3.32 → 3.2:1 (13px) | ChoiceCard `type=tile` selected label (F96) |
| 7 | `text.disabled` used for facts | 2 → 1.92:1 Light on `bg.page` (2.09:1 on surface) · 4.29:1 Dark | PeriodChip `outside` (F80), EditionTimelineEntry `notEnded` period, CoverageGrid `outside`, muted BarChartColumn (F126) |
| 8 | MatrixCell | `tone=neutral` #666666 on #CCCCCC 3.57:1 (12px, F114) · `faded` (50% opacity) 1.68–2.34:1 for every tone (F84) | Matrix |
| 9 | `text.inverse` on `entityTag.project` | 4.37:1 (Light + Dark) | EntityTag "PR" letter — decorative, likely accepted (F69) |
| 10 | Chart values on fills | PillarWheelPoint 2.28:1 (`onPrimary` on `progressSuccess`), 3.76:1 (on `progressError`), 1.97:1 Dark (`primary` on `progressWarning`) (F115) · HeatmapCell count Dark 2.42–4.25:1 (F116) | Charts |
| 10b | `text.warning` on `bg.selected` and `bg.hover` | 4.1 → 3.95:1 selected · 4.4:1 hover (new 16 Dec) (12px) | TableCell warning caption on a selected row (F179) and a hovered row (F181) |
| 10c | `text.onPrimarySubtle` on the info tint | 4.45:1 (12px, new 16 Dec) | Alert action button (F180) |
| 10d | `text.success` on `bg.surfaceSunken` | 4.4:1 (new 16 Dec) | CardMetaItem success label in the ModalForm split panel (F182) |
| 11 | Graphics below 3:1 on `bg/surface` | `chart/series/3, 5, 6` 2.15–2.31:1 · 9 of 14 StatusLegendItem tones (neutral 1.25:1, attention 1.44:1) (F118) · RatingDisplay empty dot 1.61:1 Light / 2.04:1 Dark (F117) | Charts, RatingDisplay |

Note (16 Dec): the texts marked 11–13px are now 14px. The limit stays 4.5:1 (14px regular and medium are not "large text"), so every row still stands.

Decided already (not in this question): `text/inverse` on `bg/brand` (1.46:1 Dark, F133) and on `bg/info` (~1.8:1 Dark, F141) → rebind to `text/onPrimary` (Figma fixes, group a).

**Question:** for each row, **A (recommended)** adjust the token or pair to meet AA (rows 1–8, 10–11; e.g. darker `text.link`, `text.secondary` → `text.primary` on tints, `text.secondary` for facts instead of `text.disabled`, a 3:1 `border/input`), or **B** record a documented exception (row 9 decorative letter; any row Mustafa accepts). Rows 7 and 8 also need a design call: is the faded / outside / not-ended state "disabled" (exempt) or readable data (must pass)?

### #27 Date field error text — for Mustafa (13 Dec, undecided copy)
The date field is a TextInput pattern (handoff §5; no new component). Its error text, shown on blur for an impossible date, is not in Figma or the handoff (written by Claude): **"Enter a date as dd / mm / yyyy"** / **"أدخل التاريخ بصيغة يوم / شهر / سنة"**. Please approve or replace.

## Front-end (Ahmed, Hani, Mohammed Bash)
- **Meeting list (13 Dec):** `docs/frontend-meeting.md` — every group (c) naming, token and API item in one place (incl. F112, F113, F132, F144, F147, F156).
- Grid breakpoints; lucide-react version, RTL icon flip (stroke scaling answered 16 Dec: 1px at every size, `icon/strokeWidth`); forced dark opt-out; chart library; date input approach.
- Names: `control.*` group, `space.2xsPlus` / `xsPlus`, `bg/category/N`, split-modal component tokens.
- Token build: where the JSON lives, Style Dictionary setup, CSS output.
- Typography as CSS classes (`.nl-font-body-md`, keeps letter spacing) instead of `font:` shorthand variables (proposed 12 Dec, `docs/tokens.md`).
- Shadow tokens: `elevation/*` and `focus/*` as DTCG `shadow` tokens → `--nl-elevation-*`, `--nl-focus-ring*`; elevation colours stay raw alpha (proposed 12 Dec).
- FileUpload border (note, 12 Dec): the sandbox keeps CSS `dashed` at 2px; Figma's dash is 6 / 4, which `dashed` can't set. If the exact dash matters, use an SVG or `background` border in product code.
- For Mohammed Bash: the token export files — `tokens/*.json` (DTCG), `build/css/` and `npm run tokens` as a reference for the real build. Where they should live and how to hand them over.

## Alaa
- **Data Source column (13 Dec):** the Strategy reference enabler KPI table (Add · Enabler 5653:43793) has a "Data Source" column; the handoff's one KPI shape (§7 RecordForm) does not. Code follows the handoff (Target Year + Measurement Frequency everywhere, no Data Source). Add Data Source to enabler KPIs (or to all)?
- Link `variant`: name for the brand link (`brand`?).
- `rangeField`, `selectedItem`, `goalRow` as patterns; AlertList (use or remove).
- EntityTag project letter "PR".
- "Data display" page (142:85): move it from "— Patterns —" to "— Components —"?

## Product owners
- Status thresholds (green / amber / red), heatmap bands, budget measure options, Strategy House initiative categories, Arabic copy review.
