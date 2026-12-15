---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"84:2","name":"Link · docs","page":"Link","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=84-2"}
covers: [{"set":"Link","id":"69:28"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:68f8493d7f648ed9"
body-hash: "sha256:894255723415f599"
lint: []
---
## Overview

Text link for navigation: to another page, record or external site. Not in the old kit as a component; Insights has about 5 hand-styled links. 6 variants: state (default, hover, focus) × dir. 23 Nov: variant neutral = text.primary, no underline (underline on hover), icons icon.default — for stand-alone utility links such as “Forgot Password?” on Sign in (as Insights). Inside running text keep variant default, so links are not identified by colour alone.

Colour text.link #0081A1 (4.51:1, passes AA). Hover: text.linkHover + underline. Focus: focus.ring. Inherits the surrounding font size.

Link vs Button: Link goes somewhere (href). Button does something (submit, open dialog, delete). Use Button variant="link" when it should look like a link but performs an action.

RTL: labelAr, the trailing icon moves to the left; directional icons (arrow-right) must be mirrored in code.

## Anatomy

```jsx
<Link trailingIcon={ExternalLink} hasTrailingIcon hasLeadingIcon={false} variant="default">View all</Link>
<Link hasLeadingIcon={false} hasTrailingIcon={false} variant="default">View all</Link>
<Link hasLeadingIcon={false} hasTrailingIcon={false} variant="default">View all</Link>
```

1  Label: inherits font size; text.link; underline on hover  
2  Trailing icon (optional): link.iconSize 16, e.g. external-link for other sites  
3  Focus ring: focus.ring on :focus-visible

## Properties

| Figma property | Code prop | Values |
|---|---|---|
| label / labelAr | children | string |
| state · variant (default \| neutral) | — (hover / focus from the browser) | default · hover · focus |
| hasTrailingIcon + trailingIcon | external (adds icon + target="_blank" + rel) | boolean |
| — | href (required) | URL |
| dir | — (follows page dir) | ltr · rtl |
| hasLeadingIcon + leadingIcon | icon (start) | boolean; default chevron-left for back links ("‹ Back to Programs"), mirrored in RTL |

## Do / Don't

### Do

```jsx
<Link hasTrailingIcon={false} hasLeadingIcon={false} variant="default">View assessment report</Link>
```

Write link text that says where it goes. It makes sense out of context, which screen-reader users rely on when they list all links.

### Don't

```jsx
<Link hasTrailingIcon={false} hasLeadingIcon={false} variant="default">Click here</Link>
```

Don't write "Click here" or "Read more". Out of context it says nothing, and a page full of them is impossible to navigate by link list.

### Do

```jsx
<Link trailingIcon={ExternalLink} hasTrailingIcon hasLeadingIcon={false} variant="default">NCA guidelines</Link>
```

Mark links that open another site with the external-link icon. Users know they will leave the product.

### Don't

```jsx
<Link hasTrailingIcon={false} hasLeadingIcon={false} variant="default">NCA guidelines</Link>
```

Don't open external sites in a new tab without warning. Users lose their place and the back button stops working as expected.
