---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"81:397","name":"Badge · docs","page":"Badge","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=81-397"}
covers: [{"set":"Badge","id":"58:260"},{"set":"EntityTag","id":"941:792","section":"EntityTag · covered here"},{"set":"TagInput","id":"237:363","section":"TagInput · covered here"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:e5d7db731242232a"
body-hash: "sha256:0073518911c39039"
lint: []
---
## Overview

Short status or category label, not interactive. Rebuilt from the old kit Badge (21 variants) and the Insights and Strategy screens. Variants: variant × tone × dir (42). Properties: label / labelAr, hasLeadingIcon, hasTrailingIcon, leadingIcon, trailingIcon. Code: &lt;Badge variant tone&gt;.

tone and variant

| tone | Old kit Variant | subtle (bg · text) | outline (border) | solid (bg · text) |
|---|---|---|---|---|
| neutral | Neutral | bg.neutralSubtle · text.primary | border.default | bg.neutral · text.onPrimary |
| brand | Primary (navy) | bg.brandSubtle · text.brand | border.brand | bg.brand · text.onPrimary |
| info | Secondary (cyan) | bg.infoSubtle · text.info | border.info | bg.info · text.onPrimary |
| success | Success | bg.successSubtle · text.success | border.success | bg.success · text.onPrimary |
| warning | Warning | bg.warningSubtle · text.warning | border.warning | bg.warning · text.onWarning |
| error | Error | bg.errorSubtle · text.error | border.error | bg.error · text.onPrimary |
| accent | New (purple → indigo) | bg.accentSubtle · text.accent | border.accent | bg.accentStrong · text.onPrimary |

variant: subtle = old Ghost (default, most used) · outline = old Outline (bg.surface) · solid = old Fill (not used in the screens today, kept from the reference).

Rules

·  Pick the tone by meaning in its context, not by colour. Status-to-tone mapping for existing screens is approved per context at migration (the screens use the same colour for different meanings today).

·  Height: 24 in every language (badge.height), text centred. English body.xs 12/16 Regular, Arabic font/ar/body/md 14/20. Padding inline 8 (space.xs), radius.sm. Icons 12 (badge.iconSize), gap 4. Old badge was 23px.

·  Arabic (dir=rtl): labelAr, 14/20 inside the same 24px height (Plex Arabic reads smaller than Poppins, so 14 ≈ the English 12). The same height keeps table rows identical in both languages.

·  Never rely on colour alone: the label text carries the meaning. Keep labels to one or two words.

·  Badges don't take focus or hover. If it needs to be clicked or removed, use a Tag (later) or a Button.

## Anatomy

```jsx
<Badge hasTrailingIcon={false} hasLeadingIcon leadingIcon={Check} variant="subtle" tone="success">Completed</Badge>
<Badge hasLeadingIcon={false} hasTrailingIcon={false} variant="outline" tone="info">In progress</Badge>
<Badge hasLeadingIcon={false} hasTrailingIcon={false} variant="solid" tone="error">Overdue</Badge>
```

1  Container: badge.height 24, radius.full, padding space.xs; bg by tone (subtle / solid) or border (outline)  
2  Leading icon (optional): badge.iconSize, same colour as the text  
3  Label: body.xs 12/16 (Arabic ar/body/md 14/20, same height)  
4  Trailing icon (optional)

## Properties

| Figma property | Code prop | Values |
|---|---|---|
| variant | variant | subtle (default) · outline · solid |
| tone | tone | neutral · brand · info · success · warning · error · accent |
| dir | — (follows page dir) | ltr · rtl |
| label / labelAr | children | string (Arabic from i18n) |
| hasLeadingIcon + leadingIcon | leadingIcon | ReactNode (lucide) |
| hasTrailingIcon + trailingIcon | trailingIcon | ReactNode (lucide) |
| — | not interactive | clickable filters need a Chip / Tag (later) |

## Do / Don't

### Do

```jsx
<Badge hasTrailingIcon={false} hasLeadingIcon={false} variant="subtle" tone="success">Completed</Badge>
<Badge hasLeadingIcon={false} hasTrailingIcon={false} variant="subtle" tone="info">In progress</Badge>
<Badge hasLeadingIcon={false} hasTrailingIcon={false} variant="subtle" tone="warning">Pending</Badge>
```

Pick the tone by meaning: success for done, warning for needs attention, error for failed or overdue. Users read status at a glance.

### Don't

```jsx
<Badge hasTrailingIcon={false} hasLeadingIcon={false} variant="subtle" tone="error">Completed</Badge>
<Badge hasTrailingIcon={false} hasLeadingIcon={false} variant="subtle" tone="success">Overdue</Badge>
```

Don't pick tones for looks. A red "Completed" or a green "Overdue" sends the opposite message, and users misread the status.

### Do

```jsx
<Badge hasTrailingIcon={false} hasLeadingIcon leadingIcon={Check} variant="subtle" tone="success">Approved</Badge>
<Badge hasTrailingIcon={false} leadingIcon={Check} hasLeadingIcon variant="subtle" tone="error">Rejected</Badge>
```

Always keep a text label, and add an icon when colour carries meaning. Colour-blind users still get the status (WCAG 1.4.1).

### Don't

```jsx
<Badge hasTrailingIcon={false} hasLeadingIcon={false} variant="subtle" tone="success">   </Badge>
<Badge hasTrailingIcon={false} hasLeadingIcon={false} variant="subtle" tone="error">   </Badge>
```

Don't rely on colour alone, like empty coloured pills. Users who can't tell red from green get no information.

### Do

```jsx
<Badge hasTrailingIcon={false} hasLeadingIcon={false} variant="subtle" tone="neutral">Draft</Badge>
<Badge hasLeadingIcon={false} hasTrailingIcon={false} variant="solid" tone="error">Overdue</Badge>
```

Use solid only for the one status that must stand out, with subtle for the rest. Emphasis keeps its meaning.

### Don't

```jsx
<Badge hasTrailingIcon={false} hasLeadingIcon={false} variant="solid" tone="info">Draft</Badge>
<Badge hasTrailingIcon={false} hasLeadingIcon={false} variant="solid" tone="success">Active</Badge>
<Badge hasLeadingIcon={false} hasTrailingIcon={false} variant="solid" tone="error">Overdue</Badge>
```

Don't make every badge solid. When everything is loud nothing stands out, and tables become hard to scan.

### Do

```jsx
<Badge hasLeadingIcon={false} hasTrailingIcon={false} variant="subtle" tone="info">In progress</Badge>
```

Keep labels to one or two words. Badges sit in table cells and cards, where space is tight.

### Don't

```jsx
<Badge hasLeadingIcon={false} hasTrailingIcon={false} variant="subtle" tone="info">This assessment is currently in progress</Badge>
```

Don't write sentences in a badge. It wraps or truncates, and a badge is a label, not a message. Use helper text or an Alert instead.

## EntityTag

EntityTag: covered by this container (it has no docs container of its own). Reference to a parent Strategy element inside a cell or list: letter square (P Pillar · G Goal · E Enabler, colour from entityTag/*) + code and name (“P3”, “EN1 · Employees”). Read-only. Code: &lt;EntityTag type="pillar"…  
Code: &lt;EntityTag label type size /&gt;

## TagInput

TagInput: covered by this container (it has no docs container of its own). Add free-text tags: TextInput + Add button (Enter also adds) + the added Tags below. Code: Backspace in an empty input removes the last tag; announce "Tag added / removed" with aria-live.  
Code: &lt;TagInput label value onChange placeholder addLabel /&gt;
