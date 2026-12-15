---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1403:44","name":"StrategySummary · docs","page":"StrategySummary","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1403-44"}
covers: [{"set":"StrategySummary","id":"1353:128"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:543990d4876863bf"
body-hash: "sha256:c24cf5523f456fe7"
lint: []
---


## Overview

Strategy house summary for Strategy Overview: a vision banner (title, divider, overline, quote) and a levels row — current level, strategic pillars (count + chips) and future level.

API: title/titleAr · visionLabel/visionLabelAr · vision/visionAr · currentLabel/currentLabelAr · currentValue/currentValueAr · pillarsLabel/pillarsLabelAr · pillarsCount/pillarsCountAr · futureLabel/futureLabelAr · futureValue/futureValueAr · pillarChips (SLOT, Badge subtle info) · dir.  
Code: &lt;StrategySummary title visionLabel vision current={{ label, value }} future pillars={{ label, count, chips }} /&gt;

## Anatomy

Auto layout, vertical: banner, then a 3-column levels row (each FILL, pillars card taller). RTL: levels row order reversed (current level on the right), text aligned right, chips start on the right.

A11y: the vision is a &lt;blockquote&gt;; the level cards are plain text (no buttons); pillar chips are a &lt;ul&gt;.

| Part | Style | Notes |
|---|---|---|
| Container | bg.surfaceSunken · radius.lg · padding space.md · gap space.lg | Sits above the Transformation roadmap |
| Vision banner | bg.brand · radius.lg · padding space.lg · title title.xs · divider border.inverse · overline + quote heading.sm text.inverse | One-sentence vision in quotes |
| Current level | bg.errorSubtle · radius.md · label body.sm text.secondary · value heading.md | Value as “x / 5” |
| Strategic pillars | bg.surface · dashed border.accent 1 · radius.md · overline text.accent · count heading.lg · chips Badge subtle info (wrap) | Count = number of chips |
| Future level | bg.successSubtle · same type as current level | Target level for the horizon |

## Properties

Figma property → code prop (from the component registry):  
• title, visionLabel, vision → same  
• currentLabel / currentValue → current: { label, value }  
• futureLabel / futureValue → future  
• pillarsLabel / pillarsCount + pillarChips slot → pillars: { label, count, chips }

## Do / Don't

Use once per Strategy Overview, above the Transformation roadmap.

Don’t add actions or links inside; editing happens in the Strategy Builder.

Scores keep Western digits (2.2 / 5); counts follow the locale. Added 1 Dec 2026.
