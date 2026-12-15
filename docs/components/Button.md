---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"80:931","name":"Button · docs","page":"Button","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=80-931"}
covers: [{"set":"Button","id":"51:980"},{"set":"IconButton","id":"51:1581","section":"IconButton · covered here"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:0a291d78dc0869cf"
body-hash: "sha256:6c5147c430112913"
lint: ["held: disabled: code uses isDisabled; name held for front-end (F178)"]
---
## Overview

Button · IconButton

Rebuilt from the old kit Button (256 variants) and the Insights and Strategy screens. Text, icons and loading are properties; variants are only variant, size and state. Every colour, size, padding and radius comes from a token. Code: &lt;Button&gt; and &lt;IconButton&gt;, same props.

variant

| variant | Use for | Old kit style | Strategy Button |
|---|---|---|---|
| primary | The main action on a page or dialog (Save, Create). One per area. | Secondary | Primary |
| secondary | Supporting actions next to primary; filters and toolbars. Label text.onPrimarySubtle (darker teal in Light, 6.0:1), 22 Nov. | Secondary-Ghost | Secondary |
| outline | Secondary actions that need more weight than secondary. | Secondary-outline | Ghost |
| neutral | Quiet actions on white: header buttons, table toolbars, pagination. | Primary-Outine |  |
| ghost | Lowest emphasis, dark text: "Previous / Next", inline actions. | Primary-Link |  |
| link | Action that reads as a link inside text or cards. | Secondary-Link |  |
| brand | Navy filled. Rare: brand moments only. | Primary |  |
| brandSubtle | Navy tint. Row actions (⋮) and compact tools, mostly as IconButton. | Primary-Ghost |  |
| error | Destructive confirm only: "Delete User", "Remove". New (12 Nov). | — | — |
| errorSubtle (IconButton) | Delete in table rows and lists: red tint, red icon. New (12 Nov). | Insights table delete (#FFE6E6) | — |
| successSubtle | Action inside a success Alert ("Undo"). Green tint, label text.onSuccessAction. New (22 Nov). | — | — |
| warningSubtle | Action inside a warning Alert ("Normalize Weights"). Amber tint, label text.onWarningAction. New (22 Nov). | — | — |
| errorSubtle | Action inside an error Alert ("Fix weights"). Red tint; fixes a problem, never deletes. New (22 Nov). | — | — |
| errorOutline | Delete next to neutral actions, e.g. in a detail-page header. White, grey border, red label and icon. New (24 Nov). | — | — |

size

| size | Height (control.height) | Padding start / end | Text style | Icon (Button / IconButton) | Old kit |
|---|---|---|---|---|---|
| sm | 32 | 8 · start / end | body.xs 12/16 | 16 / 16 | Small, XSmall (26 → 32) |
| md (default) | 36 | 12 · start / end | body.md 14/20 | 20 / 20 | Medium (text was 12) |
| lg | 40 | 12 · start / end | body.lg 16/24 | 20 / 24 | Large |

Rules

·  One primary button per area. Pair it with secondary, outline or neutral, never with another primary.

·  Labels are short verbs in sentence case ("Save changes", "Add assessment"). No full stops.

·  Disabled buttons keep their place; explain why in a tooltip when it isn't obvious.

·  IconButton always needs an accessible name in code (aria-label) and a tooltip on hover.

·  Buttons sit on the same row as inputs and selects: all use control.height, so sizes match (sm with sm, md with md).

·  RTL: use dir=rtl. Order reverses (leading icon on the right), padding uses button.padding.inlineStart / inlineEnd so start is the right side, the text is the labelAr property and uses font/ar/body (sm and md 14/20, lg 16/24, never below 14px). Directional icons (chevrons, arrows) mirror; plus, x and ⋮ don't. In code there is no dir prop: the button follows the page dir.

·  Focus: focus.ring on :focus-visible — a 2px gap in bg.surface, then a solid 2px ring in border.focus (7.8:1). Outline, ghost and link get a bg.surface fill in the focus state so the ring can render. States: default, hover, focus, pressed, disabled. Loading: isLoading on Button (turn the leading icon off); swap the icon to loader-circle on IconButton.

·  Destructive actions: Button error only inside ConfirmDialog (intent=destructive), and IconButton errorSubtle for delete in table rows. Never use red for actions that are not destructive, and never confirm a delete with primary.

## Changes from the reference

| Area | Reference (old kit · Insights) | NuLyne v1 | Why |
|---|---|---|---|
| Delete confirm | primary cyan "Delete User" (Insights 951-73556) | Button error: bg.error · hover bg.errorHover · pressed bg.errorPressed · text.onPrimary | Destructive must not look like Save (Alaa, 12 Nov). AA 4.8:1 light, 7.4:1 dark. |
| Row delete | #FFE6E6 square, red icon (old kit Table) | IconButton errorSubtle: bg.errorSubtle · hover bg.errorSubtleHover · icon.error<br>Button secondary label + icon: text.onPrimarySubtle (Light secondary/900 #005974, 6.0:1 on white; Dark secondary/400). Changed 22 Nov from text.link (3.45:1).<br>Button successSubtle / warningSubtle / errorSubtle (Alert actions only): bg.&lt;tone&gt;Action · hover / pressed bg.&lt;tone&gt;ActionHover · label + icon text.on&lt;Tone&gt;Action · disabled as secondary. All ≥ 4.5:1 in Light and Dark. errorSubtle is for fixing a problem, not for deleting (use error in ConfirmDialog).<br>Button errorOutline (24 Nov, from Strategy Workshop Details): bg.surface + border.default like neutral; label text.error, icons icon.error; hover bg.errorSubtle; disabled as neutral. A destructive action beside neutral actions (Delete in a detail header). Confirm with ConfirmDialog destructive. | Same look as the reference, on tokens (Alaa, 12 Nov). |
| Dialog Cancel | white, grey border #BFBFBF, black text (951-72324) | Button neutral | Existing variant, exact match. |

## Anatomy

```jsx
<Button leadingIcon={Plus} hasTrailingIcon hasLeadingIcon trailingIcon={ChevronDown} variant="primary" size="lg">Button</Button>
<Button hasLeadingIcon hasTrailingIcon={false} leadingIcon={Plus} variant="primary" size="lg">Button</Button>
<Button leadingIcon={Plus} hasTrailingIcon={false} hasLeadingIcon isLoading variant="primary" size="lg">Button</Button>
```

1  Container: height control.height, padding button.padding.inlineStart / inlineEnd, radius.sm  
2  Leading icon (optional): button.iconSize, same colour as the label  
3  Label: body.md (sm: body.xs, lg: body.lg); labelAr for Arabic  
4  Trailing icon (optional): e.g. chevron-down for menus  
5  Focus ring: focus.ring on :focus-visible (2px gap + 2px border.focus)  
6  Loading: spinner replaces the leading icon; width stays the same

## Properties

| Figma property | Code prop | Values |
|---|---|---|
| variant | variant | primary · secondary · outline · neutral · ghost · link · brand · brandSubtle · error · successSubtle · warningSubtle · errorSubtle · errorOutline |
| size | size | sm · md · lg (32/36/40), default md |
| state | — (hover / focus / pressed come from the browser) | disabled is a prop |
| dir | — (follows page dir) | ltr · rtl |
| label / labelAr | children | string (Arabic from i18n) |
| hasLeadingIcon + leadingIcon | leadingIcon | ReactNode (lucide) |
| hasTrailingIcon + trailingIcon | trailingIcon | ReactNode (lucide) |
| isLoading | isLoading | boolean → spinner + aria-busy, clicks blocked |
| IconButton · icon | icon + aria-label (required) | ReactNode + string; add a Tooltip |
| IconButton · variant / size / state | variant / size | same values as Button; square 32 / 36 / 40 |

## Do / Don't

### Do

```jsx
<Button hasTrailingIcon={false} hasLeadingIcon leadingIcon={Plus} variant="neutral" size="md">Cancel</Button>
<Button hasLeadingIcon leadingIcon={Plus} hasTrailingIcon={false} variant="primary" size="md">Save changes</Button>
```

Use one primary button per area, paired with a quieter one. Users see the main action at a glance.

### Don't

```jsx
<Button hasLeadingIcon leadingIcon={Plus} hasTrailingIcon={false} variant="primary" size="md">Cancel</Button>
<Button hasLeadingIcon leadingIcon={Plus} hasTrailingIcon={false} variant="primary" size="md">Save changes</Button>
```

Don't put two primary buttons side by side. Both compete for attention, so users can't tell which action matters and may pick the wrong one.

### Do

```jsx
<Button hasLeadingIcon leadingIcon={Plus} hasTrailingIcon={false} variant="primary" size="md">Add assessment</Button>
```

Write a short verb in sentence case that says what will happen. Users know the result before they click.

### Don't

```jsx
<Button hasLeadingIcon leadingIcon={Plus} hasTrailingIcon={false} variant="primary" size="md">Click here to submit the form.</Button>
```

Don't write vague or long labels with full stops. "Click here" says nothing out of context, and screen-reader users hear a list of identical links.

### Do

```jsx
<Button leadingIcon={Plus} hasLeadingIcon hasTrailingIcon={false} variant="neutral" size="sm">Export</Button>
<Button hasTrailingIcon={false} leadingIcon={Plus} hasLeadingIcon variant="primary" size="sm">Apply</Button>
```

Use the same size for buttons that sit together, matching inputs on the same row (sm with sm). Heights line up.

### Don't

```jsx
<Button leadingIcon={Plus} hasLeadingIcon hasTrailingIcon={false} variant="neutral" size="sm">Export</Button>
<Button leadingIcon={Plus} hasTrailingIcon={false} hasLeadingIcon variant="primary" size="lg">Apply</Button>
```

Don't mix sizes in one group. Uneven heights look broken and suggest a hierarchy that isn't there.

### Do

```jsx
<Button leadingIcon={Plus} hasTrailingIcon={false} hasLeadingIcon variant="outline" size="md">Edit</Button>
<Button leadingIcon={Plus} hasTrailingIcon={false} hasLeadingIcon variant="secondary" size="md" isDisabled>Publish</Button>
```

Keep disabled buttons in place and explain why in a tooltip, e.g. "Complete all required fields to publish".

### Don't

```jsx
<Button hasTrailingIcon={false} hasLeadingIcon leadingIcon={Plus} variant="outline" size="md">Edit</Button>
```

Don't hide a button when it can't be used. The layout jumps, and users don't learn the action exists or what unlocks it.

### Do

```jsx
<Button hasTrailingIcon={false} hasLeadingIcon={false} variant="neutral" size="md">Cancel</Button>
<Button hasTrailingIcon={false} hasLeadingIcon={false} variant="error" size="md">Delete User</Button>
```

Use error only for the action that destroys data, inside the confirm dialog. Red tells users to stop and read.

### Don't

```jsx
<Button hasTrailingIcon={false} hasLeadingIcon={false} variant="neutral" size="md">Cancel</Button>
<Button hasTrailingIcon={false} hasLeadingIcon={false} variant="error" size="md">Save changes</Button>
```

Don't use error for a normal action like "Save". Users learn to ignore red, and real warnings stop working.

## IconButton

IconButton: covered by this container (it has no docs container of its own). Icon-only action: row actions ⋮, close, edit, refresh, theme and language toggles. 9 of Button's 13 variants (primary · secondary · outline · neutral · ghost · link · brand · brandSubtle · errorSubtle), same states as Button. Square, sized by control.height: sm 32 · md 36 · lg 40; icon 16 / 20 / 24. Always give it an accessible name (aria-label) and a tooltip on hover. Loading: the icon swaps to loader-circle.  
Code: &lt;IconButton variant="brandSubtle" size="sm" icon="ellipsis-vertical" aria-label="More actions" /&gt;
