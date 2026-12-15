---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"878:97","name":"DetailSection · docs","page":"DetailSection","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=878-97"}
covers: [{"set":"DetailSection","id":"877:466"},{"set":"DetailItem","id":"876:52","section":"DetailItem · covered here"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:7e133684005b2c32"
body-hash: "sha256:c85b965fe0aae1be"
lint: []
---
## Overview

DetailSection · DetailItem

DetailSection: a read-only section on a record page, a titled Panel with label / value pairs (DetailItem). DetailItem: one label and its value; layout stacked (label above value) or inline (label beside value).

When to use: facts about one record that users read, not edit: Workshop Overview (Strategy 120:11353), KPI Basic Information (703:27499), Program Information (940:9224), Workflow overview (4207:4612). inline: dialogs and narrow panes (Initiative / Goal popups 4930:109350) and short status lists (Version Readiness 4213:4930).

When not to use: values users edit (FormSection), rows users compare or sort (DataPanel), a key figure (StatCard), long text (a text block: label + body text on bg.surfaceSunken, in the same slot).

Rules: stacked is the default, in 2 columns on full-width pages (1 in a side pane, 3 only for short values); inline in dialogs and panes narrower than 720, one column, Divider between rows, hasDivider off on the last row; sentence-case labels, never uppercase (hard to read; Arabic has no case); one fact per item; empty value = "–"; dates "01 June 2026"; no section numbers on read-only pages (Alaa, 25 Nov: A default, B second).

Code: &lt;section aria-labelledby&gt; with the Panel title as &lt;h2&gt;; items in a &lt;dl&gt;: each DetailItem = &lt;div&gt;&lt;dt&gt;label&lt;/dt&gt;&lt;dd&gt;value&lt;/dd&gt;&lt;/div&gt;. Grid: grid-template-columns repeat(columns, 1fr), gap space.md / space.lg. inline: label column detailItem.labelWidth (200, --nl-detail-item-label-width).

## Changes from the reference

| Area | Insights | NuLyne v1 | Why |
|---|---|---|---|
| Item layout | Three ways: label above value in 2 columns (Workshop, KPI, Program, Workflow); label beside value (Initiative / Goal popups, Readiness); UPPERCASE label above value (Project Information, builder previews) | layout=stacked (default) and layout=inline; no uppercase labels | Alaa, 25 Nov: A default, B second |
| Label | 12 Regular #808080 / #64748B (KPI) | body.xs text.secondary (inline: body.md) | Tokens |
| Value | 14 Medium #212B37; 14 SemiBold black (KPI); 16 SemiBold (Program) | bodyStrong.md text.primary (inline: body.md) | One value style |
| Section card | White, radius 8, padding 24, shadow (Workshop) or 1px border (KPI) | Panel comfortable | Existing container |
| Section numbers | Numbered on the builder previews and Project Information | None | Read-only pages use stacked or inline |
| DetailItem · valueType score / rating | Previews: Prioritization “4.2 / 5 · High”; Priority / Impact / Effort as 1–5 dots | valueType=score (heading.sm + max + level Badge, hasLevel) and valueType=rating (RatingDisplay), stacked, LTR / RTL (1 Dec) | Read-only pages use stacked or inline |
| surface=highlight + note (7 Dec) | Project workspace reference | bg.infoSubtle + border.info row with an end note in a tone (Utilization, Variance). | New in v0.5 (Project workspace). |
| valueType=textBadge (7 Dec) | Project workspace reference | Value followed by an exposed Badge ("24 months" + "Auto-calculated"), inline and stacked. | New in v0.5 (Project workspace). |

## Anatomy

*Example (DetailSection): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=878-502).*

1  panel: Panel comfortable (exposed), title bodyStrong.lg; padding space.lg, radius.md, 1px border.subtle, no shadow  
2  content slot: DetailItem rows, rows gap space.md, columns gap space.lg (columns 1 · 2 · 3)  
3  DetailItem stacked: label body.xs text.secondary, gap space.2xs, value bodyStrong.md text.primary  
4  DetailItem inline: label column 200 (detailItem.labelWidth) body.md text.secondary + value body.md text.primary, gap space.lg, padding space.sm, Divider below  
5  valueType badge / link: the value is an exposed Badge or Link  
The slot also takes a text block (label + body text on bg.surfaceSunken) and StatCard tone=info tiles.

## Properties

| Figma | Code | Values |
|---|---|---|
| DetailItem · layout (variant) | layout | stacked · inline |
| DetailItem · valueType (variant) | value as text, &lt;Badge&gt; or &lt;Link&gt; | text · badge (Badge exposed) · link (Link exposed) |
| DetailItem · label / labelAr · value / valueAr | label, value | string |
| DetailItem · hasDivider (inline) | divider between rows | true · false (off on the last row) |
| DetailSection · columns (variant) | columns | 1 · 2 · 3 |
| DetailSection · panel (exposed Panel) | title | Panel title / titleAr |
| dir | — (follows page dir) | ltr · rtl |

## Do / Don't

### Do

*Example (DetailSection): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=878-682).*

Use 2 columns of stacked items on a full-width record page: short facts read in pairs (Start / End Date).

### Don't

*Example (DetailSection): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=878-711).*

Don’t stack short facts in one column across the full page width. Use 2 columns, or inline rows in a narrow pane or dialog.

## DetailItem

DetailItem: covered by this container (it has no docs container of its own). DetailItem: one read-only label and value on a record page (Strategy Workshop Overview, KPI Basic Information). layout: stacked (default; label body.xs text.secondary above value bodyStrong.md text.primary, gap space.2xs) ·…  
Code: &lt;DetailItem label valueType level note hasDivider layout badge surface /&gt;
