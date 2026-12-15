---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"221:287","name":"Notifications · docs","page":"Top bar","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=221-287"}
covers: [{"set":"NotificationPanel","id":"220:357","via":"docs-map"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:a1a7809da99b9001"
body-hash: "sha256:2e590b157e08b0f7"
lint: []
---
## Overview

NotificationPanel · NotificationItem

The dropdown that opens from the TopBar bell. It lists what changed for the user (assignments, reminders, published results) and links to each item. Rebuilt from the Insights notifications dropdown (951-42739).

NotificationPanel: 384 wide; header (title.sm + "Mark all as read" link) · list slot (max 360, scrolls) · footer "View all notifications" · content=empty shows an EmptyState. NotificationItem: solid icon circle 32 (type info · accent · success · warning · error) · title bodyStrong.xs · message body.xs · time body.xs text.secondary · unread: bg.unread, 4px border.info on the start edge and a dot (notificationItem.unreadDot).

Rules: newest first · the type matches the event (info = assigned, accent = reminder, success = published / completed, warning = needs attention, error = failed) · title says what happened in 3–5 words, the message says which item · relative time ("2h ago", "1d ago"); exact date on hover · opening an item marks it as read; "Mark all as read" clears the TopBar CountBadge · show at most 10 here, the rest on the notifications page · RTL: the panel aligns to the left edge of the bell, the unread bar moves to the right.

Code: role="dialog" aria-label="Notifications" anchored to the bell (aria-expanded); the list is &lt;ul&gt;, each item a link; unread is also said in text for screen readers; Esc closes and returns focus to the bell.

## Changes from the reference

| Area | Insights | NuLyne v1 | Why |
|---|---|---|---|
| Unread background | #F2FDFF | bg.unread (new: secondary/25; dark secondary/a12) | Exact match (Alaa, 12 Nov). |
| Unread bar / dot | 4px #15A3C7 · dot #15A3C7 | border.info (4px, inline start) · dot notificationItem.unreadDot (#15A3C7) | Exact match. |
| Icon circles | solid #15A3C7 · #9E5CF7 · #22C55E · #F59E0B, white icon | solid, exact Insights colours: notificationItem.iconBg.info · accent · success · warning · error (new component tokens; new primitive purple/500), icon.onPrimary | Follow Insights colours (Alaa, 12 Nov). White icon contrast is below 3:1 on info 2.9, success 2.3, warning 2.1: the title text carries the meaning. |
| Text | 12, #4D4D4D at 90%; unread title SemiBold, read Medium | bodyStrong.xs / body.xs text.primary; time text.secondary | Tokens; unread is shown by background, bar and dot. |
| Grey items | #E5E5E5 items (meaning unknown) | not included | Nobody knows what they mean (Alaa, 12 Nov). |
| Panel | radius 8 · border #F0F0F0 · 0 6 14 / 6% | radius.md · border.subtle · elevation/card | Nearest shadow style (0 6 16 / 5%). |
| Header / footer | 16 SemiBold · "Mark all as read" 12 Medium #15A3C7 · footer 14 Medium | title.sm · bodyStrong.xs text.link · bodyStrong.md | Tokens. |
| Empty state | none | content=empty with EmptyState | Needed when there is nothing new. |

## Anatomy

*Example (NotificationPanel): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=221-379).*

1  Panel: bg.surface, border.subtle, radius.md, elevation/card, 384  
2  Header: title.sm · "Mark all as read" bodyStrong.xs text.link · border.subtle below  
3  Unread item: bg.unread · 4px border.info on the start edge · dot notificationItem.unreadDot  
4  Icon circle: 32, solid notificationItem.iconBg.{type}, icon 16 icon.onPrimary  
5  Text: title bodyStrong.xs · message body.xs · time body.xs text.secondary, gap space.2xs  
6  Read item: bg.surface, no bar, no dot  
7  Footer: "View all notifications" bodyStrong.md · border.subtle above

## Properties

| Component · Figma property | Code prop | Values |
|---|---|---|
| NotificationItem · state | read | unread · read |
| NotificationItem · tone | type | info · accent · success · warning · error |
| NotificationItem · title / message / time (+Ar) | title · message · createdAt | string · date |
| NotificationItem · icon | icon | Lucide icon |
| NotificationPanel · content | items.length | list · empty |
| NotificationPanel · list (slot) | children | NotificationItem |
| all · dir | — (follows page dir) | ltr · rtl |

## Do / Don't

### Do

```jsx
<NotificationItem icon={ClipboardCheck} time="2h ago" message="Process Excellence Deep Dive results are now available" title="Execution results published" tone="success">Execution results published</NotificationItem>
```

Say what happened and to which item. Users decide from the panel whether to open it.

### Don't

```jsx
<NotificationItem icon={ClipboardCheck} time="2h ago" message="Something changed in your account" title="Update" tone="success">Update</NotificationItem>
```

Don't send vague notifications. Users have to open every one to find out if it matters, and stop reading them.

### Don't

```jsx
<NotificationItem time="2h ago" icon={ClipboardCheck} message="Process Excellence Deep Dive results are now available" title="Execution results published" tone="error">Execution results published</NotificationItem>
```

Don't pick the icon colour for looks. Red means failed; a success shown in red makes users think something broke.
