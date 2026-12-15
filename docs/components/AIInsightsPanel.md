---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1463:137","name":"AIInsightsPanel · docs","page":"AIInsightsPanel","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1463-137"}
covers: [{"set":"AIInsightsPanel","id":"1443:35"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:ac9921aa729e0378"
body-hash: "sha256:418fa690571c6667"
lint: []
---


## Overview

AI-generated summary at the bottom of a dashboard: a one-line summary, insights (bullets) and recommendations (numbered). Same panel on every Strategy Dashboard sub-tab. Source: Strategy › Dashboard (4930:84482 … 86505).

Code: &lt;AIInsightsPanel title summary insights={[…]} recommendations={[…]} /&gt;   Figma: AIInsightsPanel dir; title, summaryLabel, summary, insightsLabel, recommendationsLabel (+Ar); hasSummary, hasInsights, hasRecommendations; slots insights (BulletItem) and recommendations (BulletItem type=numbered)

## Cases

*Example (AIInsightsPanel): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1463-185).*

*Example (AIInsightsPanel): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1463-217).*

| Part | Style | Notes |
|---|---|---|
| title / titleAr | text | title.lg text.onPrimarySubtle (reference #15A3C7 fails AA; changed). |
| summaryLabel / summary | text | Heading title.xs + body.md text.primary. |
| insights | slot | One paragraph text per insight: body/md text/primary, 16 between paragraphs. |
| recommendations | slot | One paragraph text per recommendation: body/md text/primary, 16 between paragraphs. No numbers or bullets. |
| hasSummary / hasInsights / hasRecommendations | boolean | Hide a section when the AI returns nothing for it. |
| Changes from the reference | — | One text block → three sections (Summary · Insights · Recommendations), each with its own paragraphs; dividers between sections in the horizontal layout. |
| Update · 8 Dec | insights / recommendations slots | Plain paragraphs, one text per paragraph (body/md, 16 between paragraphs). No bullets or numbers. Summary paragraphs also 16 apart. Matches the reference in every dashboard tab. |

## Composition

Container bg.unread, 1px border.infoSubtle, radius.lg, padding and gap space.lg. Title, then each section = heading (title.xs) + content (gap space.xs). Full width (span 12), last block before the bottom bar.

A11y: &lt;section aria-labelledby&gt; on the title; mark it as AI content (e.g. aria-label "AI-generated strategy insights") and show when it was generated if the product has that data. Insights = &lt;ul&gt;, recommendations = &lt;ol&gt;. Read-only: no buttons or links inside.

## Rules

Only for AI-generated text. Human-written notes use Panel + BulletItem.

Copy comes from the AI service; the design does not edit it (the reference summary contradicts the tiles; kept as written).

Max 3–5 items per list; longer output belongs on its own page.

Arabic: all numbers use Latin digits (0–9): percentages, counts and list numbers.
