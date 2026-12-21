---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"75:482","name":"TextInput · docs","page":"TextInput","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=75-482"}
covers: [{"set":"TextInput","id":"71:1644"}]
status: "stable"
exported: "2026-12-21"
source-hash: "sha256:cce4d63513d6ce9e"
body-hash: "sha256:a83efd8e62b4d2b0"
lint: []
---
## Overview

Use: single-line entry in forms, filters and search. For long text use Textarea; for picking from a list use Select.  
Types (kept from the old kit): default = leading icon in a grey addon box · iconInside = icon inside the field · phone = country code + number.  
Sizes: sm 32 · md 36 · lg 40 (control.height). Insights forms use 40 → lg.  
Text: body.md 14/20 at every size. Code renders 16px on mobile (stops iOS zoom). Arabic ar/body.md, dir=rtl, padding by inlineStart/End.  
States (as the old kit): default · focus (border.focus + focus/ringInput halo) · filled (border.emphasis, old kit "Active") · disabled (white field, border.disabled) · plus error (added, see Changes).  
Rules: always show a visible label (placeholder is not a label) · error text says how to fix it · required = "*" in text.error plus aria-required · phone number field stays dir="ltr" inside RTL pages.

More rules

• Error replaces the helper text — never both.  
• Clear (x) appears only when the field has a value.  
• Width fills the container (320 is the Figma default). Fields on one form row align to the grid.  
• Code: correct type + autocomplete (email, tel, name) so mobile keyboards and autofill work.  
• Placeholder is a format example ("e.g. name@gov.sy"), never the instruction — it disappears on typing.  
• Not built yet (not used in Insights): Textarea, character counter, password show/hide, prefix/suffix text. Add when a screen needs them.

## Changes from the reference

TextInput follows the old kit Input. Hover was removed to stay strict (not in the reference). readOnly was added on 1 Dec 2026 for values the system sets (e.g. a Platform A achievement score). Everything else that differs is listed here.

| Area | Old kit Input | NuLyne v1 | Why |
|---|---|---|---|
| Default border | #D9D9D9 | border.input #D9D9D9 (as Insights) | 22 Nov: Insights border kept at Alaa’s request (#808080 looked harsh). 1.41:1, below WCAG 3:1 — Mustafa to decide at delivery. (11 Nov: #808080, 3.95:1, approved by Mustafa.) |
| Placeholder and helper text | #A6A6A6 | text.placeholder / text.secondary #666666 | WCAG AA: 2.43 → 5.74:1. Approved by Mustafa. |
| Label text | #141414 | text.primary #212B37 | Near-black values merged into one token; same look. |
| Required "*" | #EF4444 | text.error #B91C1C | WCAG AA for the error colour (4.07 → 5.46). |
| State "Active" | Active | filled (border.input #D9D9D9 + text.primary, as the Insights screens) | Renamed: in CSS :active means pressed, so "active" would mislead code. |
| Focus | #435369 border + 4px halo at 25% | Same, as tokens border.focus + focus/ringInput | No visual change; now themeable for Dark mode. |
| Disabled text | #D9D9D9 / #CECECE / #CCCCCC | text.disabled #B3B3B3 | Three near-identical greys merged into one token. |
| Error state | not in the old kit | border.error + error message | Added: forms need validation feedback. |
| Sizes | one size (40) | sm 32 · md 36 · lg 40 | Added so inputs line up with Buttons (control.height). Insights screens use lg. |
| Arabic / RTL | — | dir=rtl variants, labelAr, inlineStart/End padding | Added for Arabic support. |
| Disabled field in Dark | — (no Dark mode) | bg.fieldDisabled → #435369 | Light stays white as the old kit; in Dark a white-equivalent field looked the same as default, so it uses the disabled fill. |
| Read-only state | not in the old kit (left out of the first v1 pass) | state=readOnly: field bg.surfaceSunken · border.input · value text.primary · label text.secondary | Added 1 Dec: a value set by the system (Score / Level from Platform A in ChangeElementDialog value) must look set, not disabled. Code: readOnly attribute, still focusable and copyable. |

## Anatomy

```jsx
<TextInput flag="Name=Saudi Arabia" placeholder="Enter text" hasAddonIcon trailingIcon={X} hasLabel hasLabelMeta={false} leadingIcon={Search} hasTrailingIcon hasLeadingIcon hasHelperText value="Sara Ali" hasAddonText={false} isRequired helperText="Helper text" type="default" size="lg">Label</TextInput>
```

1  Label (label.lg, Medium 14, as Insights weight) — always visible  
2  Required "*" (text.error)  
3  Field (control.height, radius.sm, border.input)  
4  Leading addon / icon (input.iconSize 16)  
5  Value or placeholder (body.md 14/20)  
6  Trailing icon — clear (x) only when filled  
7  Helper text (body.xs) — replaced by the error message

## Properties

| Figma property | Code prop | Values |
|---|---|---|
| type | —  (addon / leadingIcon / type="tel") | default · iconInside · phone |
| size | size | sm · md · lg (32/36/40) |
| state | —  (hover/focus come from the browser) | error · disabled · readOnly are props (readOnly = computed / system-set value) |
| label / labelAr | label | string (Arabic from i18n) |
| hasLabel | no label → aria-label required | boolean |
| isRequired | isRequired | boolean → "*" + aria-required |
| placeholder / Ar | placeholder | string — format example only |
| value / Ar | value / defaultValue | string |
| helperText / Ar + hasHelperText — also the error message in state=error | helperText | string |
| error state | error | string → message + aria-describedby |
| hasLeadingIcon + leadingIcon | leadingIcon | ReactNode (lucide) |
| hasTrailingIcon + trailingIcon | trailingIcon / onClear | ReactNode |
| dir | — (follows page dir) | ltr · rtl |

## Do / Don't

### Do

```jsx
<TextInput flag="Name=Saudi Arabia" leadingIcon={Search} value="Sara Ali" hasAddonIcon hasLabelMeta={false} hasTrailingIcon={false} hasLeadingIcon hasHelperText={false} hasAddonText={false} hasLabel placeholder="e.g. name@gov.sy" type="iconInside" size="lg">Email</TextInput>
```

Keep a visible label. The label tells users what to enter and stays visible while they type. Screen readers announce it.

### Don't

```jsx
<TextInput flag="Name=Saudi Arabia" leadingIcon={Search} value="Sara Ali" hasAddonIcon hasLabelMeta={false} hasTrailingIcon={false} hasLeadingIcon hasHelperText={false} hasAddonText={false} hasLabel={false} placeholder="Enter your email" type="iconInside" size="lg">Label</TextInput>
```

Don't use the placeholder as the only label. It disappears as soon as the user types, so they forget what the field was for. It is also low-contrast and often skipped by screen readers.

### Do

```jsx
<TextInput flag="Name=Saudi Arabia" hasHelperText={false} value="Sara Ali" hasAddonIcon hasLabel leadingIcon={Search} hasAddonText={false} hasTrailingIcon={false} hasLeadingIcon hasLabelMeta={false} placeholder="Enter text" type="default" size="lg">Label</TextInput>
```

Say what went wrong and how to fix it, e.g. "Enter a 10-digit number". Users fix it on the first try.

### Don't

```jsx
<TextInput flag="Name=Saudi Arabia" hasHelperText={false} value="Sara Ali" hasAddonIcon hasLabel leadingIcon={Search} hasAddonText={false} hasTrailingIcon={false} hasLeadingIcon hasLabelMeta={false} placeholder="Enter text" type="default" size="lg">Label</TextInput>
```

Don't write vague errors like "Invalid". The user has to guess what's wrong, which leads to repeated failures and support requests.

### Do

```jsx
<TextInput flag="Name=Saudi Arabia" hasAddonIcon hasAddonText={false} hasLabelMeta={false} hasLeadingIcon leadingIcon={Search} placeholder="Enter text" value="Sara Ali" hasTrailingIcon={false} hasHelperText={false} hasLabel type="default" size="lg">Label</TextInput>
<TextInput flag="Name=Saudi Arabia" hasAddonIcon hasAddonText={false} hasLabelMeta={false} hasLeadingIcon leadingIcon={Search} placeholder="Enter text" value="Sara Ali" hasTrailingIcon={false} hasHelperText={false} hasLabel type="default" size="lg">Label</TextInput>
```

Use one size for all fields in a form row. Heights and baselines line up, and the form reads as one group.

### Don't

```jsx
<TextInput flag="Name=Saudi Arabia" hasAddonIcon hasAddonText={false} hasLabelMeta={false} hasLeadingIcon leadingIcon={Search} placeholder="Enter text" value="Sara Ali" hasTrailingIcon={false} hasHelperText={false} hasLabel type="default" size="lg">Label</TextInput>
<TextInput leadingIcon={Search} flag="Name=Saudi Arabia" hasAddonText={false} hasLabelMeta={false} hasLabel value="Sara Ali" hasAddonIcon hasTrailingIcon={false} hasLeadingIcon hasHelperText={false} placeholder="Enter text" type="default" size="sm">Label</TextInput>
```

Don't mix sizes on one row. Misaligned heights look broken and suggest a hierarchy that doesn't exist.

### Do

```jsx
<TextInput flag="Name=Saudi Arabia" hasLeadingIcon value="Sara Ali" hasLabel hasHelperText={false} placeholder="Enter text" hasLabelMeta={false} hasTrailingIcon={false} hasAddonIcon hasAddonText={false} leadingIcon={Search} type="phone" size="lg">Label</TextInput>
```

Keep phone numbers left-to-right in Arabic (dir="ltr" on the field). Numbers are read in the same order in both languages.

### Don't

```jsx
<TextInput flag="Name=Saudi Arabia" hasLeadingIcon value="Sara Ali" hasLabel hasHelperText={false} placeholder="Enter text" hasLabelMeta={false} hasTrailingIcon={false} hasAddonIcon hasAddonText={false} leadingIcon={Search} type="phone" size="lg">Label</TextInput>
```

Don't let RTL reverse the digit groups. "456 123 0955" is a different number, and users will dial or submit it wrong.

## Pattern · Date field

A date is a TextInput pattern, not a new component: type=iconInside with a trailing calendar icon. Format DD-MM-YYYY, as in Insights ("16-02-2026"). The placeholder shows the format. A range is two fields, From and To, side by side. The calendar popover is not in v1; the icon is a button that will open it later, so keep it in the code as an IconButton with aria-label "Choose date". RTL: Latin digits (16 / 02 / 2026), the icon moves to the left and From stays first in reading order. Code: &lt;TextInput type="date-text" format="DD-MM-YYYY" /&gt; is for Ahmed and Hani to confirm (native &lt;input type="date"&gt; cannot show this format).

```jsx
<TextInput hasAddonText={false} flag="Name=Saudi Arabia" hasAddonIcon trailingIcon={Calendar} hasTrailingIcon hasLeadingIcon={false} hasHelperText={false} hasLabelMeta={false} hasLabel placeholder="DD-MM-YYYY" value="Sara Ali" type="iconInside" size="md">Start date</TextInput>
<TextInput hasAddonIcon hasAddonText={false} flag="Name=Saudi Arabia" placeholder="Enter text" hasLabelMeta={false} hasTrailingIcon hasHelperText={false} hasLeadingIcon={false} trailingIcon={Calendar} value="16-02-2026" hasLabel type="iconInside" size="md">Due date</TextInput>
<TextInput hasAddonIcon hasAddonText={false} flag="Name=Saudi Arabia" placeholder="Enter text" hasLabelMeta={false} hasTrailingIcon hasHelperText={false} hasLeadingIcon={false} trailingIcon={Calendar} value="01-01-2026" hasLabel type="iconInside" size="md">From</TextInput>
<TextInput hasAddonIcon hasAddonText={false} flag="Name=Saudi Arabia" placeholder="Enter text" hasLabelMeta={false} hasTrailingIcon hasHelperText={false} hasLeadingIcon={false} trailingIcon={Calendar} value="31-03-2026" hasLabel type="iconInside" size="md">To</TextInput>
<TextInput flag="Name=Saudi Arabia" hasAddonIcon value="Sara Ali" placeholder="Enter text" hasLabelMeta={false} trailingIcon={Calendar} hasAddonText={false} hasLeadingIcon={false} hasHelperText={false} hasTrailingIcon hasLabel type="iconInside" size="md">Label</TextInput>
<TextInput flag="Name=Saudi Arabia" hasAddonIcon value="Sara Ali" placeholder="Enter text" hasLabelMeta={false} trailingIcon={Calendar} hasAddonText={false} hasLeadingIcon={false} hasHelperText={false} hasTrailingIcon hasLabel type="iconInside" size="md">Label</TextInput>
<TextInput flag="Name=Saudi Arabia" hasAddonIcon value="Sara Ali" placeholder="Enter text" hasLabelMeta={false} trailingIcon={Calendar} hasAddonText={false} hasLeadingIcon={false} hasHelperText={false} hasTrailingIcon hasLabel type="iconInside" size="md">Label</TextInput>
```
