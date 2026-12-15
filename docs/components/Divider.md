---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"84:144","name":"Divider · docs","page":"Divider","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=84-144"}
covers: [{"set":"Divider","id":"69:32"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:0ee276e7d6c4d796"
body-hash: "sha256:292a9bd91b148997"
lint: []
---
## Overview

A 1px line that separates groups of content. Not in the old kit as a component; Insights draws lines by hand in #E6E6E6 / #F0F0F0, both now border.subtle.

2 variants: orientation horizontal (fills the container width) and vertical (fills the parent height, for toolbars and inline groups). Weight borderWidth.default (1px).

Decorative: role="separator" only when it separates real sections; otherwise aria-hidden. RTL needs no change.

## Anatomy

```jsx
<Divider orientation="horizontal" />
```

Edit

```jsx
<Divider orientation="vertical" />
```

Delete

1  Line: borderWidth.default (1px), border.subtle  
2  Horizontal: width fills the container  
3  Vertical: height fills the parent row

## Properties

| Figma property | Code prop | Values |
|---|---|---|
| orientation | orientation | horizontal (default) · vertical |
| — | decorative | boolean → aria-hidden vs role="separator" |

## Do / Don't

### Do

General settings

```jsx
<Divider orientation="horizontal" />
```

Notifications

Use dividers between groups that are otherwise hard to tell apart. Spacing does most of the work, the line confirms it.

### Don't

Name

```jsx
<Divider orientation="horizontal" />
```

Email

```jsx
<Divider orientation="horizontal" />
```

Role

```jsx
<Divider orientation="horizontal" />
```

Status

```jsx
<Divider orientation="horizontal" />
```

Don't put a line after every item. Too many lines create visual noise and make the content harder to scan; use spacing instead.
