---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1607:1105","name":"AnalysisCard · docs","page":"AnalysisCard","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1607-1105"}
covers: [{"set":"AnalysisCard","id":"1514:489"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:ec494e85b32afdde"
body-hash: "sha256:3192128565c28e2e"
lint: []
---


## Overview

Edition-level card for one goal or project in Explore (Timeline and Consolidated): title, statuses, counts, summary, gaps and recommendations, related projects table.

Code: &lt;AnalysisCard title counts summary gaps recommendations related? /&gt;   Figma: AnalysisCard dir; title, counts, summary, hasRelated; slots gapsList, recommendationsList, relatedProjects

## Cases

*Example (AnalysisCard): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1607-1153).*

| Part | Style | Notes |
|---|---|---|
| title + GOAL badge | text + Badge | Code and name; neutral GOAL badge for goals. |
| counts + statuses | text + Badges | "5 gaps · 4 recs · 5 related projects", Cut-off and Now badges (Now outline). |
| summary | text | Clamped to 1 line with "Show more". |
| gaps / recommendations | BulletItem slots | First 3 shown; "Show N more". |
| relatedProjects (slot) | table | TableCell rows: expand icon, project, analysis counts, cut-off and now badges. |

## Composition

bg.surface, border.subtle, radius.md, padding space.md; two columns for gaps and recommendations.

Show more / Show N more are buttons with aria-expanded.

## Rules

Related projects table follows Table rules (header 48 px).
