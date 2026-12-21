---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"234:223","name":"ChoiceCard · docs","page":"Controls","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=234-223"}
covers: [{"set":"ChoiceCard","id":"233:323"}]
status: "stable"
exported: "2026-12-21"
source-hash: "sha256:9a75e5031dc72ae0"
body-hash: "sha256:2f1b75b205aee9c7"
lint: []
---
## Overview

An answer option shown as a bordered card, so the whole row is easy to click. From the Insights Take Assessment question card (951-66591). type=radio for one answer, type=checkbox for several.

States: default · hover (bg.hover) · focus (focus ring) · selected (bg.accentSubtle + border.accent, matching the checked control) · disabled. Optional description under the label.

Rules: use ChoiceCard for questions with 2–7 answers; more than 7 → Select · options stack vertically with gap space.sm, full width · labels are short and parallel ("Never · Annually · Monthly") · keep the order meaningful (low → high) · RTL: control on the right.  
ChoiceCard · 30 Nov: hasBadge (boolean, default off) + exposed Badge (outline neutral, e.g. “12 Participants”) on the end of radio / checkbox variants; RTL badge at the start. Used in Create New Strategy (workshop list, draft choice). Code: &lt;ChoiceCard badge={&lt;Badge/&gt;}&gt;.

Code: &lt;fieldset&gt; with &lt;legend&gt; = the question; each card is a &lt;label&gt; wrapping &lt;input type="radio|checkbox"&gt;; arrow keys move between radios; type="button" renders a &lt;button&gt; with aria-pressed for the selected state; focus ring on the card.

## Changes from the reference

| Area | Insights | NuLyne v1 | Why |
|---|---|---|---|
| Border | #E2E8F0, radius 6 | border.default, radius.sm | Field border tokens (3:1); 6 is not on the scale. |
| Padding / height | 16 / 20 · 55 high | space.md all round · 52 high | Spacing token. |
| Radio | 20, border #D1D5DB | Radio component (indicator only) | Reuses the existing control. |
| Label | 14 Regular #111827 | body.md text.primary | Token. |
| States | default only | hover · focus · selected · disabled | Needed for interaction and feedback. |
| Checkbox type | none | type=checkbox | For multi-answer questions. |
| Group container | card with padding 24, border #E5E7EB | not part of the component | Use Card or a plain section around the group. |
| size=compact (6 Dec) | Strategy Analysis reference | md \| compact: Compact radio row: label, inline description and badge in one line, optional trailing status (hasStatus / status / statusAr). RTL order fixed 7 Dec: control on the right, status at the far left. | New in v0.5 (Strategy Analysis). |

## Anatomy

```jsx
<ChoiceCard hasStatus={false} hasBadge={false} hasIcon={false} hasDescription description="Once every year" type="radio" size="md">Annually</ChoiceCard>
```

1  Card: bg.surface, border.default 1px, radius.sm, padding space.md, gap space.md  
2  Control: Radio or Checkbox (indicator only)  
3  Label: body.md text.primary  
4  Description (hasDescription): body.xs text.secondary  
5  Selected: bg.accentSubtle + border.accent

## Properties

| Figma property | Code prop | Values |
|---|---|---|
| type | type | radio · checkbox · button · tile |
| state | — (hover / focus from the browser) · checked · disabled | default · hover · focus · selected · disabled |
| label / labelAr | label | string |
| description / descriptionAr · hasDescription | description | string · boolean |
| hasIcon · icon (type=button) | icon | icon component, 16px, label colour |
| hasBadge · badge (exposed Badge) | badge | Badge element · boolean |
| hasStatus · status / statusAr | status | string · boolean |
| size | size | md · compact |
| dir | — (follows page dir) | ltr · rtl |

## Do / Don't

### Do

Are all network connections encrypted?

```jsx
<ChoiceCard hasStatus={false} hasIcon={false} hasBadge={false} hasDescription={false} type="radio" size="md">Never</ChoiceCard>
<ChoiceCard hasStatus={false} hasBadge={false} hasIcon={false} hasDescription={false} type="radio" size="md">Annually</ChoiceCard>
<ChoiceCard hasStatus={false} hasIcon={false} hasBadge={false} hasDescription={false} type="radio" size="md">Semi-annually</ChoiceCard>
<ChoiceCard hasStatus={false} hasIcon={false} hasBadge={false} hasDescription={false} type="radio" size="md">Quarterly</ChoiceCard>
<ChoiceCard hasStatus={false} hasIcon={false} hasBadge={false} hasDescription={false} type="radio" size="md">Monthly</ChoiceCard>
```

Stack the options full width in a logical order. Users compare them at a glance and click anywhere on the card.

### Don't

```jsx
<ChoiceCard hasStatus={false} hasIcon={false} hasBadge={false} hasDescription={false} type="radio" size="md">Never</ChoiceCard>
<ChoiceCard hasStatus={false} hasBadge={false} hasIcon={false} hasDescription={false} type="radio" size="md">Annually</ChoiceCard>
<ChoiceCard hasStatus={false} hasIcon={false} hasBadge={false} hasDescription={false} type="radio" size="md">Semi-annually</ChoiceCard>
```

Don't squeeze options side by side. Labels wrap, the order is unclear, and it breaks on small screens.
