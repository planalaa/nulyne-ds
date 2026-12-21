---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"200:259","name":"Modal · docs","page":"Modal","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=200-259"}
covers: [{"set":"Modal","id":"199:326"},{"set":"ConfirmDialog","id":"199:433","section":"ConfirmDialog · covered here"},{"set":"Drawer","id":"199:510","section":"Drawer · covered here"}]
status: "stable"
exported: "2026-12-21"
source-hash: "sha256:064730d48859275d"
body-hash: "sha256:07ff268a0fa1afa4"
lint: []
---
## Overview

Modal · ConfirmDialog · Drawer · Backdrop

Modal: a focused task without leaving the page (add / edit a short form). ConfirmDialog: asks users to confirm one action, e.g. delete. Drawer: a side panel for longer edits next to the page content. All sit on a Backdrop. Rebuilt from Insights: Add Dimension (951-46391), Delete User (951-73556), Edit Recommendation (2092-18747).

Modal: size sm 560 · md 784 · lg 960 · xl 1440 (split modal, body padding none); header (title.lg + close) · body slot (form fields) · footer (Cancel ghost + primary, on the end side, hugging their labels; changed 19 Nov to match Insights). ConfirmDialog: 448, centred FeaturedIcon · title · message · two full-width buttons; tone=error uses Button error; tone=success (FeaturedIcon success + check) confirms a finished task, e.g. “Assessment Saved Successfully” with “Back To Library” + “Continue Building”. Drawer: 440, full height, from the inline end; header · body slot · two full-width buttons pinned to the bottom.  
Header options (30 Nov, Alaa G3 B): hasIcon (exposed EntityTag size=lg, 32 letter box in the entity colour) and hasOverline (overline / overlineAr, font.overline text.secondary) above the title — entity quick view (Strategy 337:6551: “MISSION / M1 · Distinguished Service Journeys”). Both off by default; RTL icon on the right.

Rules: one modal at a time, never a modal on a modal · title says the task ("Add Dimension"), the primary button says the result ("Save", "Delete User") · destructive actions always use ConfirmDialog tone=error with Button error and say what is lost · Esc and ✕ close; clicking the backdrop closes Modal and Drawer but not ConfirmDialog · long forms (more than ~6 fields) use Drawer or a page · RTL: Drawer opens from the left, buttons mirror.  
Split modal (size xl, 30 Nov, Alaa option A): body = main panel + context panel (317, bg.page, start border). Main panel content padding: modal/splitContent/paddingBlock (80, → space/80) top and bottom, modal/splitContent/paddingInline (40, → space/40) start and end — as the Strategy reference. hasFooter is off; the footer row lives inside the main panel (padding space.lg): Cancel at the start, Back + Continue at the end. Height 800 when the content fits (as the reference); taller steps show at their full height (Alaa, 30 Nov), with the footer at the bottom of the main panel and the context panel running the full height. Used by ModalForm createStrategy* steps.

Code: role="dialog" (Modal, Drawer) or role="alertdialog" (ConfirmDialog), aria-modal="true", aria-labelledby on the title; focus moves into the dialog (first field, or Cancel for tone=error), is trapped while open and returns to the trigger on close.

## Changes from the reference

| Area | Insights | NuLyne v1 | Why |
|---|---|---|---|
| Radius | form 12 · confirm 16 | radius.lg (16) for all | 12 is not on our scale; one radius for all dialogs (Alaa, 12 Nov). |
| Title | 20 Medium (form) · 20 SemiBold #333 (confirm) | title.lg (20 SemiBold) text.primary | One title style (Alaa, 12 Nov). |
| Delete button | primary cyan "Delete User" | Button error (new: bg.error, hover bg.errorHover, pressed bg.errorPressed) | A destructive action must not look like Save (Alaa, 12 Nov). |
| Close ✕ | 20, #B3B3B3 | IconButton ghost sm, icon.subtle | #B3B3B3 fails 3:1; a real button for keyboard users. |
| Message | 12 #4D4D4D at 90% | body.sm text.secondary | Tokens; readable size. |
| Confirm icon | 56 round yellow circle | FeaturedIcon (tone follows the dialog; neutral uses warning) | Reuses FeaturedIcon; tone follows the dialog tone; neutral uses warning. |
| Shadow | form 0 6 16 / 5% · confirm none · drawer 2 layers | Modal elevation/card · ConfirmDialog none · Drawer elevation/2 | As Insights (Alaa, 12 Nov); drawer uses the nearest style. |
| Backdrop | black at 20% | bg.backdrop (new: black/a20; dark black/a50) | Alaa, 12 Nov. |
| Spacing | 24 / 32 / 16 / 19 / 12 | space.lg · space.xl · space.md · space.sm | Spacing tokens. |
| Body fields | textarea for Description | Textarea | Same as Insights. |
| Buttons | both full width, gap 16; Cancel white, grey border #BFBFBF, black text | Button neutral (border.default, text.primary) + primary, full width, gap space.md | As Insights 951-72324 (Alaa, 12 Nov). |
| hasBadge (7 Dec) | Project workspace reference | Exposed Badge before the close button ("Read-only" on initiative and goal details). Header stays plain, labels sentence case (29 Nov). | New in v0.5 (Project workspace). |

## Anatomy

*Example (Modal): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=200-369).*

```jsx
<ConfirmDialog message="Are you sure you want to delete Mona Adly (mona@example.com)? This cannot be undone." title="Delete User" tone="error">Delete User</ConfirmDialog>
```

Modal  
1  Container: bg.surface, radius.lg, elevation/card  
2  Header: title.lg · close IconButton ghost sm, padding space.lg / space.xl / space.md  
3  Body slot: padding space.xl, gap space.md, border.subtle on top  
4  Footer: border.subtle on top, Cancel neutral + primary, full width, gap space.md  
  
ConfirmDialog  
5  FeaturedIcon (success / warning / error; neutral uses warning) · title.lg centred · body.sm text.secondary  
6  Cancel neutral + primary or error, full width, gap space.lg

## Properties

| Component · Figma property | Code prop | Values |
|---|---|---|
| Modal · size | size | sm 560 · md 784 · lg 960 · xl 1440 |
| Modal / Drawer · title (+Ar) | title | string |
| Modal / Drawer · body (slot) | children | form fields, text |
| Modal · hasFooter · hasSecondaryAction | footer / secondaryAction | boolean |
| ConfirmDialog · tone | tone | neutral · success · warning · error |
| ConfirmDialog · title · message (+Ar) | title · message | string |
| ConfirmDialog · icon (exposed FeaturedIcon) | icon | Lucide icon |
| all · dir | — (follows page dir) | ltr · rtl |

## Do / Don't

### Do

```jsx
<ConfirmDialog message="Are you sure you want to delete Mona Adly (mona@example.com)? This cannot be undone." title="Delete User" tone="error">Delete User</ConfirmDialog>
```

Say what is deleted and that it cannot be undone, and use a red error button. Users stop before losing data.

### Don't

```jsx
<ConfirmDialog message="Are you sure you want to delete Mona Adly (mona@example.com)? This cannot be undone." title="Delete User" tone="neutral">Delete User</ConfirmDialog>
```

Don't confirm a delete with a cyan "OK". It looks like Save, so users click it without reading.

## ConfirmDialog

ConfirmDialog: covered by this container (it has no docs container of its own). Confirm dialog. role="alertdialog"; initial focus on Cancel for tone=error (destructive); on the confirm action for neutral, success and warning. tone=error uses Button error.  
Code: &lt;ConfirmDialog title message tone icon confirmLabel cancelLabel onConfirm onCancel open /&gt;

## Drawer

Drawer: covered by this container (it has no docs container of its own). Side panel for editing without leaving the page. Opens from the inline end (right in LTR, left in RTL). role="dialog" aria-modal="true".  
Code: &lt;Drawer title secondaryAction primaryAction open onClose /&gt;
