---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"238:288","name":"Tag · docs","page":"Badge","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=238-288"}
covers: [{"set":"Tag","id":"237:272"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:394a3ac40fa08787"
body-hash: "sha256:69eae5b13217b840"
lint: []
---
## Overview

Tag · TagInput

Tag: a keyword the user added, with a remove button. TagInput: a field to add tags (TextInput + Add) with the added tags below. From the Insights New Pillar "Tags" field (951-14078).  
EntityTag · 30 Nov: size = sm (default: 16 letter box + code) | lg (32 letter box only, radius.md, letter label.md) — the entity icon in the Modal header (hasIcon).

Tag uses the Badge subtle info look (bg.infoSubtle, body.xs text.info, radius.sm, 24 high) plus a 16 remove button with a 12 ✕. States: default · hover (on ✕) · focus (on ✕) · disabled.

Rules: Badge = status the system sets (In Progress, Built-in); Tag = keywords the user adds and can remove · press Enter or Add to add · no duplicates; trim spaces · max ~20 characters per tag · tags wrap under the field, newest last · RTL: ✕ on the left, tags flow from the right.

Code: each tag is a list item; the ✕ is a &lt;button aria-label="Remove Governance"&gt;; Backspace in an empty field removes the last tag; announce "Governance added" / "removed" with aria-live.

## Changes from the reference

| Area | Insights | NuLyne v1 | Why |
|---|---|---|---|
| Tag | Badge #D0EDF4 + text #069ABD + x 12 (not a button) | Tag: bg.infoSubtle · text.info · remove button 16 with ✕ 12 | Same look as our Badge info; the ✕ must be a real button. |
| Field | input 40 high, radius 5, border #D9D9D9, placeholder 12 | TextInput md (36), no label | Existing component; same row height as the button. |
| Add button | 70 × 40, 11.4 Medium | Button primary md | Existing component. |
| Label | 12 Medium | body.md text.primary (TextInput label style) | Same as all form labels. |

## Anatomy

```jsx
<TagInput>Tags</TagInput>
```

1  Label: label.lg (Medium 14) text.primary  
2  TextInput md (no label) + Button secondary md "Add", gap space.xs  
3  Tags: wrap, gap space.xs  
4  Tag: bg.infoSubtle, radius.sm, padding space.xs / space.2xs, body.xs text.info  
5  Remove: 16 button, ✕ 12 icon.info; hover bg.primarySubtleHover

## Properties

| Component · Figma property | Code prop | Values |
|---|---|---|
| Tag · state | — (hover / focus from the browser) · disabled | default · hover · focus · disabled |
| Tag · label / labelAr | label | string |
| Tag · isRemovable | onRemove | boolean |
| TagInput · label / labelAr | label | string |
| all · dir | — (follows page dir) | ltr · rtl |

## Do / Don't

### Do

```jsx
<Tag isRemovable>Governance</Tag>
<Tag isRemovable>Risk</Tag>
<Tag isRemovable>ISO 27001</Tag>
```

Short keywords, one idea each. Users scan and remove them easily.

### Don't

```jsx
<Tag isRemovable>Governance and risk management for all departments</Tag>
<Tag isRemovable>In Progress</Tag>
```

Don't use tags for sentences or for statuses. Long tags wrap badly, and a removable "In Progress" looks like users can change the status.
