---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1608:126","name":"GanttChart · docs","page":"GanttChart","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1608-126"}
covers: [{"set":"GanttChart","id":"1517:237"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:1262687f0b340dbe"
body-hash: "sha256:4e8fcd677c430c5d"
lint: []
---


## Overview

Explore Gantt: goals and their projects across the whole strategy period. Bars show the status on each edition's cut-off; the dashed line runs from today to the planned end. Rebuilt 7 Dec to match reference 6949:45884.

Code: &lt;GanttChart editions axis lanes={[{level:"goal"|"project", name, now, performance, segments, dots, planned, end}]} /&gt;   Figma: GanttChart dir; lanes slot (6 default lanes). All x positions are computed in code from dates.

## Anatomy

Box bg.surface, border.default, radius.lg, clip; label column 280 + track 1110 (scrolls sideways). Legend below with space.lg.

Provide a table alternative (Table view). Lanes are rows with accessible names; dots are buttons with aria-label "P-01, Q3 2026, delayed".

| Part | Style | Notes |
|---|---|---|
| editions row | sunken, 32 | "EDITIONS Quarterly" + one link chip per edition cut-off ("Q1" + icon arrow-up-right; arrow-up-left in RTL). |
| axis row | sunken, 40 | Quarter labels (year starts bold), year lines border.strong, ticks border.default, "Today" and "Strategy ends 31 Dec 2027" labels. |
| current period | bg.info at 6% | Shaded column for the current quarter, all rows. |
| today / strategy end | 2 px lines | bg.info / bg.brand. |
| cut-off lines | 1 px dashed border.strong | One per edition cut-off. |
| goal lane | tint bg.info 8% + 3 px start bar | Label 280: name (bodyStrong) + Now badge (outline) + performance badge. |
| project lane | indented | corner-down-right icon (corner-down-left in RTL) + name; badges indented 18. |
| segments | 6 px bars | Goal: bg.info. Projects: bg.progressSuccess / Warning / Error, bg.accent (on hold), border.strong 45% (not started). |
| dots | 12 px, 2 px surface ring | Edition cut-off point, colour = status; select to read that edition's analysis. |
| end label | chip body.xs strong | "planned end 31 Dec 2026", "overdue · planned end …", "× canceled 10 Jul 2026" (icon x). |
| legend | 4 groups | Goals, Projects, Performance (90%+ / 70–89% / Below 70%), Marks. |
| Update · 8 Dec | layout=editions\|roadmap | roadmap: quarter axis 2023 Q1 – 2027 Q4 (20 × 43.2 px), Today marker, lanes slot of GanttRow (initiatives expand to their projects). Used by the Timeline dashboard (14 rows). |

## Properties

Figma property → code prop (from the component registry):  
• layout → layout  
• lanes slot → editions: lanes: EditionLane[] (segments, cut-off dots, planned end) + cutoffs, ticks, currentPeriod, today, strategyEnd, headers; roadmap: GanttRows as children + years, today  
• (code) label, legend (GanttLegend)

## Do / Don't

Use layer opacity, not paint opacity, for tints (paint opacity on bound colours does not reach instances).

RTL is a separate variant (mirrored geometry), not a flip of the LTR one.
