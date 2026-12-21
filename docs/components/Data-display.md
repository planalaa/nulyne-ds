---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"145:119","name":"Data display · docs","page":"Data display","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=145-119"}
covers: [{"set":"StatCard","id":"142:135","section":"StatCard · covered here"},{"set":"ScoreCard","id":"142:237","section":"ScoreCard · covered here"},{"set":"ChartLegendItem","id":"144:167","section":"ChartLegendItem · covered here"},{"set":"ChartCard","id":"144:256","section":"ChartCard · covered here"},{"set":"FeaturedIcon","id":"142:104","section":"FeaturedIcon · covered here"},{"set":"BarChart","id":"1682:892","section":"BarChart · covered here"},{"set":"RadarChart","id":"1682:969","section":"RadarChart · covered here"},{"set":"PieChart","id":"144:130","section":"PieChart · covered here"},{"set":"LineChart","id":"690:742","section":"LineChart · covered here"}]
status: "stable"
exported: "2026-12-21"
source-hash: "sha256:63f8c4363bdf5675"
body-hash: "sha256:b491fbeaaa69951c"
lint: []
---
## Overview

Components for results and dashboards, rebuilt from the Insights assessment result screens (Overview, Pillar Analysis, Gap Analysis): StatCard, ScoreCard, FeaturedIcon, ChartCard + ChartLegendItem, and chart templates (LineChart, BarChart, RadarChart, PieChart pie / donut).  
StatCard · 30 Nov: hasBadge (boolean, default off) + exposed Badge in the title row (info variant: in the label row); RTL badge first. Strategy list stat cards (status label). Code: &lt;StatCard badge={&lt;Badge/&gt;}&gt;.

Data-viz tokens: chart.series.1–6 in a fixed order — 1 navy, 2 cyan, 3 light cyan, 4 indigo, 5 amber, 6 green — plus chart.grid, chart.axis (text.secondary, AA) and chart.band. Use series in order; never pick colours per chart.

Chart templates are the visual spec: the real charts come from the code chart library (front-end to choose: Recharts, ECharts…) themed with these tokens. Charts adapt to their container: grid lines and bands stretch, the y-axis stays fixed, series, points and x labels scale; BarChart groups share the width equally; RadarChart stays centred.

Rules: bar for comparing values, line for change over time, radar for a profile across pillars, pie / donut only for parts of one whole (max 6 slices, largest first) · always label units and show values · name series in a legend, not by colour alone · in RTL the card header mirrors and the x axis runs right to left in code.

## Changes from the reference

| Area | Insights | NuLyne v1 | Why |
|---|---|---|---|
| Stat card icon box | cyan / amber / green / blue tinted squares | FeaturedIcon tones (bg.&lt;tone&gt;Subtle + icon.&lt;tone&gt;) | One component; tones from the palette. |
| Card shadow / border | y6 blur 16 at 5% | No shadow; 1px border.subtle (inside) | Card rule (14 Dec). |
| Pillar card selected | light cyan tint + cyan border | bg.unread + border.info | Nearest tokens; the tint is a bit stronger than Insights. |
| Level badge | L3 purple #9333EA · L4 green · L2 red | Badge accent (indigo) · success · error | Purple is not in the palette; indigo is the accent. |
| Score ring | coloured by result | CircularProgress md 64, tones success / warning / error | Reuses CircularProgress. |
| Chart card title | 14 Regular #808080 | body.md text.secondary #666 | WCAG AA. |
| Axis labels | 12 #828898 (3.6:1) | chart.axis = text.secondary #666 | WCAG AA (Alaa). |
| Line | #4DB7D8 2px | chart.series.3 (same colour) | Token. |
| Bars | navy #1B2B40 + cyan #0081A1, 19 wide, radius 4 | chart.series.1 / .2, 16 wide, radius.sm | Same colours; width from the grid. |
| Bands / grid | #828898 at 4–12% · #F0F0F0 | chart.band · chart.grid | Tokens with Dark values. |
| Radar | purple #9884DC | chart.series.4 (indigo) | Mapped to the accent (Alaa). |
| Pie | library default colours, leader labels | chart.series.1–5, legend; donut added | Palette (Alaa); donut added (Alaa). |
| BarChart · 8 Dec | Strategy health by pillar: one bar per pillar, status colours, 70% line, Select filter | palette=status; columns = BarChartColumn; threshold line; filter = status Tabs with counts | Value-driven bars; tabs match the reference filter |
| RadarChart · 8 Dec | 8 pillars, centred, scale 25–100% | axes=5\|8; axes=8 is 770 × 460 with toned RadarLabels; fill on its own 10% layer | Show all pillars without stretching |
| StatusBarSegment / StatusLegendItem · 8 Dec | Budget position in chart series colours | tones series1–3 (chart/series/1–3); inline label fills so values align at the end | Match the reference colours and legend alignment |

## Anatomy

```jsx
<StatCard value="3.7" hasTrend={false} trendValue="2.56%" hasBadge={false} trendLabel="Increased By" hasSuffix suffix="/ 5" title="Overall Score" hasIcon tone="neutral">Overall Score</StatCard>
<ScoreCard hasMeta title="Leadership & Vision" tone="success">4.2</ScoreCard>
<ChartCard chart="palette=series, dir=rtl" hasFilter={false} hasCaption={false} hasCount={false} hasLegend>Current vs Target Levels</ChartCard>
```

StatCard  
1  bg.surface, 1px border.subtle, radius.md, padding space.md, no shadow  
2  Title bodyStrong.md text.secondary  
3  Value heading.sm + suffix bodyStrong.md  
4  FeaturedIcon (32, radius.sm, tone)  
5  Trend (hasTrend): trendLabel body.xs statCard.trendLabel (→ text.secondary) + trendValue body.xs text.success / text.error  
   tone=info: bg.unread, border statCard.infoBorder, chevron 16 + label body.md statCard.infoLabel, value title.sm statCard.infoValue (Light = exact Insights colours via text.infoMuted, text.infoEmphasis, border.infoSubtle; label 2.86:1 and value 4.35:1 fail WCAG AA, accepted 19 Nov. Dark: label 6.1:1, value 9.7:1)  
  
ScoreCard  
6  CircularProgress md 64, score in the centre  
6  Level Badge (subtle) + title title.md + meta (icon 16 + body.xs)  
7  Selected: bg.unread + border.info  
  
ChartCard  
8  Title body.md text.secondary + legend (swatch 10 + body.xs)  
9  Chart: grid chart.grid, axis chart.axis, series chart.series.n

## Properties

| Component · Figma property | Code prop | Values |
|---|---|---|
| StatCard · title / value / suffix (+Ar) | label, value, unit | string |
| StatCard · hasSuffix / hasIcon | unit?, icon? | boolean |
| StatCard · tone | neutral \| info | variant · info = tinted Insights card (Pillar Library): bg.unread, statCard.infoBorder, label statCard.infoLabel (= text.info, cyan, AA 7.56:1), icon icon.info (#069ABD, 3.18:1), value title.sm statCard.infoValue, no FeaturedIcon; hasIcon shows the icon (swap it per stat; default chevron). 17 Dec: label and icon cyan as the Insights reference, within AA (the reference #15A3C7 is 2.86:1 on bg.unread). |
| StatCard · hasTrend · trend | trend line?, increase \| decrease | boolean (default off) + variant · value text.success / text.error |
| StatCard · trendLabel / trendValue (+Ar) | “Increased By” / “2.56%” | text |
| FeaturedIcon · tone / icon | tone, icon | info · warning · success · brand · accent · error |
| ScoreCard · tone / state / title (+Ar) / hasMeta | level tone, selected, title, meta | tone: success · default · error (Insights L4 · L3 · L2) × state: default · selected |
| ChartCard · hasLegend / chart / hasCount / hasCaption (+caption, captionAr) / hasFilter | title, count Badge, legend, caption + filter Select on the end · the chart fills the card width | BarChart · LineChart (points 5 \| 7, hasValueLabels) · RadarChart |
| ChartLegendItem · series / label | series index, label | 1–6 |
| PieChart · type | variant | pie · donut |
| PieChart · palette | series \| status | 6 Dec: status = bg.progressSuccess / Warning / Error / bg.progress / bg.progressTrack, only for status splits (Goal performance distribution). |
| all · dir | — (follows page dir) | ltr · rtl |

## Do / Don't

### Do

```jsx
<ChartCard chart="palette=series, dir=rtl" hasFilter={false} hasCaption={false} hasCount={false} hasLegend>Current vs Target Levels</ChartCard>
```

Use a bar chart to compare values, like current vs target per pillar. Bars side by side make differences easy to read.

### Don't

```jsx
<PieChart type="pie" palette="series" />
```

Don't use a pie to compare separate values. Pie slices only work for parts of one whole; angles are hard to compare.

### Do

```jsx
<StatCard value="3.7" hasTrend={false} trendValue="2.56%" hasBadge={false} trendLabel="Increased By" hasSuffix suffix="/ 5" title="Overall Score" hasIcon tone="neutral">Overall Score</StatCard>
```

Show the unit or scale next to the number ("3.7 / 5"). Users know at once whether it is good.

### Don't

```jsx
<StatCard value="3.7" hasTrend={false} trendValue="2.56%" hasBadge={false} trendLabel="Increased By" hasSuffix={false} title="Overall Score" hasIcon tone="neutral">Overall Score</StatCard>
```

Don't show a bare number. "3.7" means nothing without its scale.

## StatCard

StatCard: covered by this container (it has no docs container of its own). Key figure (Insights KPI row: Overall Score 3.7 / 5, Level 3 Defined, Total Pillars 7…). bg.surface, radius.md, padding space.md, 1px border.subtle, no shadow. Title bodyStrong.md text.secondary; value heading.sm text.primary + optional suffix…  
Code: &lt;StatCard title value suffix hasIcon icon badge tone trend /&gt;

## ScoreCard

ScoreCard: covered by this container (it has no docs container of its own). Score of one pillar (Insights "Pillars Overview"). CircularProgress md 64 with the score in the centre (tone by result: neutral / success / error), level Badge (subtle; tone by level), title title.md, meta lines (icon 16 +…  
Code: &lt;ScoreCard title tone isSelected score progress level /&gt;

## ChartLegendItem

ChartLegendItem: covered by this container (it has no docs container of its own). Legend entry: 10px swatch (chart.series.n, radius.xs) + label body.xs text.secondary. Insights "Current Level / Target Level".  
Code: &lt;ChartLegendItem label series /&gt;

## ChartCard

ChartCard: covered by this container (it has no docs container of its own). Container for a chart (Insights chart cards). bg.surface, radius.md, padding space.md, 1px border.subtle, no shadow. Header: title body.md text.secondary + optional legend (ChartLegendItem). Swap the chart: BarChart · LineChart · RadarChart…  
Code: &lt;ChartCard title filter caption /&gt;

## FeaturedIcon

FeaturedIcon: covered by this container (it has no docs container of its own). Icon in a tinted square (Insights stat cards). featuredIcon.size 32, radius.sm, icon featuredIcon.iconSize 16. tone: info (cyan) · warning (amber) · success (green) · brand (navy) · accent (indigo) · error (red) —…  
Code: &lt;FeaturedIcon icon tone /&gt;

## BarChart

BarChart: covered by this container (it has no docs container of its own). Grouped bar chart (Insights "Current vs Target Levels"). Bars 16 wide, top corners radius.sm; series chart.series.1 / .2; bands chart.band, grid chart.grid, axis labels chart.axis. palette=status: vertical columns (BarChartColumn) by status with a dashed threshold line; columns outside the selected status are muted. Horizontal bars: BarListItem or ComparisonBarChart. Give screen readers the same values as a table or a text summary.  
Code: &lt;BarChart label palette data series threshold /&gt;

## RadarChart

RadarChart: covered by this container (it has no docs container of its own). Radar chart (Insights "Score Visualization"), 5 or 8 axes. Rings and axes chart.grid; series chart.series.4, stroke 2 + 10% fill. Point labels are RadarLabel; for status labels turn the value on and set tone per point. Give screen readers the same values as a table or a text summary.  
Code: &lt;RadarChart label data showValues /&gt;

## PieChart

PieChart: covered by this container (it has no docs container of its own). Pie / donut. Slices in series order chart.series.1–5 (largest first, clockwise from 12 o'clock), 2px bg.surface gaps; donut inner radius 62% with the total. Name slices in a legend, not on the slices; max 6 slices, group the rest as "Other". palette: series (categories) or status (on track, attention, delayed, completed, other). Give screen readers the same values as a table or a text summary.  
Code: &lt;PieChart label data type palette /&gt;

## LineChart

LineChart: covered by this container (it has no docs container of its own). Line chart, 5 points (result overview, y 0–5) or 7 (dashboard, y 1–5). hasValueLabels prints the value above each point. Grid chart.grid; line chart.series.3 2px; points 8px chart.series.2 with a bg.surface ring. RTL: mirrored, y axis on the right, first category on the right. Give screen readers the same values as a table or a text summary.  
Code: &lt;LineChart label data min max hasValueLabels /&gt;
