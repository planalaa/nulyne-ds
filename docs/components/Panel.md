---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"408:2088","name":"Panel · docs","page":"Panel","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=408-2088"}
covers: [{"set":"Panel","id":"367:20"}]
status: "stable"
exported: "2026-12-21"
source-hash: "sha256:77b82c709b3cd6eb"
body-hash: "sha256:891de95c25370dfd"
lint: []
---
## Overview

Panel: the white container for one section of a page: a form section, a table, a list, a block of read-only details. An optional header holds the title, a description and an actions slot; the section itself goes in the content slot.

When to use: density=compact (padding space.md) for data: filters, tables, lists, history (Insights Pillar Library filters, Roles and Permissions, Assessments History). density=comfortable (padding space.lg) for form sections and read-only details (Assessment Information, Model Name / Description, Gap Analysis).

When not to use: one item in a repeated set is a Card. A single headline number is a StatCard. A chart is a ChartCard. Never put a Panel inside a Panel.

Panel vs Card: the difference is role, not border. Both are white, radius.md, with a 1px border and no shadow (14 Dec). A Card is one record in a repeated set (an &lt;article&gt; in a CardGrid, can be clickable as a whole). A Panel is one section of the page (a &lt;section&gt;, never repeated as an item, never clickable). If there could be a list of them, it is a Card.

Rules: turn the header off (hasHeader) when the PageHeader already names what the panel holds, e.g. Roles and Permissions. Header actions are secondary (Button secondary / link sm, Link “View all”); the page’s primary action stays in the PageHeader. Panels stack with space.lg and sit on the 12-column grid.

Code: &lt;Panel density="compact|comfortable" title description actions number icon tone&gt;…&lt;/Panel&gt; renders &lt;section aria-labelledby={titleId}&gt; with the title as &lt;h2&gt;. Padding, gap and radius come from tokens; layout uses padding-inline so RTL mirrors without extra code.

## Changes from the reference

| Area | Insights | NuLyne v1 | Why |
|---|---|---|---|
| Radius | 8 on most panels; 12 on the builder forms (New Pillar, Assessment Library, Assessment Builder) | radius.md (8) in both densities | One radius. 27 of the 37 panels audited already use 8 (decided 18 Nov). |
| Shadow / border | 0 6 16, spread 2, black 5% (form panels 0 5.4 14.4) | No shadow; 1px border.subtle (inside) | Card rule (14 Dec): every card and panel has a 1px border and no shadow. |
| Padding | 16 on data panels, 24 on form panels (some 20) | compact space.md · comfortable space.lg | Two fixed densities instead of free values. |
| Title | Mixed: 16 Medium, 14 SemiBold, 14 Medium | bodyStrong.lg text.primary; description body.sm text.secondary | One section heading style. |
| Header actions | Placed by hand, different positions | actions slot on the end (hasActions) | Same place on every panel; mirrors in RTL. |

## Anatomy

*Example (Panel): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=408-2157).*

1  header (hasHeader): title + description on the start side, actions on the end  
2  title / titleAr: bodyStrong.lg, text.primary  
3  description / descriptionAr (hasDescription): body.sm, text.secondary  
4  actions slot (hasActions): secondary actions, gap space.sm  
5  content slot: the section; gap = the density padding  
6  container: bg.surface, 1px border.subtle, radius.md, no shadow, padding space.md (compact) / space.lg (comfortable)

## Properties

| Figma | Code | Values |
|---|---|---|
| density (variant) | density | compact · comfortable |
| dir (variant) | follows the page dir | ltr · rtl (Figma only) |
| hasHeader | header shown when title is set | true · false |
| title / titleAr | title | text; one prop in code |
| hasDescription · description / descriptionAr | description | text, optional |
| hasActions · actions (slot) | actions | ReactNode: Button sm, Link |
| hasNumber · number (exposed Badge) | number | number; before the title |
| hasIcon · icon (exposed FeaturedIcon) | icon, tone | icon component; tone default info |
| content (slot) | children | ReactNode |

## Do / Don't

### Do

*Example (Panel): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=408-2242).*

Turn the header off when the PageHeader already says what the panel holds (Roles and Permissions). One title per piece of content is enough.

### Don't

*Example (Panel): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=408-2285).*

Don't put a Panel inside a Panel. A second bordered box adds a layer without meaning; use a sub-heading or a Divider inside the same Panel.
