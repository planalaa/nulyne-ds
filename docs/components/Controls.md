---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"83:294","name":"Controls · docs","page":"Controls","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=83-294"}
covers: [{"set":"RatingOption","id":"735:408","section":"RatingOption · covered here"},{"set":"ColorSwatch","id":"790:565","section":"ColorSwatch · covered here"},{"set":"RatingScale","id":"735:459","section":"RatingScale · covered here"},{"set":"Checkbox","id":"66:107","via":"docs-map"},{"set":"Radio","id":"66:164","via":"docs-map"},{"set":"Toggle","id":"66:229","via":"docs-map"}]
status: "stable"
exported: "2026-12-16"
source-hash: "sha256:5bf172c8789e33ea"
body-hash: "sha256:31b8841d3b2df68a"
lint: ["held: disabled: code uses isDisabled; name held for front-end (F178)"]
---
## Overview

Checkbox · Radio · Toggle

·  Rebuilt from the old kit "Controls" (12 variants) and the Insights screens, which use the same look: white box with a grey border, indigo when checked.

·  Checkbox: 24 variants (checked false / true / indeterminate × default, hover, focus, disabled × dir). Radio: 16. Toggle: 16. Properties: hasLabel, label / labelAr.

·  Changes from the reference (approved): unchecked border #D9D9D9 → border.strong (#808080, 3:1); Toggle off track #E6E6E6 → bg.toggleOff (#808080); disabled now looks disabled (old kit kept indigo); added hover, focus and indeterminate.

·  Use Checkbox for multiple choices and table row selection (indeterminate = "some selected"). Radio for one choice from a short list. Toggle for a setting that applies immediately (no Save button).

·  Labels: body.md 14/20 in both languages, so rows keep the same height. The label is part of the hit area in code (&lt;label&gt;). In RTL the control sits on the right and the Toggle knob mirrors.

·  Sizes: checkbox.size and radio.size 20, toggle.width 32 × toggle.height 20, toggle.knobSize 16, checkbox.iconSize 16, radio.dotSize 8. Hover on checked uses bg.accentHover (indigo/700).

## Anatomy

```jsx
<Checkbox hasLabel checked="true">Checkbox</Checkbox>
<Checkbox hasLabel checked="indeterminate">Indeterminate + focus</Checkbox>
<Radio hasLabel checked="true">Radio</Radio>
<Toggle hasLabel checked="true">Toggle</Toggle>
```

1  Control: checkbox.size / radio.size (16), toggle.width × toggle.height; checked fill bg.accent (indigo), border border.strong  
2  Mark: check / minus icon (checkbox.iconSize), dot (radio.dotSize), knob (toggle.knobSize, bg.toggleKnob)  
3  Label: body.md 14/20 (Arabic ar/body/md); clicking the label toggles the control  
4  Focus ring: focus.ring on :focus-visible  
Gap control → label: space.xs. RTL: control on the right; Toggle knob on the left when on.

## Properties

| Figma property | Code prop | Values |
|---|---|---|
| Checkbox · checked | checked / defaultChecked + indeterminate | false · true · indeterminate |
| Radio · checked | checked (inside RadioGroup value) | false · true |
| Toggle · checked | checked / onChange | false · true; acts immediately |
| state | — (hover / focus from the browser) | disabled is a prop |
| label / labelAr | label | string; no label → aria-label required |
| hasLabel | label omitted | boolean |
| dir | — (follows page dir) | ltr · rtl |

## Do / Don't

### Do

```jsx
<Radio hasLabel checked="true">Monthly</Radio>
<Radio hasLabel checked="false">Quarterly</Radio>
<Radio hasLabel checked="false">Yearly</Radio>
```

Use Radio for one choice from a short list (2–5). All options are visible and only one can be picked.

### Don't

```jsx
<Checkbox hasLabel checked="true">Monthly</Checkbox>
<Checkbox hasLabel checked="false">Quarterly</Checkbox>
<Checkbox hasLabel checked="false">Yearly</Checkbox>
```

Don't use checkboxes for a single choice. Square boxes promise multiple selection, so users try to pick two and get confused.

### Do

```jsx
<Toggle hasLabel checked="true">Email notifications</Toggle>
```

Use Toggle for a setting that takes effect immediately, like turning notifications on. No Save button needed.

### Don't

```jsx
<Toggle hasLabel checked="true">I agree to the terms</Toggle>
```

Don't use Toggle inside a form that is submitted later, like accepting terms. Users expect a toggle to act at once; use a Checkbox.

### Do

```jsx
<Checkbox hasLabel checked="indeterminate">Select all</Checkbox>
<Checkbox hasLabel checked="true">Strategy</Checkbox>
<Checkbox hasLabel checked="false">Framework</Checkbox>
```

Use indeterminate on a parent when only some children are selected. Users see that the selection is partial.

### Don't

```jsx
<Checkbox hasLabel checked="true">Select all</Checkbox>
<Checkbox hasLabel checked="true">Strategy</Checkbox>
<Checkbox hasLabel checked="false">Framework</Checkbox>
```

Don't show the parent as fully checked when only some children are. Users assume everything is selected and act on the wrong set.

### Do

```jsx
<Checkbox hasLabel checked="false">Send me a copy</Checkbox>
```

Write labels as positive statements. Checked means yes, so the meaning is clear.

### Don't

```jsx
<Checkbox hasLabel checked="false">Don't send me a copy</Checkbox>
```

Don't use negative labels. Checking "Don't send" is a double negative, and users often get it wrong.

## RatingOption

RatingOption: covered by this container (it has no docs container of its own). One segment of a RatingScale: value (bodyStrong.md text.primary) + label (body.md text.secondary, Arabic font/ar/body/md) on one line, 48 high, 1px border.default divider on the start side. default bg.surface · hover bg.hover · selected bg.primary + text.onPrimary · focus focus.ring, drawn inside the segment.  
Code: &lt;RatingOption value label /&gt;

## ColorSwatch

ColorSwatch: covered by this container (it has no docs container of its own). Colour field for level scales: label + 40px swatch that opens the level palette (chart/level/1–5). Saves the token key, not a hex.  
Code: &lt;ColorSwatch label hasLabel level /&gt;

## RatingScale

RatingScale: covered by this container (it has no docs container of its own). Rating question answer (Insights take assessment 951-67213): title, 5 RatingOptions joined in one bordered row (1px border.default, radius.sm outer corners), summary bar (bg.unread, bodyStrong.xs text.onPrimarySubtle). Code: radiogroup; arrow keys move the selection.  
Code: &lt;RatingScale title hasSummary summary value onChange options /&gt;
