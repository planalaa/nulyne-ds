---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"214:23","name":"Top bar · docs","page":"Top bar","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=214-23"}
covers: [{"set":"CountBadge","id":"213:7","section":"CountBadge · covered here"},{"set":"NotificationItem","id":"219:375","section":"NotificationItem · covered here"},{"set":"TopBar","id":"213:67","via":"docs-map"}]
status: "stable"
exported: "2026-12-16"
source-hash: "sha256:d19fc04403be0af0"
body-hash: "sha256:b0bc614a13d803cc"
lint: []
---
## Overview

TopBar · CountBadge

The bar at the top of every screen, next to the Sidebar. It names the page and holds global actions. Rebuilt from the Insights header (951-41592, 951-26371).

Start: page title (title.lg) and subtitle (body.xs). End: notifications bell with CountBadge · theme toggle (moon / sun) · language switch · user (name title.xs, role body.xs, Avatar md 36). Icon buttons are IconButton neutral md, gap space.sm; groups gap space.lg.

Rules: the title is the page name, the same as the active Sidebar item · only global actions here; page actions (Add, Export) go in the page header below · CountBadge shows the unread number, "9+" above 9, and disappears at 0 · the user block opens a Menu (Profile, Settings, Log out) · the language switch flips the whole layout to RTL · RTL: title on the right, actions and user on the left.

Code: &lt;header role="banner"&gt;; every icon button has aria-label ("Notifications, 4 unread", "Switch to dark mode", "العربية"); the user block is a button with aria-haspopup="menu"; the bar is sticky at the top.

## Changes from the reference

| Area | Insights | NuLyne v1 | Why |
|---|---|---|---|
| Title / subtitle colour | #4D4D4D at 90% | title.lg text.primary · body.xs text.secondary | One title colour across the system (Alaa, 12 Nov). |
| Shadow | 0 4 16 / 6% | elevation/header (new, same values) | Exact match (Alaa, 12 Nov). |
| Padding | 16 · 40 end · 32 start | space.md · start space.xl (32) · end topBar.paddingInlineEnd (40, new) | As Insights (Alaa, 12 Nov); 40 is not on the semantic scale, so a component token. |
| Icon buttons | 36, borders #CDCDCD / #BFBFBF | IconButton neutral md (border.default) | Existing variant; one border colour. |
| Unread badge | 15 circle #DC2626, count | CountBadge (new): bg.error, label.xs, min 20 × 20, white ring | Reusable on any icon; ring keeps it readable on the button. |
| Language switch | on some screens only | hasLanguageSwitch, on by default | Alaa, 12 Nov: keep it. |
| User name | 14 SemiBold | title.xs (14 SemiBold) | Exact match. |
| Badge position | inside the bell button, top-end (x16 · y5), 14.5 | CountBadge 16, inside the button, top-end (x16 · y5; RTL x4) | As Insights (Alaa, 12 Nov). |
| avatar (6 Dec) | Strategy Analysis reference | exposed instance: Avatar is exposed in both TopBar variants; code derives the initials from userName (SA, NA; Arabic س أ). | New in v0.5 (Strategy Analysis). |

## Anatomy

```jsx
<TopBar hasLanguageSwitch subtitle="Assessment Management System" hasSubtitle hasThemeToggle hasUnread userRole="Admin" userName="Sara Ali" title="Admin Dashboard">Admin Dashboard</TopBar>
```

1  Container: bg.surface, elevation/header, padding space.md / start space.xl · end 40 (topBar.paddingInlineEnd), full width  
2  Title: title.lg text.primary · subtitle body.xs text.secondary (hasSubtitle)  
3  Notifications: IconButton neutral md (bell) + CountBadge (hasUnread)  
4  Theme toggle (hasThemeToggle) · Language switch (hasLanguageSwitch)  
5  User: name title.xs · role body.xs text.secondary · Avatar initials subtle md (36)

## Properties

| Component · Figma property | Code prop | Values |
|---|---|---|
| TopBar · title / subtitle (+Ar) · hasSubtitle | title · subtitle | string · boolean |
| TopBar · hasUnread (+ CountBadge · count) | unreadCount | number (0 hides the badge) |
| TopBar · hasThemeToggle · hasLanguageSwitch | showThemeToggle · showLanguageSwitch | boolean |
| TopBar · userName / userRole (+Ar) | user { name, role, avatar } | string |
| TopBar · dir | — (follows page dir) | ltr · rtl |
| CountBadge · type · count | count | count · dot · string |

## Do / Don't

### Do

```jsx
<TopBar hasLanguageSwitch={false} subtitle="Assessment Management System" hasSubtitle hasThemeToggle={false} hasUnread userRole="Admin" userName="Sara Ali" title="Assessment Models">Assessment Models</TopBar>
```

Title = the page the user is on, the same words as the active Sidebar item. Users always know where they are.

### Don't

```jsx
<TopBar hasLanguageSwitch hasSubtitle={false} hasThemeToggle hasUnread userRole="Admin" userName="Sara Ali" title="Welcome back, Ahmed!">Welcome back, Ahmed!</TopBar>
```

Don't use the title for greetings or marketing text. The page name disappears and users lose their place.

## CountBadge

CountBadge: covered by this container (it has no docs container of its own). Unread count on an icon (notifications). bg.error, label.xs text.onPrimary, min 20 × 20, radius.full; shows "9+" above 9; type=dot when there is no number. Code: visually hidden text "4 unread notifications".  
Code: &lt;CountBadge count type /&gt;

## NotificationItem

NotificationItem: covered by this container (it has no docs container of its own). One notification. state unread (bg.unread, 4px border.info on the start edge, dot icon.info) · read (bg.surface). type sets the solid icon circle: info · accent · success · warning · error. Code: &lt;li&gt; with a link to the item;…  
Code: &lt;NotificationItem title message time dateTime icon state tone href /&gt;
