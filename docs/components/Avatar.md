---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"81:729","name":"Avatar · docs","page":"Avatar","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=81-729"}
covers: [{"set":"Avatar","id":"63:543"},{"set":"AvatarStatus","id":"63:38","section":"AvatarStatus · covered here"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:a406dce182cb5b28"
body-hash: "sha256:63763fac321a75e4"
lint: []
---
## Overview

Shows a person. Rebuilt from the old kit Avatar (60 variants) and the avatars in the Insights and Strategy screens. Circle, as used in Insights. 108 variants: type × variant × size × dir. Properties: initials / initialsAr, hasStatus (with the nested AvatarStatus: online / offline).

size

| size | px | Initials (EN / AR) | Icon | Status dot | From the screens / old kit |
|---|---|---|---|---|---|
| 3xs | 20 | label.xs 10 / ar.label.lg 14 | 12 | 8 | 20px avatars in Strategy rows |
| 2xs | 24 | label.xs 10 / ar.label.lg 14 | 16 | 8 | Old XSmall |
| xs | 28 | label.md 12 / ar.label.lg 14 | 16 | 8 | 28px avatars in Strategy rows |
| sm | 32 | label.md 12 / ar.label.lg 14 | 20 | 10 | Old Small (most used image avatar) |
| md (default) | 36 | label.lg 14 / ar.label.lg 14 | 20 | 10 | Header and list initials (most used); = control.height.md |
| lg | 40 | label.lg 14 / ar.label.lg 14 | 24 | 12 | Old Medium 38/40 |
| xl | 48 | title.sm 16 / ar.title.sm 16 | 24 | 12 | Old Large |
| 2xl | 64 | title.lg 20 / ar.title.lg 20 | 32 | 16 | Old XLarge 56 + XXLarge 64 |
| 3xl | 96 | heading.lg 36 / ar.heading.lg 36 | 48 | 20 | Old Huge 96 + XHuge 128 |

Rules

·  type=image: put the photo as the image fill of the "shape" layer in the instance. The grey user icon is only a placeholder until a photo is set.

·  variant: subtle (cyan tint, bg.infoSubtle + text.info) is the default; solid (bg.info + text.onPrimary) for emphasis. Other colours seen in the screens are mapped at migration.

·  Initials: one or two letters (first and last name). Arabic uses initialsAr and dir=rtl (Poppins has no Arabic letters).

·  Status (online / offline) sits at the bottom-end corner: bottom-right in LTR, bottom-left in RTL. Never use colour alone: pair it with text or a tooltip.

·  Accessibility: the avatar always carries the person's name (alt text for photos, aria-label for initials and icon).

·  Sizes come from avatar.size.*; sm, md and lg match control.height so avatars line up with buttons and inputs.

## Anatomy

```jsx
<Avatar hasStatus initials="AH" type="initials" variant="subtle" size="xl">AH</Avatar>
<Avatar initials="AH" hasStatus={false} type="icon" variant="subtle" size="xl" />
<Avatar initials="AH" hasStatus={false} type="image" variant="subtle" size="xl" />
```

1  Container: circle (radius.full), size avatar.size.* (3xs–3xl)  
2  Content: initials (1–2 letters), icon (avatar.iconSize) or photo  
3  Colour: subtle (bg.infoSubtle · text.info, Insights default) or solid  
4  Status dot (optional): avatar.statusSize, bottom-end corner, ring in bg.surface

## Properties

| Figma property | Code prop | Values |
|---|---|---|
| type | — (from data: src → image, name → initials, else icon) | initials · icon · image |
| variant | variant | subtle (default) · solid |
| size | size | 3xs · 2xs · xs · sm · md · lg · xl · 2xl · 3xl |
| initials / initialsAr | name (initials derived in code) | string; alt / aria-label = full name |
| hasStatus | status | online · offline (AvatarStatus) |
| dir | — (follows page dir) | ltr · rtl: status dot moves to bottom-left |

## Do / Don't

### Do

```jsx
<Avatar hasStatus={false} initials="AH" type="initials" variant="subtle" size="sm">AH</Avatar>
```

Sara Ali

Project manager

Show the full name next to the avatar. Initials alone are ambiguous, and screen readers need the name (alt or aria-label).

### Don't

```jsx
<Avatar hasStatus={false} initials="AH" type="initials" variant="subtle" size="sm">AH</Avatar>
```

Don't use an avatar alone where users need to know who it is. Two people with the same initials become indistinguishable.

### Do

```jsx
<Avatar hasStatus={false} initials="AH" type="initials" variant="subtle" size="sm">AH</Avatar>
<Avatar hasStatus={false} initials="AH" type="initials" variant="subtle" size="sm">AH</Avatar>
<Avatar hasStatus={false} initials="AH" type="initials" variant="subtle" size="sm">AH</Avatar>
```

Use one size per list or table. Rows stay aligned and scanning down a column is easy.

### Don't

```jsx
<Avatar hasStatus={false} initials="AH" type="initials" variant="subtle" size="xs">AH</Avatar>
<Avatar hasStatus={false} initials="AH" type="initials" variant="subtle" size="lg">AH</Avatar>
<Avatar hasStatus={false} initials="AH" type="initials" variant="subtle" size="sm">AH</Avatar>
```

Don't mix sizes in one list. Uneven avatars break row alignment and make some people look more important.

### Do

```jsx
<Avatar hasStatus initials="AH" type="initials" variant="subtle" size="md">AH</Avatar>
```

Use the status dot only when presence is useful (assignees, chat). Pair it with a text status where it matters.

### Don't

```jsx
<Avatar hasStatus initials="AH" type="initials" variant="subtle" size="md">AH</Avatar>
<Avatar hasStatus initials="AH" type="initials" variant="subtle" size="md">AH</Avatar>
<Avatar hasStatus initials="AH" type="initials" variant="subtle" size="md">AH</Avatar>
```

Don't show status on every avatar by default. It adds noise, and a green dot alone isn't readable for colour-blind users.

## AvatarStatus

AvatarStatus: covered by this container (it has no docs container of its own). Presence dot inside Avatar: online = bg.success, offline = icon.subtle; 2px bg.surface ring. Shown only with an Avatar; the status is also in the accessible name.  
Code: &lt;Avatar initials="SA" status="online" /&gt;
