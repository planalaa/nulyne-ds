---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1658:881","name":"KpiCard · docs","page":"KpiCard","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1658-881"}
covers: [{"set":"KpiCard","id":"1623:52136"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:29c25efce6c654f7"
body-hash: "sha256:2b6f1f47773f5223"
lint: []
---


## Overview

Expandable KPI card for the Project workspace KPIs tab. Header: optional overline (enabler KPIs), title, meta line, value + label, chevron; the whole header toggles. Expanded body slot: formula box, ValueEntryRows, result MetricCards (surface=outline, hasHelp), history ActivityItems, Composer.

&lt;KpiCard overline? title meta value valueLabel expanded onToggle&gt;{body}&lt;/KpiCard&gt;   Figma: KpiCard (isExpanded, hasOverline, body slot, dir); overline, title, meta, value, valueLabel + Ar.

## Cases

```jsx
<KpiCard body="[object Object]" valueLabel="Performance" title="KPI · Avg. Lead Response Time" value="66.67%" hasOverline={false} meta="Execution . Direction: Lower is better · Frequency: Monthly · 12 history entries" isExpanded="false">KPI · Avg. Lead Response Time</KpiCard>
<KpiCard body="[object Object]" valueLabel="Performance" value="66.67%" meta="Execution . Direction: Lower is better · Frequency: Monthly · 12 history entries" title="KPI · Avg. Lead Response Time" hasOverline={false} isExpanded="false">66.67%</KpiCard>
```

*Example (KpiCard): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1658-1114).*

| Part | Style | Notes |
|---|---|---|
| overline | body.xs text.link | Enabler KPIs only ("Enabler: Employee Capability"). |
| title | title.sm text.primary | "KPI · Avg. Lead Response Time"; RTL starts with U+200F. |
| meta | body.xs text.secondary | Pillar or Enabler · direction · frequency · history count. |
| value + valueLabel | title.md text.link + body.xs text.secondary | Performance % on the end. |
| surface | bg.surface · border.subtle · radius.md · padding space.lg | Body gap space.md. |

## Composition

Auto layout, vertical. header (horizontal, gap space.md): text block (fill), value block, chevron. body slot shows only when isExpanded=true.

## Rules

Code: the header is a &lt;button aria-expanded aria-controls&gt;; the body is a region labelled by the title.

Result tiles keep their tooltips on the help icon (placement=bottom, beak on the icon).
