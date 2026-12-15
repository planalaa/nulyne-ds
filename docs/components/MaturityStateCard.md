---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1742:1266","name":"MaturityStateCard · docs","page":"Data display","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1742-1266"}
covers: [{"set":"MaturityStateCard","id":"1739:1954"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:d9ba7a6b4ac7cb50"
body-hash: "sha256:ef621399717bb65d"
lint: []
---


## Overview

One side of a maturity assessment: the current or the target level, with its step bar. Used in pairs around PillarWheel (Strategy Campus).

Code: &lt;MaturityStateCard side="current" | "target" label="Current state" level="Builder" levelIndex={2} levelCount={5} /&gt;   Figma: side × dir; label, level (+Ar); levelSteps (SegmentedProgress count=5, exposed)

## Cases

```jsx
<MaturityStateCard level="Builder" side="current">Current state</MaturityStateCard>
<MaturityStateCard level="Leader" side="target">Target state</MaturityStateCard>
<MaturityStateCard level="Builder" side="current">Current state</MaturityStateCard>
<MaturityStateCard level="Leader" side="target">Target state</MaturityStateCard>
```

| Part | Style | Notes |
|---|---|---|
| surface | current bg.infoSubtle · target bg.successSubtle | radius.md, padding space.lg; fills its column height, content centred vertically. |
| label | body.md · text.secondary | "Current state" / "Target state". |
| level | heading.md · current text.infoStrong · target text.success | Level name from the Level Scale. |
| levelSteps | SegmentedProgress count=5 (exposed) | value = level / 5 × 100; tone default (current) or success (target); header off. |

## Composition

Auto layout, vertical, gap space.xs, start-aligned (end in RTL).

## Rules

Always show both cards (current and target) so the gap reads at a glance. Say the gap in words too (Panel badge, e.g. "2 levels to the target"). Arabic level names are our translation (to review).
