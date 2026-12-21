---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"210:795","name":"Textarea · docs","page":"TextInput","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=210-795"}
covers: [{"set":"Textarea","id":"207:585"}]
status: "stable"
exported: "2026-12-21"
source-hash: "sha256:930f3fdcde19cc88"
body-hash: "sha256:ef2ffc181ba08514"
lint: []
---
## Overview

Multi-line text field for descriptions, notes and answers longer than one line. From the Insights "Description" field (Add Dimension 951-46391, Edit Recommendation 2092-18747).

Same label, required marker, states (default · focus · filled · error · disabled), colours and focus halo as TextInput. Min height 80 (textarea/minHeight); it grows with the text. Optional counter ("0/500 characters") inside the field, bottom end, as Insights.

Rules: use TextInput for one line (name, title) and Textarea when the answer can be longer · label above, never placeholder-only · show a counter only when there is a limit, and say the limit in the helper text · the error message replaces the helper text and says what to fix · RTL: label, text and helper align right, counter at the bottom left of the field, Latin digits.

Code: &lt;textarea rows="3"&gt; with a &lt;label for&gt;; resize: vertical only; helper / error linked with aria-describedby; aria-invalid="true" on error; the counter is announced with aria-live="polite".

## Changes from the reference

| Area | Insights | NuLyne v1 | Why |
|---|---|---|---|
| Height | 78 fixed | min 80 (textarea/minHeight), grows | Grows with the text; nearest size token. |
| Radius | 6 | radius.sm (4) | Same as TextInput; 6 is not on the scale. |
| Border | #D9D9D9 | border.input (default + filled) · state borders as TextInput | One field style. Insights border kept 22 Nov; Mustafa to decide at delivery. |
| Label | 12 Medium #212B37 | body.md text.primary | Same as TextInput (matched to the old kit). |
| Placeholder | 12 Regular #A6A6A6 | body.md text.placeholder | #A6A6A6 fails AA; same as TextInput. |
| Padding | 14 top · 12 start | space.sm all round | Spacing token. |
| Leading icon / clear ✕ | in the detached frame (hidden) | none | Not used on multi-line fields. |
| Counter | none | optional (hasCounter), inside the field at the bottom end as Insights 951-66591 | Needed when there is a character limit. |
| hasLabelMeta / labelMeta (6 Dec) | Strategy Analysis reference | boolean / text: Muted text after the label ("· needed to publish · max 2,000"). Also on TextInput. labelRow fills the width, gap space.2xs; RTL meta first and right-aligned; Arabic uses "،". | New in v0.5 (Strategy Analysis). |
| hasAddonText + addonText (7 Dec) | Project workspace reference | Text addon instead of the icon (AED, Hours, Leads), turn hasAddonIcon off. Used by ValueEntryRow. | New in v0.5 (Project workspace). |

## Anatomy

```jsx
<Textarea isRequired hasLabelMeta={false} hasCounter hasHelperText placeholder="Enter description" helperText="Max 500 characters" hasLabel value="Measures how well the organization aligns its plans with strategic goals.">Description</Textarea>
```

1  Label: label.lg (Medium 14) text.primary · required * text.error  
2  Field: bg.surface, border.input, radius.sm, padding space.sm, min height 80  
3  Text: body.md text.primary (placeholder text.placeholder), wraps  
4  Helper: body.xs text.secondary (error: text.error)  
5  Counter: body.xs text.secondary, inside the field at the bottom end (hasCounter)

## Properties

| Figma property | Code prop | Values |
|---|---|---|
| state | — (focus from the browser) · disabled · error | default · focus · filled · error · disabled |
| label / labelAr · hasLabel | label | string · boolean |
| isRequired | required | boolean |
| placeholder / placeholderAr | placeholder | string |
| value / valueAr | value | string |
| helperText / helperTextAr · hasHelperText — also the error message in state=error | helperText / error | string · boolean |
| hasCounter | maxLength (shows the counter) | boolean / number |
| dir | — (follows page dir) | ltr · rtl |

## Do / Don't

### Do

```jsx
<Textarea hasHelperText={false} hasLabel hasLabelMeta={false} value="Measures how well the organization aligns its plans with strategic goals." hasCounter={false} placeholder="Enter description" isRequired>Description</Textarea>
```

Say what to fix. Users know how to get past the error.

### Don't

```jsx
<Textarea hasHelperText={false} hasLabel hasLabelMeta={false} value="Measures how well the organization aligns its plans with strategic goals." hasCounter={false} placeholder="Enter description" isRequired>Description</Textarea>
```

Don't write "Invalid input". Users don't know what is wrong or how to fix it.

### Do

```jsx
<Textarea hasLabelMeta={false} helperText="Max 500 characters" hasCounter value="Measures how well the organization aligns its plans with strategic goals." placeholder="Enter description" hasHelperText hasLabel>Description</Textarea>
```

Show the limit and a counter only when there is a limit.
