---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1403:189","name":"RoadmapChart · docs","page":"RoadmapChart","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1403-189"}
covers: [{"set":"RoadmapChart","id":"1354:328"},{"set":"RoadmapGroup","id":"1354:7","section":"RoadmapGroup · covered here"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:1a60393985b82cd9"
body-hash: "sha256:14d9ec4899606175"
lint: []
---


## Overview

Transformation roadmap for Strategy Overview: header, a 4-year axis, year grid lines and a rows slot. Each row holds one or more bars; bar position and width = schedule, shaded fill = overall completion.

API: title/titleAr · description/descriptionAr · period1–period6 (+Ar; scale=year uses period1–4) · rows (SLOT: RoadmapGroup instances + composed row frames with bars) · dir. RoadmapGroup: label/labelAr · dir.  
Code: &lt;RoadmapChart title description periods groups={[{ label, rows }]} label headers /&gt;

## Anatomy

Rows are composed frames (not instances) because each bar’s x and width come from its dates. Bars are inset by space.md; several bars share a row when schedules don’t overlap. RTL: bars are mirrored (x = width − start − w), the arrow points left, label on the right, value on the left.

A11y: render bars as a list — “label, start–end, value% complete”; the chart has a short text summary; colour is never the only signal (value is always printed).

| Part | Style | Notes |
|---|---|---|
| Year axis | 4 cells bg.surfaceSunken · radius.md · height 52 · inset space.md; the last cell ends in an arrow | Years in the locale’s digits |
| Grid | 3 lines border.subtle 1 at 25 / 50 / 75% behind the rows | Lines stretch with the rows slot |
| Group header | RoadmapGroup: bg.brand · radius.sm · label bodyStrong.sm text.inverse | Strategic Goals, Initiatives |
| Bar | Arrow-shaped track bg.surfaceSunken + outline border.subtle; progress bg.primarySubtle masked to the arrow; height 32; padding 12 / 23 on the tip side | Width = duration on the year scale |
| Bar text | label + value bodyStrong.sm text.primary; label truncates with … | Value = completion %, Western digits |
| scale | year \| quarter | 6 Dec: quarter = 6 periods (Timeline & Milestones dashboard); last period ends in the arrow; groups optional (slot). Props year1–4 renamed period1–6; existing instances keep their values. In code the canvas scrolls sideways when periods don't fit. |

## Properties

Figma property → code prop (from the component registry):  
• title, description → same  
• scale → number of periods (4 = year, 6 = quarter)  
• period1–6 → periods  
• rows slot → groups: { label, rows: RoadmapBar[][] }[] (bar start, end in periods, progress 0–100)  
• (code) label, headers for the data table

## Do / Don't

One row per goal or initiative group; keep 5–8 goal rows and 8–10 initiative rows visible, then paginate or collapse.

Don’t put actions on bars; open details from the tables or the tree.

Added 1 Dec 2026 (bar style matched to the Strategy reference).

## RoadmapGroup

RoadmapGroup: covered by this container (it has no docs container of its own). Group label bar inside RoadmapChart (Strategic Goals, Initiatives).  
Code: &lt;RoadmapGroup label /&gt;
