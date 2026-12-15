---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"411:2373","name":"StatRow · docs","page":"StatRow","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=411-2373"}
covers: [{"set":"StatRow","id":"398:2002"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:d1c67d42d3be407e"
body-hash: "sha256:0f0b13361c4513be"
lint: []
---
## Overview

StatRow: a row of StatCards that sums up a page in a few headline numbers, at the top of dashboards and result pages.

When to use: 3 to 5 numbers of the same kind that users check first: counts (Total Assessments, In Progress, Completed) or scores (Overall Score, Level, Gap). count=4 on dashboards (Insights General Dashboard, Strategies’ List), count=5 on result pages (Assessment Result).

When not to use: more than five numbers: pick the ones that matter or use a table. A change over time is a ChartCard. One number on its own is a single StatCard.

Layout: the 12-column grid with gap space.lg. count=3 → span 4 (448), count=4 → span 3 (330), count=5 → five equal columns (259), the one off-grid row, as Insights’ result page. All cards in a row have the same height.

Code: &lt;StatRow&gt; renders a &lt;ul&gt; with display:grid; grid-template-columns: repeat(12, 1fr) and each StatCard &lt;li&gt; spans 12/count; count=5 uses repeat(5, 1fr). Each number keeps its label in the same &lt;li&gt; so screen readers read “Total Assessments, 200”.

## Changes from the reference

| Area | Insights | NuLyne v1 | Why |
|---|---|---|---|
| Card width | 329 (4-up), 258 (5-up), 447 (3-up) | 330 · 259 · 448 from grid spans | Insights widths already sit within 2px of the 12-column grid. |
| Gap | 24 (16 on Pillar Library) | space.lg | One gap for every row. |
| Card height | 100 | Hugs the StatCard (92 English, 96 Arabic) | StatCard tokens; Arabic text is taller. |
| Icons | A different tinted icon per stat | FeaturedIcon per card, set on each exposed StatCard | Pick the tone by meaning, not decoration. |
| Trend line | “Increased By 2.56%” on Pillar Library | Not yet: StatCard trend is a separate change, pending approval | Decided 18 Nov (Q3). |

## Anatomy

```jsx
<StatRow count="4">Total Assessments</StatRow>
```

1  StatCard × count (exposed: stat1…stat5): title, value, suffix (hasSuffix), FeaturedIcon (hasIcon)  
2  grid: 12 columns, gap space.lg; span 4 / 3, or 5 equal columns for count=5  
3  width: fills the content area (1392 at 1728)

## Properties

| Figma | Code | Values |
|---|---|---|
| count (variant) | number of children | 3 · 4 · 5 |
| dir (variant) | follows the page dir | ltr · rtl (Figma only) |
| stat1…stat5 (exposed StatCard) | &lt;StatCard title value suffix icon /&gt; | StatCard props |

## Do / Don't

### Do

```jsx
<StatRow count="4">Total Assessments</StatRow>
```

Keep one kind of number per row (here: assessment counts). Users compare the cards side by side, so they should measure the same thing.

### Don't

```jsx
<StatRow count="4">Total Assessments</StatRow>
```

Don't mix counts, scores, percentages and dates in one row. The cards look equal, so users compare them; mixed units make that comparison meaningless.
