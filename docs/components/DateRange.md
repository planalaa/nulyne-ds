---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1403:1645","name":"DateRange · docs","page":"Data display","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1403-1645"}
covers: [{"set":"DateRange","id":"1387:701"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:233bea0a10e03f76"
body-hash: "sha256:89705a6085036c7a"
lint: []
---


## Overview

Read-only date range: start label + date, a line with end dots, a duration chip on the line, end label + date. Read-only twin of the Timeline Start / End fields.

API: startLabel/Ar · start/startAr · endLabel/Ar · end/endAr · hasDuration · duration (exposed Badge) · dir.  
Code: &lt;DateRange startDateTime endDateTime duration /&gt;

## Cases

```jsx
<DateRange hasDuration end="Sep 30, 2027" endLabel="End" start="Apr 1, 2026" startLabel="Start">Start</DateRange>
<DateRange end="Sep 30, 2027" start="Apr 1, 2026" startLabel="Start" hasDuration endLabel="End">النهاية</DateRange>
```

| Part | Style | Notes |
|---|---|---|
| Start / End | label (DetailItem label style) · date bodyStrong.md text.primary | Dates in the locale’s digits |
| Line | 2 px bg.primary · end dots 10 (bg.surface + 2 px bg.primary ring) | Stretches between the two blocks |
| Duration | Badge subtle info on an opaque bg.surface backing, centred on the line | Hide with hasDuration |

## Composition

Auto layout, horizontal: start · track (FILL) · end. RTL: start on the right, end on the left.

A11y: render as text “Start Apr 1, 2026 – End Sep 30, 2027 (18 months)”; the line is decorative.

## Rules

Use inside a field with the label “Timeline”.

The backing assumes a bg.surface panel; on other surfaces use hasDuration off. Added 1 Dec 2026 (G12).
