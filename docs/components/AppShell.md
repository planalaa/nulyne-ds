---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"414:4544","name":"AppShell · docs","page":"AppShell","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=414-4544"}
covers: [{"set":"AppShell","id":"370:253"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:6bde660c6521a1c2"
body-hash: "sha256:c77234a7528a5961"
lint: []
---
## Overview

AppShell: the frame of every product screen. Sidebar on the start side, TopBar across the top, and the page in the content slot. 1728 × 1117 is the Insights desktop frame.

When to use: every signed-in screen in every product (Insights and Strategy today; Framework, Execution and Momentum later). Set the Sidebar’s product and collapsed state, and the TopBar’s title and user, from the exposed instances.

When not to use: sign-in and password pages use their own split layout without Sidebar or TopBar (Insights Auth Pages). Modals, drawers and the notification panel sit above the AppShell, never inside the content slot.

Layout: content padding appShell.contentPadding (40, Insights 42) on all sides; blocks stack with space.lg (24). At 1728 the content is 1392 wide: a 12-column grid with 94 columns and space.lg gutters. Spans: 12 (full), 6/6, 4/8, 7/5, 3 (4-up), 4 (3-up). Only the content scrolls; the Sidebar and TopBar stay in place.

Code: &lt;AppShell sidebar={&lt;Sidebar/&gt;} topBar={&lt;TopBar/&gt;}&gt;{page}&lt;/AppShell&gt;. Landmarks: the Sidebar is &lt;nav aria-label="Main"&gt;, the TopBar is &lt;header&gt;, the content is &lt;main id="main"&gt;, with a “Skip to content” link as the first focusable element. The collapsed state is saved per user. The shell follows the page dir: in Arabic the Sidebar moves to the right.

## Changes from the reference

| Area | Insights | NuLyne v1 | Why |
|---|---|---|---|
| Content padding | 42 on all sides | appShell.contentPadding (40 → space/40) | 42 is off the 4px scale; 40 matches the TopBar end padding (decided 17 Nov). |
| Content width | 1388 | 1392 | Follows from the 40 padding. |
| Column layout | Free widths (329, 447, 682, 437/927, 794/570) | 12-column grid spans | Insights widths already sit within 10px of the grid (decided 18 Nov). |
| TopBar height | 77 | 76 (TopBar component) | Padding space.md + 44 content. |
| Page background | #FBFCFD | bg.page (#FAFAFA) | Page backgrounds consolidated (approved 11 Nov). |
| Grid style | — | grid/desktop keeps its 32 margin | The style is for screens without the AppShell; inside it, the content padding applies. |

## Anatomy

*Example (AppShell): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=414-4621).*

1  sidebar (exposed Sidebar): product, collapsed, dir; 256 wide (68 collapsed)  
2  topBar (exposed TopBar): title, subtitle, user, toggles  
3  content slot: padding appShell.contentPadding (40), gap space.lg (24), fills the rest of the frame  
4  page: PageHeader, then patterns (StatRow, DataPanel, CardGrid, Panel) on the 12-column grid

## Properties

| Figma | Code | Values |
|---|---|---|
| dir (variant) | follows &lt;html dir&gt; | ltr · rtl |
| sidebar (exposed Sidebar) | sidebar | Sidebar props: product, collapsed |
| topBar (exposed TopBar) | topBar | TopBar props: title, subtitle, user, hasUnread… |
| content (slot) | children | the page |

## Do / Don't

### Do

*Example (AppShell): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=414-4801).*

Build the page inside the content slot: PageHeader first, then patterns on the grid. The TopBar names the product area; the PageHeader names the page.

### Don't

*Example (AppShell): see [the Figma frame](https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=414-5355).*

Don't remove the content padding or push blocks against the Sidebar and TopBar. Every page keeps 40 on all sides so content lines up across products.
