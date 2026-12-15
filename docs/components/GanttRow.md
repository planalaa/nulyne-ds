---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1728:4476","name":"GanttRow · docs","page":"GanttChart","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1728-4476"}
covers: [{"set":"GanttRow","id":"1691:786"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:5917ac2d1103f1de"
body-hash: "sha256:8831d9f4b050d960"
lint: []
---


## Overview

One initiative or project row in the roadmap Gantt: name, dates, progress and the scheduled bar.

Code: &lt;GanttRow rowType="initiative" status="error" isExpanded title="Mobile Service Adoption" caption="Initiative · Apr 2024 – Sep 2026" progress="41%" dir="ltr" /&gt;

## Anatomy

Auto layout, horizontal: label column, progress column, 864 px timeline. Projects are indented under their initiative.

| Part | Style | Notes |
|---|---|---|
| chevron | icon | Initiatives only; isExpanded shows the projects under it. |
| title + caption | text · body/sm + body/xs | Caption: type · start – end; collapsed initiatives add '· N projects'. |
| progress | text · text/{status} | success, warning, error, completed. |
| track | bg/progressTrack | Scheduled duration. paddingLeft = 16 + start × 43.2, paddingRight = 864 − end × 43.2 (20 quarters, 2023 Q1 – 2027 Q4). Swapped in RTL. |
| fill | status colour | Progress share of the bar (planned padding = remainder). |
| barStyle=labelled · 8 Dec | bar 36 · bg.{status}Subtle · title bodyStrong.sm · meta body.sm text.secondary · value title.xs text.{status} · 4 px line bg.progress{Status} | Strategy Campus timeline: no label column; the bar carries the title, "2 projects" (hasMeta, meta +Ar) and the value. Position with track padding as default rows; progress line length with its end padding (remainder). Completed = info tint. |

## Properties

Figma property → code prop (from the component registry):  
• barStyle, rowType, status → same  
• isExpanded → isExpanded + onToggle  
• title, caption → same  
• hasMeta + meta → meta  
• progress → progress (0–100)  
• (code) start, end (0–1 on the track)

## Do / Don't

Bars are placed with padding from the dates, never by resizing. Dates in RTL use Arabic month names and Latin digits.
