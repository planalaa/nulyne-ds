---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"654:126","name":"Result parts · docs","page":"Result parts","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=654-126"}
covers: [{"set":"BulletItem","id":"650:19","section":"BulletItem · covered here"},{"set":"BreakdownItem","id":"650:54","section":"BreakdownItem · covered here"},{"set":"Disclosure","id":"652:38","section":"Disclosure · covered here"},{"set":"GapCard","id":"652:209","section":"GapCard · covered here"},{"set":"RecommendationCard","id":"652:282","section":"RecommendationCard · covered here"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:dc2739080bce063c"
body-hash: "sha256:4f64f7132bcac30f"
lint: []
---
## Overview

Result parts · BulletItem · BreakdownItem · Disclosure · GapCard · RecommendationCard

Small parts the Assessment Result tabs need, built from DS atoms (Badge, ProgressBar, icons) and tokens. Content from Insights 951-69782 (Pillar Analysis), 2092-15987 (Gap Analysis), 2092-16644 (AI Recommendations).

When to use: BulletItem in any recommendation or gap list · BreakdownItem in “Dimension Breakdown” · Disclosure for an explanation users open on demand (“Gap Analysis Methodology”) · GapCard per pillar in Gap Analysis (2 columns) · RecommendationCard in “Recommendations List”. Use tone=neutral for secondary sections outside the result page (Change Package “Activity & round snapshots”).

Code: &lt;BulletItem size text /&gt; · &lt;BreakdownItem title subtitle score progress /&gt; · &lt;Disclosure title expanded&gt;{children}&lt;/Disclosure&gt; · &lt;GapCard priority title sections tags scores /&gt; · &lt;RecommendationCard tags title&gt;{bullets}&lt;/RecommendationCard&gt;

## Changes from the reference

| Insights | NuLyne | Why |
|---|---|---|
| Bullet text 12 #808080 or 14 #6E829F | BulletItem sm (body.xs) / md (body.md), text.secondary | Two sizes, one token |
| Progress bar at any value (80%) | ProgressBar value steps 0–100 by 25 in Figma | Figma variants; code takes any value |
| Methodology header indigo #5C67F7 tint | Disclosure: bg.accentSubtle, border.accentSubtle, text.accent · tone=neutral (29 Nov): bg.surface, border.subtle, text.primary, chevron icon.subtle | Tokenised |
| Gap card title 16 SemiBold #000 | title.sm text.primary | Type scale |
| Recommendation tags navy tint with “-” separators | Badge subtle neutral + “-” text.secondary | Existing Badge |
| Disclosure · tone=section | Strategy Overview sections: chevron at start, title 18 SemiBold, count chip, Edit button, 5 px start bar | tone=section + hasCount + hasAction; start border borderWidth.accent (4); collapsed bg.surfaceSunken, expanded bg.surface + border.default (1 Dec) |
| BulletItem · tone | Scope lists use green / red / purple dots | tone: default (icon.info) · success · error · accent (1 Dec) |
| BulletItem · type | bullet \| numbered | 6 Dec: numbered shows number / numberAr (Latin digits in both directions) instead of the dot (AI recommendations). Height now hugs the text (was fixed). |
| GapCard · layout=compact | GAP / RECOMMENDATION boxes under KPI tiles: heading + bullets only | layout=compact with tone error / success; no priority, footer or columns (1 Dec) |
| Strategy Analysis reference | BulletItem source label (6 Dec) (inline styled range) | The source (Manual / AI-generated / AI-edited) is part of the same text: two spaces, then body.xs text.subtle. No separate layer, so it wraps with the line (Strategy Analysis gaps and recommendations). |

## Anatomy

BulletItem: marker (6px dot, icon.info) + text (body.md / body.xs, text.secondary), gap space.xs; text wraps.  
BreakdownItem: title (bodyStrong.lg) + subtitle (body.xs text.secondary) · score Badge subtle info on the end · ProgressBar md below, gap space.sm. Box: bg.surface, border.subtle 1px, radius.md, padding space.sm (as Insights).  
Disclosure: header (title.xs text.accent + chevron 16 icon.accent, padding space.sm / space.md) on bg.accentSubtle, 1px border.accentSubtle, radius.sm; expanded: content slot on bg.surface, padding space.md.  
GapCard: bg.surface, 1px border.subtle, radius.md, padding space.lg, gap space.md · priority Badge + title (title.sm) · sections slot: gap boxes (bg.surfaceSunken, border.subtle, radius.md, padding space.md) · footer: tag Badges (neutral) + Current (info) / Target (success) / Gap (error).  
RecommendationCard: bg.surface, 1px border.subtle, radius.md, padding space.md, gap space.sm · tags · title (title.xs) · bullets slot (BulletItem md).

## Properties

| Component · property | Type | Values / notes |
|---|---|---|
| BulletItem · size | variant | md · sm |
| BulletItem · text / textAr | text |  |
| BreakdownItem · title, subtitle (+Ar), hasSubtitle | text · boolean | “Strategic Direction”, “44 questions” |
| BreakdownItem · score, progress | nested (exposed) | Badge label · ProgressBar value / tone |
| Disclosure · isExpanded | variant | false · true (content slot) |
| Disclosure · title / titleAr | text | “Gap Analysis Methodology” |
| GapCard · title (+Ar), hasPriority | text · boolean | priority Badge exposed; sections slot |
| RecommendationCard · title (+Ar), hasTags | text · boolean | bullets slot |
| all · dir | variant | ltr · rtl |

## Do / Don't

### Do

Use BulletItem for every bullet so lists keep one marker and one text style.

### Don't

Hide required information in a Disclosure; it is for optional explanations only.

## BulletItem

BulletItem: covered by this container (it has no docs container of its own). BulletItem: one bullet line (info dot + text) for recommendation and gap lists. size md (body.md) or sm (body.xs); text wraps. tone (1 Dec): default dot icon.info; success / error / accent dots for ListCard scope lists.  
Code: &lt;BulletItem number tone size type /&gt;

## BreakdownItem

BreakdownItem: covered by this container (it has no docs container of its own). BreakdownItem: one row of a score breakdown (Pillar Analysis · Dimension Breakdown). Title + subtitle (question count), score Badge on the end, ProgressBar below.  
Code: &lt;BreakdownItem title subtitle hasSubtitle score scoreTone progress /&gt;

## Disclosure

Disclosure: covered by this container (it has no docs container of its own). Disclosure: a collapsible info block (Gap Analysis · “Gap Analysis Methodology”). Accent subtle header with title and chevron; expanded shows a content slot. Keyboard: Enter / Space toggles; aria-expanded. tone (29 Nov):…  
Code: &lt;Disclosure title hasCount count hasAction action tone isExpanded defaultExpanded /&gt;

## GapCard

GapCard: covered by this container (it has no docs container of its own). GapCard: one pillar’s gaps (Gap Analysis). Priority Badge + title; sections slot with gap boxes (overview bullets in 2 columns, detailed question gaps); footer tags and Current / Target / Gap badges. layout=compact (1 Dec):…  
Code: &lt;GapCard title priority layout tone tags scores /&gt;

## RecommendationCard

RecommendationCard: covered by this container (it has no docs container of its own). RecommendationCard: one recommendation (AI Recommendations · Recommendations List). Tags (dimension · sub-dimension · question) + title with the question score + bullets slot of BulletItem md.  
Code: &lt;RecommendationCard title tags /&gt;
