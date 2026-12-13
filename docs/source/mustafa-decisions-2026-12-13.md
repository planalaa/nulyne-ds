# Questions for Mustafa — NuLyne DS v0.6 (7 Dec 2026, updated 13 Dec 2026)

**Mustafa’s decisions are recorded in the last column of each original table below.** Existing proposals, trade-offs and references are preserved. The 13 Dec approvals are not implementation-completion claims.

Review page in Figma: page "Review · v0.6" (frame 1794:3). Since 9 Dec it shows **only the decision showcase** (the older summary sections 1–4 are hidden, not deleted). Each item has live DS instances with a tick line for Mustafa:
- Every item also has an "In context" screen: a live template with the part in question outlined.
- Removed from the review (closed 9 Dec): #18, #19, #20 (Option E, chosen by Mustafa) and #24 (Campus + House, in the Strategy reference). Hidden on the page, not deleted.
- A · Accessibility exceptions (1829:2): #1–3, Now vs If no.
- B · Changes from the references (1830:52): #4–11, Now vs If no.
- C · Additions (1830:4515): one card per set #12, 13, 14, 25 with the components, "☐ Approve the set / ☐ Approve with changes".
- D · Open questions (1830:7269): #15 + #21 sidebar A vs B, #23 Arabic digits sample A vs B, #16 naming, #17 phase plan.

Decisions made while building patterns and templates (19 Nov – 8 Dec) that need Mustafa's sign-off. The same items are on the FigJam board, section 9 "Sign-off at delivery" (https://www.figma.com/board/ev78pXLCtshiQrUUh6AtIG). DS file: https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M. API details are in the front-end handoff (§ given per item).

Each item: what we did, why, the trade-off, and the alternative if he says no. "Cost of no" = the work needed to switch to the alternative.

## A. Accessibility exceptions (needs a yes or no)

| # | Decision | Why | Trade-off | If no | Cost of no  | **Mustafa decision / action (13 Dec)** |
|---|---|---|---|---|---|---|
| 1 | **Text field border `border/input` = #D9D9D9** on every text field (22 Nov). Replaces #808080, which Mustafa approved on 11 Nov. | Match Insights; Alaa found #808080 harsh. | 1.41:1 on white, below WCAG 1.4.11 (3:1 for field boundaries). | Point `border/input` back at #808080 (`gray/400`). | One token value. (§7)  | **Revert / If no — approved 13 Dec.** Use `#808080` to meet the documented contrast target. Apply the token change and verify visually. |
| 2 | **Card subtitle `text/subtle` = #6C7B90** (22 Nov). | Match Insights (#6E829F). | 4.31:1 at 12px, below AA 4.5:1. | Point `text/subtle` at `primary/500`. | One token value. (§7)  | **Revert / If no — approved 13 Dec.** Use `primary/500` (`#435369`) instead of `#6C7B90`. |
| 3 | **StatCard `tone=info`** keeps the Insights colours on `bg.unread` (19 Nov). | Match the Insights Pillar Library cards. | Light: label 2.86:1, value 4.35:1 (below AA). Dark passes. | Darker label / value tokens. | Two token values. (§7)  | **Revert / If no — approved 13 Dec.** Use darker passing label and value tokens for Light mode. |

## B. Changes from the references (approve or revert)

| # | Decision | Why | If no  | **Mustafa decision / action (13 Dec)** |
|---|---|---|---|---|
| 4 | **Field labels** Regular 14 → Medium 14 (`label/lg`) (22 Nov). | Insights weight; we keep 14px (Insights 12) to match the field text. | Back to `body/md`.  | **Keep (Now) — approved 13 Dec.** |
| 5 | **Button `secondary` label** = #005974 (`text/onPrimarySubtle`) (22 Nov). | Insights #0081A1 is 3.45:1; now 6.0:1. | Keep #0081A1 and accept the contrast failure.  | **Keep (Now) — approved 13 Dec.** |
| 6 | **Soft Alert buttons** `successSubtle` / `warningSubtle` / `errorSubtle` + 9 tokens; the Alert action becomes a small button on the end side (22 Nov). | Alert actions that match the Alert tone. Beyond the reference. | Alert action stays a Link.  | **Keep (Now) — approved 13 Dec.** |
| 7 | **Selected card** = `bg.unread` + `border.info` (Card and ScoreCard, 29 Nov). | `bg.infoSubtle` made `text.secondary` fail (4.40:1). | Back to `bg.infoSubtle`.  | **Keep (Now) — approved 13 Dec.** |
| 8 | **Modal sm** 448 → 560 (29 Nov). | Dialogs with a reason field were cramped. md 784 / lg 960 unchanged. | Back to 448.  | **Keep (Now) — approved 13 Dec.** |
| 9 | **Create New Strategy as one split modal** (Modal `xl` 1440, multi-step, 30 Nov). | Matches the Strategy reference. It is an exception to our rule "no multi-step flow in a modal; long forms use a Drawer or a page". | Move the flow to a page (Wizard template).  | **Keep (Now) — approved 13 Dec.** Include scrolling, keyboard navigation and small-screen behavior in final QA. |
| 10 | **Explore filters: FilterPanel** (6 Dec). | Matches the Strategy Analysis reference. The labelled FilterBar + "Filters" drawer (our 26 Nov rule for more than 3 filters) is the better UX. | Use FilterBar + drawer; FilterPanel is removed.  | **Keep (Now) — approved 13 Dec.** Retain FilterPanel for Strategy Analysis. |
| 11 | **Toast** (new, 7 Dec): short confirmations and background progress, bottom-start, auto-dismiss ~5 s; errors stay until dismissed. **Reverses the 12 Nov decision "Alert replaces Toast".** | The Strategy Analysis flow has 13 messages after an action that leaves the page (published, discarded, export ready…). Per-message rules: scan doc §6 S15. | Inline Alerts only; the messages that follow a page change are lost.  | **Keep (Now) — approved 13 Dec.** Preserve persistent errors and post-navigation confirmation behavior. |
| 18 | **AI insights as plain paragraphs** (8 Dec, Alaa's feedback on Option E). Summary, Insights and Recommendations hold text paragraphs (`body/md`, 16 apart); no bullets or numbers. Reverses the 6 Dec AIInsightsPanel spec (BulletItem lists). | Matches the Option E reference in every tab. | Back to bullet / numbered lists.  | **Closed 9 Dec.** Included in approved Option E. |
|  | ↳ **Closed 9 Dec, removed from the review:** Mustafa chose Option E, so its decisions stand. |  |   | — |
| 19 | **Overview filter = status Tabs with counts** (8 Dec). Replaces the Select chosen on 8 Dec morning (E5 B). | Matches the reference. | Select "On track · 5".  | **Closed 9 Dec.** Included in approved Option E. |
|  | ↳ **Closed 9 Dec, removed from the review:** Mustafa chose Option E, so its decisions stand. |  |   | — |

## C. Additions to review (no single question; approve as a set)

| # | Set | What  | **Mustafa decision / action (13 Dec)** |
|---|---|---|---|
| 12 | Change Package (29 Nov) | FeedbackNote pattern · FactCard `tone` · CardMetaItem status dot · Disclosure `neutral` · Tooltip.  | **Approve the set — 13 Dec.** |
| 13 | Strategy Elements (29 Nov) | Tabs count 7 / 8 · EntityTag A / M / I / **PR** / V · TableCell caption + link · MenuItem badge. Open: the project letter "PR" (two letters, because P is Pillar).  | **Approve the set — 13 Dec.** Keep `PR` distinct from `P` as documented. |
| 14 | Strategy Details, Dashboard, Analysis (1–7 Dec) | StrategySummary · RoadmapChart · ProgressTree · ActivityFeed · AlertItem · AIInsightsPanel · CoverageGrid · AnalysisDetail · AnalysisCard · EditionTimeline · GanttChart · FilterPanel; new tokens `borderWidth/accent` (4 px; reference 5 px).  | **Approve with changes — 13 Dec.** Campus and its Strategy Timeline must follow the [new approved Strategy Campus and Timeline reference](https://www.figma.com/design/4Rm6r41kta39TcqM43sXgK/NuLyne-Strategy?node-id=7784-32477), not the earlier Strategy Overview / Roadmap concept. All other additions in #14 are approved. |
| 20 | Strategy Dashboard Option E (7–8 Dec) | New: BarChartColumn · RadarLabel · ComparisonBarChart + Row · HeatmapCell · TooltipListItem · ProjectPerformanceCard · SummaryPanel · GanttRow · StatusLegendItem · StatusBar + Segment. Changed: BarChart `palette=status` + threshold · RadarChart `axes=5|8` · Tooltip list · BarListItem plan marker + delta · GanttChart `layout=roadmap` · StatusBar / Legend tones `series1–3`. 5-level severity mapped to `chart/level/1–5` (Severe → Low) — confirm the scale (Project workspace uses 3 levels).  | **Previously closed.** Option E approved; no new approval needed. |
|  | ↳ **Closed 9 Dec, removed from the review:** Mustafa chose Option E, so its decisions stand. |   | — |
| 24 | Strategy Campus + Strategy House (8 Dec) | New: VisionRoof · MaturityStateCard · PillarWheel + PillarWheelPoint · GoalColumn + GoalCell · LevelLabel · LaneHeader · StrategyHouse block (1632, tiers composed from tokens). Changed: SegmentedProgress `count=5` + `tone` · GanttRow `barStyle=labelled`. Templates: StrategyCampusTemplate (app shell) and StrategyHouseTemplate (no shell, as the reference).  | **Previously closed; reference clarified 13 Dec.** Campus and Timeline must follow the [new approved design](https://www.figma.com/design/4Rm6r41kta39TcqM43sXgK/NuLyne-Strategy?node-id=7784-32477). Keep Strategy House as already approved. |
|  | ↳ **Closed 9 Dec, removed from the review:** Campus and House are in the Strategy reference file, so they are added as built. |   | — |
| 25 | Library check before publishing (9 Dec, `claude/library-check-2026-12-08.md`) | **Tokens:** new semantic `bg/category/1–11` (Light / Dark) for entity tags, notification icons and tree icons (Light unchanged; Dark lightens enabler, aspiration, value) · new component tokens `menuItem/dotSize`, `chartLegendItem/swatchSize` · raw spacing / radius bound to tokens across components and templates. **Small visual changes:** HeatmapCell radius 6 → 8 · AuthLayout padding 20 → 24 · template spacing rounded to tokens (Builder 96 → 64, List 44 → 48, Library 60 → 64, Strategy Analysis badge 18 → 16). **Renamed properties:** Sidebar / SidebarItem `isCollapsed`, NotificationItem and ConfirmDialog `tone`, CardDivider `variant` (form controls keep `checked`). **New options:** StatRow `count=6`, LineChart `dir`. Review board: Playground 1782:165913.  | **Approve the set — 13 Dec.** Front-end to verify prop-name compatibility, token JSON/CSS and final visual QA. |

## D. Decisions and remaining actions (updated 13 Dec)

| # | Question | Options  | **Mustafa decision / action (13 Dec)** |
|---|---|---|---|
| 15 | ~~Which Strategy navigation ships?~~ — **answered (Mustafa, 9 Dec):** one sidebar design for every product; each product has its own items, defined with the business. Alaa: the design is the **Insights sidebar**; Strategy uses the **newer items** (workspace switcher, sections) inside that design. | Template update waits for Alaa's go-ahead.  | **Already decided — 9 Dec.** Shared Insights-style sidebar across products; Strategy-specific navigation content stays. Apply in templates. |
| 16 | **Naming convention** (board section 10): approved by Ahmed and Hani on 9 Nov. | Approve as is, or list changes.  | **Approved as proposed — 13 Dec.** Already approved earlier on the Figma review and with front-end. |
| 17 | **Phase plan** (board 📌): phase durations, deliverables, acceptance criteria and review milestones are still required before full implementation. | Agree the dates with Alaa.  | **Open action — not yet completed.** Alaa to propose dates, phase deliverables, acceptance criteria and review milestones for final agreement. |
| 21 | ~~Dashboard shell persona and sidebar~~ — **answered with #15.** | —  | **Closed with #15.** |
| 22 | ~~RadarChart change before publishing~~ — **closed** (Alaa, 8 Dec: no need). | —  | **Closed 8 Dec.** |
| 23 | **Arabic digits rule** (8 Dec). The Option E and Strategy House AR references write **all** numbers in Arabic-Indic (٧٨٪، ٢٦٫٥ مليون، النسخة ٣٫٢) and use "\|" as separator. Our rule (3 Dec) keeps percentages, money, scores and versions Latin and uses "،". Details: `claude/ar-reference-comparison-2026-12-08.md` §2. | A — keep our rule (mixed text reads like the products' data tables; matches numeric inputs). B — follow the reference: all Arabic-Indic, "\|" separator (one global change in every RTL template).  | **Management decision — 13 Dec.** Use English/Latin digits **`0–9` for all numeric values in Arabic and English UIs**, including dates, counts, percentages, money, scores, versions. **Neither historical option A nor B applies.** Update all RTL templates and numeric formatting rules; retain RTL reading direction. |

## For Ahmed and Hani (front-end, token architecture)

- New semantic group `bg/category/1–11`. It is numbered like `chart/series/*` so the names describe purpose, not colour. Agree the naming and the CSS output (`--nl-bg-category-N`).
- New component tokens `menuItem/dotSize`, `chartLegendItem/swatchSize`.
- Renamed props for code: `collapsed` → `isCollapsed`; NotificationItem `type` → `tone`; ConfirmDialog `intent` → `tone`; CardDivider `style` → `variant`. Details: handoff §19 and §19.1.

## Not for Mustafa (product owners)

- Status thresholds (which value is green / amber / red) on the Strategy Dashboard and Analysis.
- Arabic copy: our translations; to review with the content owner. Option E wording now follows the reference AR (applied 8 Dec); Strategy House matches. Campus Arabic is still our translation.
- Budget measure options in the Dashboard (not defined in the reference).
- Heatmap intensity bands (count → low / medium / high).
- Strategy House initiative categories (Strategic · Operational · Excellence · Foundational): where they come from in the data.
