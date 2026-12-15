---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"890:1128","name":"ToggleSection · docs","page":"ToggleSection","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=890-1128"}
covers: [{"set":"ToggleSection","id":"888:287"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:15f371f7e71c2e1d"
body-hash: "sha256:83bd0695dbbf908d"
lint: []
---
## Overview

ToggleSection: an optional part of a form, switched on by a Toggle. A bordered box with Toggle + title + description; when on, its content shows inside the box (usually a TableField).  
ToggleSection · 30 Nov: hasAction + exposed action (Button primary md, plus, e.g. “Add Goal”) on the end of the header; disabled with the section. The content slot can hold a full list (FilterBar labelled + table + Pagination), as the Strategy Builder Overview. Code: &lt;ToggleSection action={&lt;Button&gt;Add Goal&lt;/Button&gt;}&gt;. Swapped button icons must keep the button’s icon token (icon.onPrimary).

When to use: optional settings that bring their own fields when turned on: “Align with Organization Strategy” and “Contribute with Programs” on the workshop configuration (435:14715, 435:23024) and the Strategy Builder overview (441:8042).

When not to use: a single yes / no setting with nothing behind it (a Toggle field), choosing between options (ChoiceCard, radio), hiding long content to save space (Disclosure).

Rules: sits inside a FormSection, after the fields it depends on. The title says what turning it on does; the description explains the effect. Off = only the header; the content is hidden, not disabled. Rows already added are kept and come back when it is turned on again (Alaa, 25 Nov).

Code: the Toggle is a &lt;button role="switch" aria-checked&gt; labelled by the title and described by the description (aria-describedby); aria-controls points to the content region; content is not rendered (or hidden) when off.

## Changes from the reference

| Area | Strategy reference | NuLyne v1 | Why |
|---|---|---|---|
| Layout | Bordered box inside “Workshop Details” with Toggle + title + description; table inside when on (435:23024) | Same: border.default, radius.md, padding space.md, gap space.md | Alaa, 25 Nov: option A (as the reference) |
| Toggle | Teal switch, custom size | Toggle (existing component), no label; the title is its label | Existing component |
| Title / description | 14 Medium / 12 Regular grey | bodyStrong.md text.primary / body.sm text.secondary | Tokens |
| Content | Grey header bar table | TableField (option B) in the content slot | One table style |
| Off state | Header only | checked=false: content slot hidden | Same as the reference |
| Header action when off | “+ Add Goal” stays visible | Action shown but disabled while the section is off | Alaa 1 Dec (B): nothing can be added to a section that is switched off; the button stays in place so the layout does not jump. |

## Anatomy

*Example (ToggleSection): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=890-1389).*

1  box: border.default 1px, radius.md, padding space.md, gap space.md (no fill; sits on the FormSection surface)  
2  header: Toggle (checked from the variant, no label) + titleBlock, gap space.sm  
3  titleBlock: title bodyStrong.md text.primary, description body.sm text.secondary (hasDescription), gap space.2xs  
4  content (slot): shown when checked; default a TableField

## Properties

| Figma | Code | Values |
|---|---|---|
| checked (variant) | checked, onCheckedChange | true · false |
| title / titleAr | title | string |
| description / descriptionAr + hasDescription | description | string, optional |
| content (slot) | children | TableField or any fields |
| dir | — (follows page dir) | ltr · rtl |
| state (variant) | disabled (boolean) | default · disabled — disabled only with checked=false: Toggle disabled, title text.disabled, description text.secondary (explains why) |
| hasStatus + status (Badge, exposed) | status | subtle warning, e.g. “No strategy yet” (Strategy 435:14430) |
| hasAction + action (Button, exposed) | action | Button primary md + plus icon (icon.onPrimary), e.g. “Add Goal”. checked=false or state=disabled → action disabled. |

## Do / Don't

### Do

*Example (ToggleSection): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=890-1539).*

Name the outcome in the title (“Contribute with Programs”) and show what it adds right below the header when on.

### Don't

```jsx
<ToggleSection hasDescription={false} hasAction={false} content="[object Object]" hasStatus={false} title="Programs" checked="false">Programs</ToggleSection>
```

Don’t use a bare noun with no description: users can’t tell what turning it on does. Don’t nest a ToggleSection inside another one.
