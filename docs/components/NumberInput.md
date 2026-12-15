---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"248:942","name":"NumberInput · docs","page":"TextInput","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=248-942"}
covers: [{"set":"NumberInput","id":"247:1070"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:cbb7b7f6b5f0d6a5"
body-hash: "sha256:d4cc388e6d915169"
lint: []
---
## Overview

A field for small whole numbers with − and + buttons, e.g. a range "From 1 To 5", number of levels, weights. Not in Insights; follows the Strategy NumberInput (pill with round − / +) and is built only from our tokens.

Sizes sm · md · lg use control.height (32 / 36 / 40) so it lines up with inputs and buttons; step buttons numberInput.stepSize (20 / 24 / 28). States: default · focus (border.focus + focus.ringInput, as TextInput) · disabled · readOnly (value only, no buttons).

Rules: for small ranges where users nudge the value (1–20); for large or exact numbers (budget, percentage) use TextInput · always set min and max; − is disabled at min and + at max · put the label before the field (or above it in forms) · RTL: − on the right, + on the left, Latin digits.

Code: &lt;input type="number" inputmode="numeric" min max step&gt; (role spinbutton) with aria-label from the label; − / + are &lt;button aria-label="Decrease / Increase"&gt;; arrow keys step the value; typing is allowed and validated on blur.

## Changes from the reference

| Area | Strategy NumberInput | NuLyne v1 | Why |
|---|---|---|---|
| Reference | not in Insights or the old kit | built from Strategy's shape (Alaa, 12 Nov) | Needed for Blueprint; styling from our tokens. |
| Heights | lg 49 / md / sm | control.height sm 32 · md 36 · lg 40 | Lines up with TextInput and Button. |
| Buttons | 40 round, white with a black border | numberInput.stepSize 20 / 24 / 28: − bg.surfaceSunken icon.subtle · + bg.primarySubtle icon.link | Tokens; + reads as the main step. |
| Value | 30 black | body.sm / md / lg text.primary | Same text as fields. |
| States | disabled · readOnly | + focus (border.focus, focus.ringInput) | Keyboard users need focus. |

## Anatomy

```jsx
<NumberInput value="12" size="lg">12</NumberInput>
```

1  Container: bg.surface, border.input, radius.full, height control.height, padding space.2xs, gap space.xs  
2  Decrease: round numberInput.stepSize, bg.surfaceSunken, minus icon.subtle  
3  Value: body text.primary, centred, min 32 wide  
4  Increase: bg.primarySubtle, plus icon.link

## Properties

| Figma property | Code prop | Values |
|---|---|---|
| size | size | sm · md · lg |
| state | — (focus from the browser) · disabled · readOnly | default · focus · disabled · readOnly |
| value / valueAr | value (+ min, max, step) | number |
| dir | — (follows page dir) | ltr · rtl |

## Do / Don't

### Do

From

```jsx
<NumberInput value="1" size="md">1</NumberInput>
```

To

```jsx
<NumberInput value="5" size="md">5</NumberInput>
```

Use it for small ranges users adjust step by step, with clear min and max.

### Don't

Budget (SAR)

```jsx
<NumberInput value="250000" size="md">250000</NumberInput>
```

Don't use steppers for large or exact numbers. Nobody clicks + to reach 250,000; use a TextInput.
