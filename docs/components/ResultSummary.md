---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"643:12","name":"ResultSummary · docs","page":"ResultSummary","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=643-12"}
covers: [{"set":"ResultSummary","id":"641:45"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:bfa07ac3b31d07ac"
body-hash: "sha256:285e344e66146668"
lint: []
---
## Overview

ResultSummary: the summary card at the top of a result page — what was assessed, its status, who published it and when.

When to use: Assessment Result and Deployed Model result pages, under the PageHeader (Share + Export Report). Below it: Tabs (segmented, with icons) and a StatRow of 5.

Rules: title + status Badge (Completed = success); description optional; meta = two CardMetaItem (author, published date), gap space.md. Not clickable.

Code: &lt;ResultSummary title status={{ label, tone }} description meta={{ author, publishedAt }} /&gt;

## Changes from the reference

| Insights | NuLyne | Why |
|---|---|---|
| Title Medium 20 | title.lg (SemiBold 20) | No Medium 20 style in the type scale |
| Description and meta 14 Regular | body.md text.secondary | Same size |
| Recommendations card icon on blue #1568C7 | FeaturedIcon accent (indigo) | No blue tone in FeaturedIcon |
| Tabs: 5 (6 on Deployed Models) | Tabs segmented, 5 tabs (hasTab5); up to 6 | Tabs extended to 6 (22 Nov) |

## Anatomy

1  container: bg.surface, radius.md, padding space.lg, gap space.xs, 1px border.subtle, no shadow  
2  title: title.lg text.primary  
3  status: Badge subtle (success = Completed)  
4  description: body.md text.secondary  
5  meta: user-round + author, calendar + published date (icon 16 icon.subtle, body.md text.secondary), gap space.md

## Properties

| Property | Type | Values / notes |
|---|---|---|
| title / titleAr | text | Q2 2026 Organizational Assessment |
| hasStatus · status | boolean · nested (exposed) | Badge: label, tone |
| hasDescription · description / descriptionAr | boolean · text |  |
| hasMeta · metaAuthor, metaDate | boolean · nested (exposed) | CardMetaItem: label, icon (“By: …”, “Result Published: …”) |
| dir | variant | ltr · rtl |

## Do / Don't

### Do

Keep the summary short: one title, one status, one line of description.

### Don't

Put scores or charts in the summary; they go in the StatRow and the tabs below.
