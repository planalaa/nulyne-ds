---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"110:109","name":"Sidebar · docs","page":"Sidebar","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=110-109"}
covers: [{"set":"Sidebar","id":"108:214"},{"set":"SidebarItem","id":"107:948","section":"SidebarItem · covered here"}]
status: "stable"
exported: "2026-12-15"
source-hash: "sha256:7d2575ae3065002d"
body-hash: "sha256:8eb54efe375e260e"
lint: []
---
## Overview

Sidebar · SidebarItem

App navigation for every NuLyne product, rebuilt from the Insights and Strategy sidebars ("Aside – Sidebar: collapsible with persisted state"). product: insights · strategy, with each file's exact items and order. bg.inverse (navy), 256 wide; collapsed 68 (icons only).

Header: logo, centred ("N" mark when collapsed), divider border.inverse. Collapse button: white 32 square (bg.surface, radius.sm) with a cyan chevron (icon.link 20), straddling the outer edge at header height. Nav: main links, then titled sections (e.g. Configuration), sections space.xl apart. Footer: user name + role, divider border.inverse; hidden when collapsed (as Insights).

SidebarItem: 36 high, radius.md, padding space.sm, icon 20 + label body.md 14, text.inverse. Selected: bg.inverseSelected + Medium. Hover: bg.inverseHover. Focus: focus/ringInverse (white ring, visible on navy).

Rules: one selected item = the current page · labels 1–3 words in Title Case, as both products · every item has an icon (from the Strategy sidebar; needed when collapsed) · nested items (level 2) sit under an expandable parent with a chevron (chevron-up when open) and are hidden when collapsed · count badges only for items that need attention (e.g. My Assessments) · collapsed: show the label in a Tooltip on hover and focus · the collapsed / expanded choice is remembered per user (Insights "persisted state") · RTL: the sidebar sits on the right · code: &lt;nav aria-label="Main"&gt;, aria-current="page" on the selected item, the toggle has aria-expanded.

## Changes from the reference

| Area | Insights sidebar | NuLyne v1 | Why |
|---|---|---|---|
| Colours | #1B2B40 bg · text white 90% · selected white 18% + Medium | bg.inverse · text.inverse · bg.inverseSelected | Same values, as tokens. |
| Item | 36 high, radius 6, padding 12 / 8, 14 Regular | control.height.md 36, radius.md 8, padding space.sm, body.md | No 6px radius token; nearest is radius.md. |
| Icons | 20px icons on every item (Insights and Strategy, drawn as outlined vectors) | Lucide: house, file-text, tag, clipboard-check, clock, users-round, chart-column, arrow-up-wide-narrow, settings (Insights) · target, chart-no-axes-column, database, users, calendar, folder, list, clipboard, shield, user (Strategy) | Matched by eye. Score Scales and Level Scales have no exact Lucide match (Insights draws boxed bars and lines with an arrow on the right); nearest used. |
| Collapsed | Insights Web 1.0: 68 wide, 44px icon items, "N" mark, no footer | isCollapsed=true, same | As Insights. |
| Hover | — | bg.inverseHover (white 8%) on items | Added on items only (Alaa). |
| Focus | — | focus/ringInverse (white ring, gap in bg.inverse) | The standard navy ring is invisible on the navy sidebar. |
| Dividers | header white 40%, footer a different white | border.inverse = white 40%, both | One token (Alaa); value changed from 18% to Insights 40%. |
| Section title | "CONFIGURATION" 12 SemiBold, uppercase, +0.6 letter spacing (Insights and Strategy) | font/overline (new style); Arabic font/ar/overline 14 SemiBold | Exact match; Arabic has no uppercase and 14 is the Arabic minimum. |
| Logo | Logo White (old kit), 132 wide, centred; collapsed "N" mark 22 wide | Logo (copied from the old kit, styl=Logo White) · LogoMark tone=inverse for collapsed | LogoMark is not in the old kit set: redrawn from the logo's "N". |
| Not built | old kit: level 3, disabled | — | Kept to Insights / Strategy (Alaa). |
| Items and order | Insights Web 1.1: Dashboard, Assessment Models, Pillar Library, My Assessments, History, Lists · Configuration: Score Scales, Level Scales, Settings. Strategy: Strategies, Reports, KPI Library, Workshops (My Workshops, Workshop History), My Projects, Lists, Audit log · Configurations: Roles and Permissions, Users | product=insights / strategy with the same items, order and Title Case | Exact copy of each product. |
| Nested group | Strategy "Workshops" with chevron-up and 2 indented children | SidebarItem level=2 + hasChevron (chevron-down / chevron-up) | From Strategy (Alaa). |
| Count badge | old kit Side Bar count badge | hasBadge: Badge subtle neutral with the count | From the old kit (Alaa). |
| Section title case | uppercase in both products | uppercase via font/overline | Resolved. |
| Selected icon | white 90% | icon.inverse (fixed: icon swap had dropped the colour) | Bug fix. When you swap an item icon, check it stays icon.inverse. |
| Collapse button | white 32 square, radius 4, cyan chevron, half outside the sidebar edge at header height | collapseButton: bg.surface, radius.sm, icon.link chevron 20 | As Insights (replaces the toggle inside the header). |

## Anatomy

```jsx
<Sidebar hasConfiguration product="insights" isCollapsed="false">Dashboard</Sidebar>
<Sidebar hasConfiguration product="insights" isCollapsed="true">AH</Sidebar>
```

1  Panel: bg.inverse, width 256 (collapsed 64)  
2  Header: Logo White, centred, 132 wide (collapsed: LogoMark inverse, 22 wide), padding space.md / space.lg, bottom border.inverse · collapseButton: bg.surface 32, radius.sm, chevron icon.link 20, half outside the edge (chevron-left open / chevron-right closed; mirrored in RTL)  
3  Nav: padding space.sm / space.md; sections space.xl apart; items space.2xs apart  
4  Section title: font/overline 12 SemiBold UPPERCASE +0.6 (Arabic font/ar/overline 14 SemiBold), text.inverse; hidden when collapsed  
5  SidebarItem: control.height.md, radius.md, icon 20 + label body.md; selected bg.inverseSelected + bodyStrong.md; level 2 indented sidebarItem.paddingInlineStart.nested; optional Badge (subtle neutral) + chevron (sidebarItem.chevronSize 16)  
6  Footer: name bodyStrong.xs + role body.xs, top border.inverse; hidden when collapsed

## Properties

| Component · Figma property | Code prop | Values |
|---|---|---|
| Sidebar · isCollapsed | isCollapsed / onCollapsedChange (persisted per user) | false · true |
| Sidebar · dir | — (follows page dir) | ltr · rtl |
| Sidebar · hasConfiguration | sections (array) | boolean (example) |
| SidebarItem · state | — (selected from the route; hover / focus from the browser) | default · hover · selected · focus |
| SidebarItem · label / labelAr | label | string |
| SidebarItem · icon | icon | ReactNode (lucide), required |
| SidebarItem · isCollapsed | — (from Sidebar) | label moves to a Tooltip |
| Sidebar · product | — (each product passes its own items) | insights · strategy |
| SidebarItem · level | — (depth in the items tree) | 1 · 2 |
| SidebarItem · hasBadge | badge (number) | boolean → Badge subtle neutral |
| SidebarItem · hasChevron + chevron | children + expanded / onExpandedChange | chevron-down closed · chevron-up open; aria-expanded |

## Do / Don't

### Do

```jsx
<SidebarItem hasChevron={false} hasBadge={false} icon={LayoutDashboard} level="1" isCollapsed="false">Dashboard</SidebarItem>
<SidebarItem hasChevron={false} icon={ClipboardList} hasBadge={false} level="1" isCollapsed="false">Assessment Models</SidebarItem>
<SidebarItem hasChevron={false} icon={History} hasBadge={false} level="1" isCollapsed="false">History</SidebarItem>
```

Mark only the current page as selected. Users always know where they are.

### Don't

```jsx
<SidebarItem hasChevron={false} hasBadge={false} icon={LayoutDashboard} level="1" isCollapsed="false">Dashboard</SidebarItem>
<SidebarItem hasChevron={false} hasBadge={false} icon={ClipboardList} level="1" isCollapsed="false">Assessment Models</SidebarItem>
<SidebarItem hasChevron={false} icon={History} hasBadge={false} level="1" isCollapsed="false">History</SidebarItem>
```

Don't select more than one item. Two highlighted items make it unclear which page is open.

### Do

```jsx
<SidebarItem hasChevron={false} icon={Library} hasBadge={false} level="1" isCollapsed="false">Pillar Library</SidebarItem>
<SidebarItem hasChevron={false} icon={Gauge} hasBadge={false} level="1" isCollapsed="false">Score Scales</SidebarItem>
```

Keep labels short (1–3 words). They fit the 256 width and are quick to scan.

### Don't

```jsx
<SidebarItem hasChevron={false} icon={Library} hasBadge={false} level="1" isCollapsed="false">Library of all assessment pillars</SidebarItem>
<SidebarItem hasChevron={false} icon={Gauge} hasBadge={false} level="1" isCollapsed="false">Manage score scales for models</SidebarItem>
```

Don't write long labels. They get cut off, and users have to read every item to find one.

## SidebarItem

SidebarItem: covered by this container (it has no docs container of its own). One link in the Sidebar (Insights). Height control.height.md 36, radius.md, padding space.sm, gap space.sm, text body.md 14 text.inverse, icon sidebarItem.iconSize 20 icon.inverse. level: 1 · 2 (nested child, indented…  
Code: &lt;SidebarItem label icon badge isExpanded level isSelected isCollapsed href /&gt;
