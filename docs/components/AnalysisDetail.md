---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1607:627","name":"AnalysisDetail · docs","page":"AnalysisDetail","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1607-627"}
covers: [{"set":"AnalysisDetail","id":"1513:383"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:a4764f4e3eebf515"
body-hash: "sha256:b4f16083f0901e49"
lint: []
---


## Overview

Right panel of the draft and edition pages: one project or goal analysis (status meta, source badges, summary, gaps, recommendations, related projects).

Code: &lt;AnalysisDetail mode="edit" | "readOnly" code title meta source summary gaps recommendations relatedProjects? isClosing? footnote? /&gt;   Figma: mode × dir; slots meta, source, gapsList, recommendationsList, relatedProjectsList; hasRelatedProjects, isClosing, hasFootnote + footnote

## Cases

*Example (AnalysisDetail): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1607-675).*

*Example (AnalysisDetail): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1607-750).*

| Part | Style | Notes |
|---|---|---|
| mode | edit \| readOnly | edit adds the footer actions (Edit, Regenerate, Clear). |
| meta (slot) | label + value groups | Status on cut-off, Performance, Start, End, Canceled; KPI line for goals; lead sentence for closed projects. |
| source (slot) | Badges + link | Source (AI-generated / AI-edited / Manual), "As of" date, closing badges, "View Q2 2026 →". |
| gapsList / recommendationsList | BulletItem | Inline source label as a styled text range (see BulletItem). |
| hasRelatedProjects | boolean + slot | Goal analyses: bordered related-project cards (title, status line, badge). |
| isClosing (7 Dec) | boolean | Wraps summary, gaps and recommendations in the closing panel: bg.warningSubtle, 4 px start border border.warning, radius.md, padding 16 / 24 start. |
| hasFootnote / footnote | boolean / text | Note under the analysis ("Shown from Q2 2026…"), body.xs text.secondary. |

## Composition

Card padding space.lg, gap space.md; header (code overline, title title.md), meta, Divider, source, analysis, related, footer.

Headings for Summary, Gaps, Recommendations (h3). Lists are real ul.

## Rules

Generating, failed and empty states replace the analysis area (documented states).

Counts in headings follow the list length.
