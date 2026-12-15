---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"1757:1555","name":"LaneHeader · docs","page":"GanttChart","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=1757-1555"}
covers: [{"set":"LaneHeader","id":"1754:595"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:db14dd50088a608c"
body-hash: "sha256:454f26d6d1f733df"
lint: []
---


## Overview

Header strip of one lane in a timeline (Strategy Campus): what the lane holds, how much of it is shown, and a link to the full list.

Code: &lt;LaneHeader icon={&lt;Goal /&gt;} title="Strategic goals" meta="8 of 32 goals" href="/goals" /&gt;   Figma: dir; title, meta (+Ar), hasMeta, hasLink; icon = FeaturedIcon info (exposed)

## Anatomy

Auto layout, horizontal, gap space.sm: icon, title (fills), meta, link.

| Part | Style | Notes |
|---|---|---|
| strip | bg.infoSubtle · radius.md · padding space.2xsPlus / space.sm | 44 high, full lane width. |
| icon | FeaturedIcon tone=info | goal · rocket · gauge · lightbulb on Campus. |
| title / meta | title.sm / body.md · text.info | Meta = shown vs total ("8 of 32 goals"). |
| link | arrow 20 · icon.info | arrow-left in RTL; the whole strip can be the link. |

## Properties

Figma property → code prop (from the component registry):  
• title → title (h3)  
• hasMeta + meta → meta  
• hasLink → href + linkLabel  
• (code) icon

## Do / Don't

Replaces the navy RoadmapGroup strip on Campus (Alaa, 8 Dec: match the reference). A11y: the lane is a &lt;section&gt; labelled by the title; the link has an accessible name ("View all strategic goals").
