# NuLyne DS — front-end handoff (Ahmed, Hani, Mohammed Bash)

The one handoff file for front-end. **Not sent yet**: Alaa sends it after migration. Add every new decision, question and agreed component API here (no separate addenda; merged 29 Nov).

- **DS file:** https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/NuLyne-Design-System-v.01
- **Status:** Foundations approved by Mustafa on 11 Nov 2026; components approved 17 Nov (v0.3); patterns and templates in progress.
- **Contents:** §1 Tokens · §2 Colour changes · §3 Typography · §4 Questions · §5 Component APIs · §6 Draft message · §7 Patterns & templates (18–26 Nov) · §8 Wizard (26 Nov) · §9 Change Package (29 Nov) · §10 Strategy lists + Create New Strategy (30 Nov) · §11 StrategyWorkspace component changes (30 Nov) · §12 Strategy Builder cases (1 Dec) · §13 Strategy Details (1 Dec) · §14 Strategy Dashboard (6 Dec) · §15 Strategy Analysis (6–7 Dec) · §16 Project workspace + My Projects update (7 Dec) · §17 Strategy Dashboard Option E rebuild + feedback round 1 (7–8 Dec) · §18 Strategy Campus + Strategy House parts (8 Dec) · §19 Library check fixes (9 Dec). Newer sections win where they differ from older ones.

## 1. Tokens

Naming was agreed with Ahmed and Hani on 9 Nov.

- **Collections**
  - **Primitives:** raw values, never used directly.
  - **Semantic:** Light and Dark modes. Code ships Light first.
  - **Component:** only where a component needs its own value.
- **Names**
  - Figma `bg/surfaceRaised` = JSON `bg.surfaceRaised` = CSS `--nl-bg-surface-raised`.
  - Colour tokens: `bg.*`, `text.*`, `icon.*`, `border.*`.
  - Other tokens keep their category: `space.*`, `radius.*`, `font.*`.
- **Files (DTCG):** `primitives.json`, `semantic.light.json`, `semantic.dark.json`, `components.json`.
  - Alaa exports from Figma.
  - Mohammed Bash sets up the build step.
- **When component tokens are used** (decided 11 Nov 2026)
  - Only when a Semantic token can't do the job. No 1:1 pass-through tokens.
  - **Colours:** components use Semantic tokens directly (`bg.primary`, `text.onPrimary`…). A component colour token is added only if that component needs a different value, or must be restyled on its own.
  - **Shared sizes** go in a shared group: `control.height.sm/md/lg` = 32/36/40, used by Button, IconButton, Text Input and Select so they line up in one row.
    - ⚠️ `control.*` is a small extension of the naming convention (a group, not one component). **Please confirm.**
  - **Component-only sizes** use the component name: `button.padding.inlineStart.*` / `button.padding.inlineEnd.*` (→ CSS `padding-inline-start/end`), `button.iconSize.*`. Always start/end, never left/right, so RTL mirrors automatically.
  - Every component token points to a Semantic or Primitive token. Figma collection: Component (single mode) → `components.json`.
- **Values**
  - All token values are on the DS file's Color page.
  - The main action is cyan: `bg.primary` → #0081A1. Navy is `bg.brand`.

## 2. Colour changes from the current UI (Insights)

Approved by Mustafa on 11 Nov. The rule: follow Insights; where it fails WCAG AA, use the nearest passing colour.

Full table, with contrast before and after:

- DS file → **Accessibility** page
- Project doc `ds changes from insights`

**Summary**

- **Accessibility fixes:**
  - Input borders #D9D9D9 → #808080 (see §7 "Text field border change": changed back to #D9D9D9 on 22 Nov, pending Mustafa)
  - Secondary text #808080 → #666666
  - Placeholder #A6A6A6 → #666666
  - Darker success, warning, info and error badge text, and darker filled badges
- **Consolidations:**
  - Five near-black text colours → #212B37
  - One page background
  - Two border greys
  - One cyan tint
  - "New" badge → indigo tint
- **Scheduled assessment icon:** #1568C7 → the existing navy tint.
- **Unchanged:** cyan main action and links, navy ghost buttons, sidebar, focus border.

## 3. Typography

- **English:** Poppins, 24 styles `font.*`.
  - The scale is built from real usage and keeps 11 and 13px for dense tables (approved by Mustafa).
  - Text under 10px is raised to 10.
- **Arabic:** IBM Plex Sans Arabic, 24 styles `font.ar.*`. Same sizes and weights.
  - Line height is the same as English below 24px, and +4px from 24px up.
  - The minimum for Arabic text is 14px.
- All line heights are fixed px on a 4px grid.
- The old size → new style map is on the Typography page.

## 4. Questions for front-end

- **Grid breakpoints.** Proposed:
  - mobile < 600: 4 columns, 16/16
  - tablet 600–1023: 8 columns, 24/24
  - desktop ≥ 1024: 12 columns, 24 gutter / 32 margin

  Do they match your CSS?
- **Icons:** do you use `lucide-react`, and which version? Lucide renames icons between versions; Figma uses the current names (e.g. `circle-question-mark`).
- **Icon stroke:** keep Lucide's default scaling (thinner stroke on small icons), or `absoluteStrokeWidth` (always 2px)? Figma will match.
- **RTL icons:** 108 icons are marked "Mirrors in RTL". How will you flip them? Suggested: a shared class, e.g. `[dir=rtl] .icon-mirror { transform: scaleX(-1) }`.
- **Forced dark mode:** can the app opt out of browser and OS forced dark (`color-scheme: light`) until Dark ships?
- **Chart library** (see Data display), **date input** approach (see Extras), **`space.2xsPlus` / `space.xsPlus`** names (see §7).

## 5. Component APIs

Added as each component is agreed. For every component: name = Next.js component (PascalCase), props in camelCase, values in lowercase, booleans `is` / `has`.

### Button (built 11 Nov; please confirm the props)

```tsx
<Button
  variant="primary" | "secondary" | "outline" | "neutral" | "ghost" | "link" | "brand" | "brandSubtle"
  size="sm" | "md" | "lg"          // 32 / 36 / 40 = control.height.*; default md
  leadingIcon={…} trailingIcon={…} // Figma: hasLeadingIcon / hasTrailingIcon + icon swap
  isLoading isDisabled
>Label</Button>
```

- **States:** hover, focus-visible, pressed (`:active`), disabled.
- **Focus ring:** `outline: 2px solid var(--nl-border-focus); outline-offset: 2px;` on `:focus-visible`. In Figma this is the `focus/ring` effect: a 2px gap plus a 2px ring.
- **Text:** Poppins Regular. sm 12/16 · md 14/20 · lg 16/24 (`font.body.xs/md/lg`).
- **Padding:** `button.padding.inlineStart.*` and `button.padding.inlineEnd.*` (8/12/12). Use `padding-inline-start/end`.
- **Gap:** `space.2xs`.
- **Radius:** `radius.sm`.
- **Icon size:** `button.iconSize.*` (16/20/20).
- **Colour per variant:** Semantic only, no `button.*` colour tokens.
- **RTL:** Figma has a `dir: ltr | rtl` variant to design Arabic screens. RTL uses reversed order, `font.ar.body.*` and min 14px (sm and md 14/20, lg 16/24). Figma uses `labelAr` for the RTL text, but code has one `children`. **Code needs no prop**: the button follows the page `dir`, and logical padding plus flex order handle it. Mirror directional icons only.

| variant | default bg / border | text and icon | hover | pressed |
|---|---|---|---|---|
| primary | bg.primary | text.onPrimary | bg.primaryHover | bg.primaryPressed |
| secondary | bg.primarySubtle | text.link (→ text.onPrimarySubtle since 22 Nov) | bg.primarySubtleHover | bg.primarySubtleHover |
| outline | — / border.selected | text.link | bg.selected | bg.primarySubtle |
| neutral | bg.surface / border.default | text.primary | bg.hover | bg.surfaceSunken |
| ghost | — | text.primary | bg.hover | bg.surfaceSunken |
| link | — | text.link | text.linkHover | text.linkHover |
| brand | bg.brand | text.onPrimary | bg.brandHover | bg.brandHover |
| brandSubtle | bg.brandSubtle | text.brand / icon.brand | bg.brandSubtleHover | bg.brandSubtleHover |

- **Disabled:** filled variants use `bg.disabled` + `text.disabled`. Outline and neutral use `border.disabled`.
- **Old → new:**
  - Old kit: Secondary → primary, Secondary-Ghost → secondary, Secondary-outline → outline, Primary-Outine → neutral, Primary-Link → ghost, Secondary-Link → link, Primary → brand, Primary-Ghost → brandSubtle.
  - XSmall → sm.
  - Strategy Button: Primary → primary, Secondary → secondary, Ghost → outline.
- Later variants: `danger` (12 Nov), `successSubtle` / `warningSubtle` / `errorSubtle` (22 Nov), `dangerOutline` (24 Nov) — see §7.

### IconButton (built 11 Nov)

```tsx
<IconButton variant=… size="sm" | "md" | "lg" icon="ellipsis-vertical" aria-label="More actions" isLoading isDisabled />
```

- Square: `control.height.*`. Icon `iconButton.iconSize.*` = 16/20/24.
- Same variants and colours as Button (+ `dangerSubtle`, 12 Nov).
- `aria-label` is required. Show a Tooltip on hover (Tooltip exists since 29 Nov, §9).
- Loading in Figma: swap the icon to `loader-circle`.
- Strategy's round 40px icon button becomes square (Alaa, 11 Nov).

### Badge (built 11 Nov)

```tsx
<Badge variant="subtle" | "outline" | "solid" tone="neutral" | "brand" | "info" | "success" | "warning" | "error" | "accent" leadingIcon={…} trailingIcon={…}>Completed</Badge>
```

- **Size:** one size, **fixed height `badge.height` (24) in every language**, with the text centred. Text `font.body.xs` (12/16 Regular). Padding inline `space.xs`. Gap `space.2xs`. Radius `radius.sm`. Icon `badge.iconSize` (12).
- **Arabic:** `font.ar.body.md` 14/20 inside the same 24px.
- **Colours:**
  - subtle = `bg.{tone}Subtle` + `text.{tone}`
  - outline = `bg.surface` + `border.{tone}` + `text.{tone}`
  - solid = `bg.{tone}` + `text.onPrimary` (warning uses `text.onWarning`; accent uses `bg.accentStrong`)
  - Neutral uses `bg.neutralSubtle`, `border.default`, `text.primary`, `bg.neutral`.
- **New Semantic tokens:** `bg.neutralSubtle`, `bg.neutral`, `bg.accentStrong`, `border.info`.
- **Old → new:** Style Ghost/Outline/Fill → variant subtle/outline/solid; Variant Primary → brand, Secondary → info, New → accent, and the rest keep their names.
- **Status → tone** for existing screens is mapped per context at migration, with approval. The screens use the same colour for different meanings today.
- `variant="selectable"` added 25 Nov (§7).

### Avatar (built 11 Nov)

```tsx
<Avatar type="image" | "initials" | "icon" variant="subtle" | "solid" size="3xs" | "2xs" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" name="Ahmed Hassan" src={…} status="online" | "offline" />
```

- **Shape:** circle (`radius.full`).
- **Sizes:** `avatar.size.*` = 20, 24, 28, 32, 36 (default), 40, 48, 64, 96. Icon `avatar.iconSize.*`, status dot `avatar.statusSize.*`.
- **Colours:**
  - subtle = `bg.infoSubtle` + `text.info`
  - solid = `bg.info` + `text.onPrimary`
  - image placeholder = `bg.neutralSubtle` + `icon.subtle`
  - status online = `bg.success`, offline = `icon.subtle`, ring = `bg.surface` at `borderWidth.strong`
- **Initials text:** label.xs / label.md / label.lg / title.sm / title.lg / heading.lg by size. Arabic uses `font.ar.*`, min 14px.
- **RTL:** the status dot sits at the bottom-end corner (`inset-inline-end`).
- **Accessibility:** always pass `name` (alt text or aria-label).
- **Old → new:** Content Type Image / Initials / Placeholder → type image / initials / icon. Sizes 56 → 64 and 128 → 96. Other initials colours in the screens are mapped at migration.

### Checkbox, Radio, Toggle (built 11 Nov)

```tsx
<Checkbox checked indeterminate disabled label="…" />
<Radio checked disabled label="…" />
<Toggle checked disabled label="…" />   // MUI calls it Switch; please confirm the name
```

- **States:** hover, focus-visible (`outline` as for Button), disabled. The label is part of the click target (`<label>`).
- **Sizes:**
  - `checkbox.size` / `radio.size` 20
  - `checkbox.iconSize` 16 (Lucide `check` / `minus`)
  - `radio.dotSize` 8
  - `toggle.width` 32 × `toggle.height` 20, `toggle.knobSize` 16 (2px inset, `space.3xs`)
- **Colours:**
  - unchecked = `bg.surface` + `border.strong`
  - checked = `bg.accent` + `border.accent` + `icon.onPrimary`
  - hover = `bg.hover` / checked `bg.accentHover`
  - disabled = `bg.disabled` + `border.disabled`
  - toggle off track = `bg.toggleOff`, knob = `bg.toggleKnob`
- **New Semantic tokens:** `bg.accentHover` (indigo/700), `bg.toggleOff` (gray/400 Light, primary/400 Dark), `bg.toggleKnob` (white).
- **Changes from Insights:**
  - unchecked border #D9D9D9 → #808080
  - Toggle off track #E6E6E6 → #808080 (3:1)
  - disabled no longer stays indigo
- **RTL:** the control sits on the right, and the Toggle knob is on the left when on.

### Link, Divider (built 11 Nov)

```tsx
<Link href="…" external>View all</Link>      // text.link; hover text.linkHover + underline; focus outline
<Divider orientation="horizontal" | "vertical" />  // 1px borderWidth.default, border.subtle
```

- **Link:** inherits the surrounding font size. The optional trailing icon uses `link.iconSize` (16), e.g. `external-link`. Use `Button variant="link"` for actions and `Link` for navigation. `variant="neutral"` added 23 Nov (§7).

### TextInput (built 11 Nov)

```tsx
<TextInput label="Name" placeholder="Enter text" helperText="…" isRequired
  error="Error message" disabled size="sm" | "md" | "lg"
  leadingIcon={<Search />} trailingIcon={<X />} addon />   // type: default (addon box) | iconInside | phone
```

- **Height:** `control.height.*` (32/36/40). Insights forms use 40 → `size="lg"`.
- **Padding:** `input.padding.inlineStart/End` (8); icons `input.iconSize` (16).
- **Text:** 14/20 at every size. Use 16px on mobile so iOS doesn't zoom. Label is 14; helper is 12 (14 in Arabic). Label style changed 22 Nov (§7).
- **Colours:**
  - border: `border.strong`, then `border.focus` on focus (default / filled border → `border.input` since 22 Nov, §7)
  - focus also adds the `focus/ringInput` halo, as in the old kit: `box-shadow: 0 0 0 4px var(--nl-border-focus-halo)` (#435369 at 25%). Buttons and controls keep the solid `focus.ring`.
  - filled (old kit "Active"): not called `active`, because `:active` means pressed in CSS.
  - error: `border.error` + `text.error` message
  - disabled (as the old kit): field `bg.fieldDisabled` (white in Light as the old kit, #435369 in Dark), `border.disabled`, `text.disabled`
  - no hover state (not in the old kit). `readOnly` added 1 Dec (§12)
- **Required:** "*" in `text.error` + `aria-required`. Link the error message to the field with `aria-describedby`.
- **Old → new type names:** "Default" → `default` (grey addon box), "Icon Inside" → `iconInside`, "Phone Number" → `phone`.
- **Phone:** the number field keeps `dir="ltr"` on RTL pages.

### Select, Menu, MenuItem (built 11 Nov)

```tsx
<Select label="Member of" placeholder="Select an option" options={[{value, label, description?, icon?, disabled?}]}
  value={…} onChange={…} multiple searchable size="lg" error="…" disabled />
```

- **Field:** the same as TextInput (tokens, sizes, states). Focus = open: `border.focus` + `focus/ringInput`. The icon is `chevron-down`.
- **Multi-select:** the field shows "3 selected"; the menu stays open and items show a checkbox. (`type="multi"` with chips since 23 Nov, §7.)
- **Menu (as the Insights filter menu):**
  - `bg.surface`, `border.subtle`, `radius.md`, shadow `elevation/1`, no outer padding
  - sections divided by `border.subtle`:
    - header: search = TextInput `default` type with clear (x), padding `space.sm` (Figma `hasSearch`; fixed 29 Nov, §9)
    - actions (multi-select only): "Select all" = Button `secondary` sm, "Clear" = Button `neutral` sm, padding `space.xs`
    - list, padding `space.xs`
  - max-height about 320, then the list scrolls
- **MenuItem:**
  - `size="sm"` (Select and filter lists, as Insights): `bodyStrong.xs` 12 Medium (Arabic 14), min-height `menuItem.minHeight.sm` 32, `radius.sm`, gap `space.sm`, icon 16
  - `size="md"` (action menus, as the old kit): `bodyStrong.lg` 16 Medium, min-height 40, `radius.md`, icon 20
  - shortcut / count text (e.g. "3 dimensions") `text.secondary`
  - hover `bg.surfaceSunken`; selected `text.link` + check (multi: checked checkbox); disabled `text.disabled` (selected look changed 22 Nov, §7; `hasHelpIcon` added 29 Nov, §9)
- **A11y:** follow the WAI-ARIA combobox / listbox pattern: ↑ ↓, Enter, Esc, type-ahead, `aria-selected`, `aria-disabled`.

### Tabs, Tab (built 11 Nov)

```tsx
<Tabs value="overview" onChange={…}>
  <Tab value="overview" label="Overview" icon={…} />
</Tabs>
```

- **Style:** segmented, as the Insights tablist.
  - Track: `bg.surfaceSunken`, `radius.sm`, padding `space.xs` / `space.2xs`.
  - Tab: height `control.height.md` (36), padding `space.sm`, `bodyStrong.md` 14 Medium, `text.primary`.
  - Selected: `bg.surface` + `border.subtle` + `elevation/1`. Focus: `focus.ring` on the selected tab.
- **States:** no hover or disabled (not in the reference).
- **Optional icon:** `tab.iconSize` (16).
- **A11y:** WAI-ARIA tabs pattern with roving tabindex. ← → move between tabs, reversed in RTL.

### Tabs: two levels and count (15 Nov, from Strategy Builder)

```tsx
<Tabs variant="underline">…</Tabs>            // level 1: page sections
<Tabs variant="segmented">                     // level 2 (default): views inside the selected section
  <Tab value="missions" label="Missions" count={3} />
</Tabs>
```

- **underline:** no track fill, 1px `border.subtle` line under the row, gap `space.2xs`. Tab padding `space.md` / `space.sm` (44 high). Text `bodyStrong.md text.secondary`; selected `title.xs` (14 SemiBold) `text.link` + a 2px `border.info` indicator at the bottom (`borderWidth.strong`). Focus `focus.ring`.
  - The indicator is about 2.9:1 on white. That's fine because the selected tab also changes text colour and weight, but don't rely on the line alone.
- **count** (optional, both variants): 18px pill (`tab/countSize`, `var(--nl-tab-count-size)`; primitive `size/18`), `radius.full`, padding `space.2xs`, `bg.primarySubtle`, number `label.xs text.link`. Include it in the accessible name, e.g. "Missions, 3 items".
- **Rule:** never stack two rows of the same variant.
- Changes from Strategy: unselected text #6C7B98 → `text.secondary`, selected #0E7490 → `text.link`, count text #069ABD → `text.link` (AA).

### Breadcrumb (built 11 Nov)

```tsx
<Breadcrumb items={[{label:"Strategies", href:"/strategies"}, {label:"Programs", href:"…"}, {label:"Corporate Strategy 2026–2030"}]} maxItems={4} />
<Link href="/programs" icon={<ChevronLeft />}>Back to Programs</Link>   // back link; mirror the icon in RTL
```

- **Markup:** `<nav aria-label="Breadcrumb"><ol>…`. The last item is plain text with `aria-current="page"`.
- **Links:** `body.md` 14, `text.secondary`; hover `text.primary` + underline; `focus.ring`.
- **Current item:** `bodyStrong.md`, `text.primary`.
- **Separator:** "›" (12 Nov, old kit) in `text.secondary`, gap `space.xs`. Render with `aria-hidden="true"`; U+203A is bidi-mirrored, so `dir="rtl"` mirrors it (or use a chevron icon flipped in RTL).
- **More than `maxItems` levels:** first + "…" (opens a Menu) + last two.
- **Link:** optional leading icon (`icon` at the start).

### ButtonGroup (built 11 Nov)

```tsx
<ButtonGroup value="weekly" onChange={…} size="md">            // single choice → role="radiogroup", aria-checked
  <ButtonGroupItem value="weekly">Weekly</ButtonGroupItem>
</ButtonGroup>
<ButtonGroup><ButtonGroupItem icon={<ChevronLeft/>} aria-label="Previous" />…</ButtonGroup>   // actions → role="group"
```

- **Items:**
  - no fill, `border.strong`, `text.primary`; selected `bg.brand` + `text.onPrimary` (as the old kit)
  - `radius.sm` on the outer corners only; borders collapse (the first item has all sides, the others have no start side)
  - sizes sm / md / lg = Button height, padding and text; icon `button.iconSize`; focus `focus.ring`
- **No hover or disabled** (not in the reference).
- **Position** comes from `:first-child` / `:last-child` with logical sides (`border-inline-start`, `border-start-start-radius`), so RTL works without extra code. Mirror chevrons in RTL.

### Sidebar (built 11 Nov)

```tsx
<Sidebar collapsed={collapsed} onCollapsedChange={…}>   // persist per user (Insights "persisted state")
  <SidebarItem href="/" icon={<LayoutDashboard/>} label="Dashboard" />
  <SidebarSection title="Configuration">…</SidebarSection>
</Sidebar>
```

- **Panel:** `bg.inverse`, width 256 (collapsed 68, 44px icon-only items, no footer).
- **Header:** logo centred (collapsed: "N" mark).
- **Collapse button** (as Insights): `bg.surface` 32 square, `radius.sm`, chevron `icon.link` 20, half outside the outer edge at header height, `aria-expanded`. chevron-left when open, chevron-right when closed; mirrored in RTL.
- **Footer:** name + role, hidden when collapsed. Both dividers use `border.inverse` (white 40%).
- **SidebarItem:**
  - 36 high (`control.height.md`), `radius.md`, padding `space.sm`, icon 20 (`sidebarItem.iconSize`, required), `body.md` 14 `text.inverse`, labels truncate to one line
  - selected `bg.inverseSelected` + Medium + `aria-current="page"`
  - hover `bg.inverseHover` (white 8%)
  - focus `focus/ringInverse` (2px `bg.inverse` gap + 2px white)
  - collapsed: icon only, with the label in a Tooltip
- **Section title:** text style `font/overline`: 12 SemiBold, uppercase, letter-spacing 0.6px. Arabic `font/ar/overline` is 14 SemiBold with no uppercase. Hidden when collapsed.
- **Products:** insights and strategy, with the same item lists and order as their files, in Title Case. Icons come from the Strategy sidebar (Lucide: house, file-text, tag, clipboard-check, clock, users-round, chart-column, arrow-up-wide-narrow, settings · target, chart-no-axes-column, database, users, calendar, folder, list, clipboard, shield, user).
- **Nested items:** `level=2`, start padding `sidebarItem.paddingInlineStart.nested` (40). The parent has a chevron (`sidebarItem.chevronSize` 16; down closed / up open, `aria-expanded`). Children are hidden when collapsed.
- **Count badge:** optional Badge (subtle neutral), e.g. pending items.
- **RTL:** on the right; mirror the toggle icon.
- **Fix to earlier specs:** Tabs, ButtonGroup and MenuItem sm corners are `radius.sm` (4), not `radius.xs` (2).

### Progress (built 12 Nov)

```tsx
<ProgressBar value={52} size="md" tone="default" showValue aria-label="Assessment progress" />
<SegmentedProgress value={50} label="Progress" />          // 10 steps, value rounded to 10
<CircularProgress value={75} size="lg" label="3/5" />
```

- **Track:** `bg.progressTrack` (#E6E6E6, as Insights). **Fill:** `bg.progress` #4DB7D8. Tones: `bg.progressSuccess` (#22C55E), `bg.progressWarning`, `bg.progressError`.
- **ProgressBar:** height `progressBar.height.md` 12 / `.sm` 6, `radius.full`, value text `body.md` on the end side.
- **SegmentedProgress:** 10 segments, `segmentedProgress.height` 10; header "Progress:" `text.secondary` + value `text.link`.
- **CircularProgress:** `circularProgress.size.sm` 48 / `.lg` 80; starts at 12 o'clock and runs clockwise.
- **Always show the value as text:** the fill is only 1.6:1 against the track. Use `role="progressbar"` with `aria-valuenow` / `aria-valuemin` / `aria-valuemax`. RTL fills from the right.

### Data display (built 12 Nov)

- **Tokens:**
  - series `chart.series.1–6` in fixed order: navy, cyan, light cyan, indigo, amber, green (Dark: series 1 → #C6D2E3)
  - `chart.grid` #F0F0F0, `chart.axis` = text.secondary #666 (was #828898, failed AA), `chart.band`
- **StatCard:** `bg.surface`, `radius.md`, padding `space.md`, `elevation/2`; title `bodyStrong.md` `text.secondary`; value `heading.sm` + unit `bodyStrong.md`; FeaturedIcon top-end. (Trend and `tone="info"` added 19 Nov, §7.)
- **FeaturedIcon:** 32 square, `radius.sm`, icon 16; tones info / warning / success / brand / accent / error = `bg.<tone>Subtle` + `icon.<tone>`. `aria-hidden`.
- **ScoreCard:** CircularProgress md 64 + level Badge + title `title.md` + meta; selected = `bg.unread` + `border.info` (changed 29 Nov).
- **ChartCard:** title `body.md` `text.secondary` + legend (10px swatch + `body.xs`); `elevation/2`.
- **Charts** (Figma templates = visual spec): line 2px + 8px points; grouped bars 16 wide with `radius.sm` tops; radar stroke 2 + 10% fill; pie / donut with series order largest first and 2px surface gaps; max 6 slices.
- **RTL:** mirror the x axis order and the legend.
- **Question for front-end:** which chart library? (Recharts, ECharts, Chart.js…) We need one that can be themed with CSS variables and supports RTL.

### Pagination (built 12 Nov)

```tsx
<Pagination page={1} pageCount={12} onPageChange={…} />   // <nav aria-label="Pagination">, aria-current="page"
```

- **Look:** as Insights "Nav – pagination2": Previous · pages · Next, connected segments, right-aligned under the list (mirrored in RTL).
- **Item:** `control.height.md` (36), min width 36, padding `space.sm`, `body.md`, border `border.subtle` (shared borders), `radius.sm` on the outer corners.
- **States:** hover `bg.surfaceSunken`; current page `bg.brand` + `text.onPrimary`; focus `focus.ring`; disabled `text.disabled` (Previous on page 1, Next on the last page).
- **More than 7 pages:** 1 … current−1 current current+1 … last. The ellipsis is not clickable.

### Extras batch (12 Nov)

- **Alert** (replaces Toast): `<Alert tone="info|success|warning|error" title description action dismissible />`. Inline, in the page flow; not a floating toast. role="status" for info/success, role="alert" for warning/error. Token: `alert/iconSize`. (Action as a small Button since 22 Nov, §7.)
- **Stepper**: `<Stepper steps current />`; StepItem `state="complete|current|upcoming"`. Current step gets aria-current="step". Tokens: `stepper/indicatorSize`, `stepper/iconSize`. (Vertical 23 Nov, horizontal `count=3|4|5|6` 26 Nov.)
- **FileUpload / FileItem**: from the Insights wizard dropzone. Dropzone: dashed 2px (6/4) `border.subtle`, `radius.sm`; dragOver = `border.info` + `bg.infoSubtle`; error = `border.error` + hint `text.error`. Use a real `<input type="file">` inside a labelled button so the zone works by keyboard. Props: `label accept maxFiles maxSize`. FileItem: `file.status="uploaded|uploading|error"`, uploading shows ProgressBar md. Tokens: `fileUpload/iconSize`, `fileItem/iconSize`. The dragOver and error states show their own fixed copy ("Drop to upload", the error message).
- **EmptyState**: `<EmptyState surface="plain|bordered" icon title description action />`. FeaturedIcon tone brand; the action is Button primary md (not Strategy's navy). Bordered = dashed `border.subtle` 2px, `bg.surface`, `radius.md`.
- **Date field**: TextInput pattern, not a new component: iconInside + trailing calendar IconButton (aria-label "Choose date"), format DD-MM-YYYY (as in Insights), range = two fields From / To. No calendar popover in v1. **Question:** native `<input type="date">` can't show DD-MM-YYYY, so please confirm the approach (masked text input?).
- Skipped on 12 Nov: Spinner, Toast, Tooltip. **Tooltip was added on 29 Nov** (§9).
- **Reference fixes (12 Nov):** Tab icon–label gap is `space.2xs` (4). Icons are optional (`icon` prop): use them for all tabs in a group or none.

### Table (12 Nov)

- Rebuilt from the old kit Table cells used across Insights. Use a real `<table>`: `<th scope="col">`, sortable headers are buttons with `aria-sort`, and each row checkbox gets an `aria-label` with the row name.
- **TableHeaderCell:** height `table/headerHeight` (48), `bg.surfaceSunken`, label `font/title/xs` (14 SemiBold), bottom `border.default`. Sort icon is 16, sits next to the label, and is `icon.subtle` when unsorted, `icon.default` when ascending or descending.
- **TableCell:** min height `table/rowMinHeight` (54), padding `space.sm` / `space.md` (avatar, actions and menu cells use `space.xs` vertically), bottom `border.default`.
  - Types: text · avatar (Avatar sm + `bodyStrong.md` + `body.xs` text.secondary) · badge · actions (IconButton brandSubtle sm) · menu (⋮) · progress (ProgressBar sm) · checkbox (`table/checkboxColumnWidth` 48). More types in §7.
  - Row state: hover `bg.hover` (CSS) · selected `bg.selected` with the checkbox checked.
- **Rules:**
  - Header labels in Title Case.
  - Dates DD/MM/YYYY.
  - Text aligns start, numbers align end.
  - The actions column is last, end-aligned and fixed width; more than 2 actions go in a menu.
  - Pagination sits below the table, end-aligned. With no data, show EmptyState plain inside the table frame.
  - The header checkbox shows indeterminate when only some rows are selected.
- **Actions cell:** view · delete · print. Delete uses IconButton `variant="dangerSubtle"`: `bg.errorSubtle`, hover/pressed `bg.errorSubtleHover` (`var(--nl-bg-error-subtle-hover)`), icon `icon.error`.
- **Container:** table + pagination sit in a card (`bg.surface`, `radius.md`, padding `space.md`), as in Insights.

### Card (12 Nov, slots)

- From the Insights cards: Assessment Models 951-11805 and General Dashboard 1077-28445.
- `<Card>` (article) is the container only: `bg.surface`, `border.accentSubtle` (indigo at 20%), `radius.md`, shadow `elevation/card` (`0 6px 16px rgb(0 0 0 / 5%)`). The Figma slot `content` = children.
- **Parts, in this order:**
  - `<Card.Header size="md|lg">`: title 16 Medium (`bodyStrong.lg`) / 18 Medium (`bodyStrong.xl`), optional Badge and ⋮ IconButton ghost sm.
  - `<Card.Text variant="description|subtitle">`: `body.xs` / `bodyStrong.xs`, `text.secondary`.
  - `<Card.Meta layout="row|stacked">`: items with an 18px icon (`icon.subtle`) + `bodyStrong.xs text.secondary`. Gaps: `space.2xs` icon–text, `space.sm` between items in a row, `space.xs` stacked.
  - `<Card.Divider variant="solid|dashed">`: `border.subtle`, full width. Dashed sits above two buttons.
  - `<Card.Progress label value>`: value in `text.info`, ProgressBar md.
  - `<Card.Actions>`: either one full-width Button lg secondary with a trailing chevron, or two Buttons md (brandSubtle + primary) with gap `space.md`.
- Section padding is `space.md` on the sides and `space.xs` vertically (header top `space.md`; actions `space.md`).
- **States:** only clickable cards (the whole card is one link) get hover (`border.accent` + `elevation/2`) and focus (`focus.ring`). Never put buttons inside a clickable card. `disabled` added 23 Nov (§7); `selected` added 29 Nov (§9).

### Modal · ConfirmDialog · Drawer (12 Nov)

- From Insights: Add Dimension 951-46391, Delete User 951-73556, Edit Recommendation 2092-18747.
- **Modal:** `size="sm|md|lg"` (560 / 784 / 960; sm was 448 until 29 Nov), `bg.surface`, `radius.lg` (16), shadow `elevation/card`.
  - Header: `title.lg` + close IconButton ghost sm (`aria-label="Close"`), padding `space.lg` / `space.xl` / `space.md`.
  - Body: padding `space.xl`, gap `space.md`, `border.subtle` on top.
  - Footer: `border.subtle` on top. (Actions on the end since 19 Nov, §7.)
- **ConfirmDialog:** 448, padding `space.lg`, centred: FeaturedIcon, `title.lg`, message `body.sm text.secondary`, then Cancel (`neutral`) + confirm, full width, gap `space.lg`. `intent="destructive"` uses **Button `variant="danger"`**: `bg.error`, hover `bg.errorHover`, pressed `bg.errorPressed`. No shadow. (`success` 19 Nov, `warning` 23 Nov.)
- **Drawer:** 440 wide, full height, opens from the inline end (left in RTL), `border.subtle` on the inner edge, `elevation/2`. Header padding `space.sm` / `space.md` with a bottom border; body padding `space.md`; two full-width buttons at the bottom.
- **Backdrop:** `bg.backdrop` (black 20%, dark mode black 50%).
- **Behaviour:**
  - Modal and Drawer use `role="dialog"`, ConfirmDialog uses `role="alertdialog"`. All get `aria-modal="true"` and `aria-labelledby` pointing at the title.
  - On open, focus goes to the first field, or to Cancel when the action is destructive. Focus is trapped inside and returns to the trigger on close.
  - Esc and ✕ close all three. Clicking the backdrop closes Modal and Drawer, but not ConfirmDialog.
  - Only one dialog at a time.

### Textarea (12 Nov)

- `<textarea rows="3">` with a `<label>`. Same states and tokens as TextInput (default · focus with halo · filled · error · disabled), padding `space.sm`, `radius.sm`.
- Min height `textarea/minHeight` (80, `var(--nl-textarea-min-height)`); grows with the text; resize vertically only.
- Optional counter ("0/500 characters", `body.xs text.secondary`) inside the field at the bottom end (as Insights), announced with `aria-live="polite"`. Helper and error text are linked with `aria-describedby`.

### TopBar · CountBadge (12 Nov)

- From the Insights header (951-41592). `<header role="banner">`, sticky, full width next to the Sidebar. `bg.surface`, shadow `elevation/header` (`0 4px 16px rgb(0 0 0 / 6%)`), padding block `space.md`, inline-start `space.xl` (32), inline-end `topBar/paddingInlineEnd` (40, component token, as Insights).
- **Start:** title `title.lg text.primary` (Insights #4D4D4D replaced, documented) + subtitle `body.xs text.secondary`.
- **End:** IconButton neutral md for notifications, theme toggle and language switch (gap `space.sm`), then the user block (gap `space.lg`): name `title.xs`, role `body.xs`, Avatar initials subtle md (36). The user block is a button with `aria-haspopup="menu"` that opens a Menu.
- Every icon button needs an `aria-label` ("Notifications, 4 unread", "Switch to dark mode", "العربية").
- **CountBadge**: `bg.error`, count in `label.xs text.onPrimary`, min 16, `radius.full`, 1.5px `bg.surface` ring. Shows "9+" above 9; hidden at 0; `type="dot"` when there's no number.
- The badge sits inside the bell button at the top end (x16, y5 in a 36 button; RTL mirrors). RTL: title on the right; actions and user on the left.

### Notifications (12 Nov)

- From the Insights dropdown (951-42739), opened from the TopBar bell.
- **NotificationPanel:** 384 wide, `role="dialog"` with `aria-label="Notifications"`, anchored to the bell (`aria-expanded`). `bg.surface`, `border.subtle`, `radius.md`, `elevation/card`.
  - Header: `title.sm` + "Mark all as read" (`bodyStrong.xs text.link`, a button).
  - List: `<ul>`, max height 360, scrolls.
  - Footer: "View all notifications" (`bodyStrong.md`).
  - Empty: EmptyState plain ("You're all caught up").
  - Esc closes it and returns focus to the bell. In RTL it aligns to the left edge of the bell.
- **NotificationItem:** a link `<li>`, padding `space.sm` / `space.md`, gap `space.sm`.
  - Icon: a solid 32 circle with a 16 icon in `icon.onPrimary`. The fill follows `type` and uses the exact Insights colours, through component tokens `notificationItem/iconBg/{type}`:

    | Type | Colour |
    |---|---|
    | info (assigned) | #15A3C7 |
    | accent (reminder) | #9E5CF7 (primitive `purple/500`) |
    | success (published) | #22C55E |
    | warning | #F59E0B |
    | error | #DC2626 |

    White on info, success and warning is below 3:1, so the title text must carry the meaning (documented).
  - Text: title `bodyStrong.xs`, message `body.xs`, time `body.xs text.secondary` (relative time, exact date in a title attribute).
  - **Unread:** `bg.unread` (`var(--nl-bg-unread)`), a 4px `border.info` on the inline start, and an 8px dot in `notificationItem/unreadDot` (#15A3C7). Also say "Unread" in visually hidden text.
  - Opening an item marks it as read; "Mark all as read" also clears the TopBar CountBadge.

### Logo (12 Nov)

- `<Logo tone="default|inverse|dark">` and `<LogoMark tone="default|inverse|dark">`. The Figma property was renamed from "styl" (Logo Color / Logo White / logo Dark) to `tone`.
- Export the artwork as SVG from the components. Logo minimum width is 96, LogoMark 20. Clear space = the mark's height. The logo does not mirror in RTL.
- `alt="NuLyne"`; when the logo links home, use `aria-label="NuLyne home"`.

### From the Insights review (12 Nov)

- **ChoiceCard:** an answer option as a bordered card (Take Assessment). `type="radio|checkbox"`, a `<label>` wrapping the input, grouped in a `<fieldset>` + `<legend>`. (`button` and `tile` types added 23 Nov, §7.)
  - Card: `border.default`, `radius.sm`, padding/gap `space.md`, `body.md` label, optional `body.xs` description.
  - Hover `bg.hover`; focus = focus ring on the card; selected `bg.accentSubtle` + `border.accent`.
- **SortableItem:** reorderable list item (New Pillar).
  - `variant="nav"`: selectable list item. Default `bg.surfaceSunken`; selected `bg.unread` + 3px `border.selected` on the inline start, title `title.xs`.
  - `variant="row"`: handle outside a bordered card (`border.default`, `radius.md`, padding `space.sm`) with title `body.sm`, badges, and edit/delete IconButton ghost sm (`icon.subtle` / `icon.error`).
  - Dragging state: `elevation/2`. The handle is `grip-vertical` 16.
  - Keyboard reorder: handle button, Space to pick up, arrow keys to move, Space to drop, with an `aria-live` announcement.
- **Tag / TagInput:** a Tag looks like Badge subtle info (`bg.infoSubtle`, `body.xs text.info`, `radius.sm`, 24 high) plus a 16 remove `<button aria-label="Remove …">` with a 12 ✕.
  - TagInput = TextInput md (no label) + Button md "Add" (secondary since 22 Nov) (Enter also adds) + the Tags wrapping below with gap `space.xs`.
  - Backspace in an empty field removes the last tag.
- **PageHeader:** `<h1>` in `title.lg` + description `body.md text.secondary` (gap `space.sm`) + actions on the end. (Reworked 18–25 Nov, §7.)
- **FormFooter:** sticky bottom bar for long forms. `bg.page`, `border.subtle` on top, padding `space.md` / 40 (`topBar/paddingInlineEnd`). Actions at the end, gap `space.md`: Cancel (ghost) · Save draft (secondary) · Publish (primary lg + chevron). (Fixed actions since 19 Nov, `layout` 23 Nov, §7.)

### Gaps from the Insights review (12 Nov)

- **TableCell `type="score"`:** value (`bodyStrong.md text.link`, prop `score`, e.g. "3.8") over max (`body.2xs text.secondary`, prop `scoreMax`, "out of 5"), centred.
- **ProgressSummary:** `bg.surface`, `radius.md`, padding/gap `space.lg`.
  - Title `title.lg` + description `body.md text.secondary` on the start side.
  - Percentage `heading.sm text.link` with a "Complete" label (`body.xs`) on the end.
  - ProgressBar md below, with `aria-valuetext` like "50% complete".

### NumberInput (12 Nov)

- Not in Insights. It follows the Strategy shape, built from our tokens.
- `<input type="number" inputmode="numeric" min max step>` (role spinbutton) with − / + `<button aria-label="Decrease|Increase">`. Arrow keys step the value; − is disabled at min, + at max.
- **Container:** pill (`radius.full`), height `control.height` sm/md/lg (32/36/40), `bg.surface`, `border.strong`, padding `space.2xs`, gap `space.xs`.
- **Step buttons:** round, `numberInput/stepSize/{sm|md|lg}` (20/24/28).
  - Decrease: `bg.surfaceSunken` with icon `icon.subtle`.
  - Increase: `bg.primarySubtle` with icon `icon.link`.
- **Value:** `body.sm|md|lg text.primary`, centred, min width 32.
- **States:** focus: `border.focus` + `focus.ringInput`; disabled: `bg.fieldDisabled`; readOnly: value only, `bg.surfaceSunken`.
- Use it for small ranges only. Large or exact numbers use TextInput.

### Activity & RACI (12 Nov)

- From the Strategy project workspace (visual only), built from our tokens.
- **ActivityItem:** an `<li>` in an `<ol>`, newest first. `bg.surface`, `border.subtle`, `radius.md`, padding `space.sm` / `space.md`, gap `space.2xs`.
  - comment: meta in `bodyStrong.md text.link`.
  - update: Badge info "Update" + meta in `body.md text.secondary`.
  - Text `body.md`. The date goes in `<time datetime>`.
  - Also used for reviewer feedback in the Change Package (§9).
- **MetricCard:** `elevation/card`, padding `space.md`, label `bodyStrong.md text.secondary`, value `title.lg` coloured by tone (`text.success|warning|error|info`), optional detail.
- **FactCard:** `border.subtle`, `radius.md`, label `title.xs`, field `body.md text.secondary`, value `body.md`. Also the version boxes in the Change Package (§9).
- **BarListItem:** label `bodyStrong.md` + value `title.xs` on the end, ProgressBar md below, gap `space.xs`.
- **RACI matrix:** a real `<table>`.
  - Rows: `border.subtle`, `radius.sm`, padding `space.sm`, cells 48 wide.
  - Header: `bg.surfaceSunken`, letters `title.xs text.link` in `<abbr title="Responsible|Accountable|Consulted|Informed">`.
  - Cells: allowed = check `icon.link`, denied = minus `icon.disabled`, each with visually hidden text.
  - A note row has one text across the four cells (e.g. "System auto-logged").

### RACI assignment (15 Nov, Table pattern)

- The checkbox RACI matrix in Edit Strategy and Strategy Builder (department level and employee level). It's a form field built from Table parts, not a new component.
- `<fieldset>` + `<legend>` (the field label, "*" in `text.error` when required) around a real `<table>`.
  - Header: TableHeaderCell; R / A / C / I in this order with `align="center"`.
  - Department: TableCell `type="text"`. Member: TableCell `type="twoLine"` (name `bodyStrong.md` + job title `body.xs text.secondary`, no avatar).
  - Role cells: TableCell `type="checkbox"` (centred). Each checkbox needs an `aria-label` such as "Digital Office, Responsible".
- No column dividers: the checkbox cell's inline-end border is for the row-selection column in data tables, so drop it here.
- A row can hold more than one role. Which roles are required is a product rule, not part of the DS.
- RTL: columns mirror (Member / Department on the right).

### Shared

- **Heights don't change with language** (decided 11 Nov, as in MUI and Material). Single-line components use fixed height tokens (`control.height.*`, `badge.height`); Arabic text is larger inside the same height. Multi-line content hugs its content.
- `control.height.sm/md/lg` (32/36/40) is shared with Text Input and Select, so they line up in a row.

## 6. Draft message (update before sending)

> Hi Ahmed, Hani,
>
> Mustafa approved the DS foundations. The tokens are ready in Light and Dark and follow what Insights uses today, with a few changes:
> https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/NuLyne-Design-System-v.01 (start with Getting started, then the Accessibility page)
>
> What changes from the current UI:
> • Accessibility fixes (WCAG AA), using the nearest passing colour: secondary text #808080 → #666666, placeholder #A6A6A6 → #666666, and darker success, warning, info and error badge text and filled badges.
> • Consolidations: one text colour (#212B37), one page background, two border greys, one cyan tint.
> • The scheduled assessment icon moves from #1568C7 to the existing navy tint.
>
> Unchanged: cyan main action (#0081A1), links, navy ghost buttons, the sidebar, the focus border.
>
> The Accessibility page has the full table: old colour → token → new colour, contrast, and where each one is used. Token names follow our convention (e.g. --nl-text-secondary).
>
> A few questions for you are in §4 of the handoff. Component, pattern and template APIs are in §5–§10, so they match your components.
>
> Thanks!

## 7. Patterns & templates (18–26 Nov)

DS file → one page per pattern under "— Patterns —" (➔ Layout: AppShell, SplitLayout, AuthLayout · ➔ Containers: Panel, DataPanel, CardGrid, LibraryCard, DetailSection (+ DetailItem), GroupedList (+ GroupedListGroup, QuestionItem) · ➔ Data blocks: FilterBar, StatRow, ResultSummary · ➔ Builders: StructureTree, QuestionFields, NodeEditor, ScalePreview, LibraryPicker · ➔ Forms: ModalForm, FormPage (+ FormSection), TableField, ToggleSection) and one page per template under "— Templates —" (Builder, Dashboard, Result, Settings, SignIn, TakeAssessment, List, Library, Detail, RecordForm, Wizard; ChangePackage from 29 Nov). Each pattern has a "· docs" container (Overview, Changes from the reference, Anatomy, Properties, Do / Don't, Preview Light / Dark / RTL). TreeItem and TreeNodeIcon are on the "Tree" components page; FormulaBuilder on "Formula builder".

### Library audit fixes (23 Nov) — read first

From the library checks audit (`claude/library-checks-audit-2026-11-23.md`). Figma is updated; code should follow.

- **Token renames:** `text/infoMuted` → **`text/infoSubtle`** (`--nl-text-info-subtle`), `text/infoEmphasis` → **`text/infoStrong`** (`--nl-text-info-strong`). Values unchanged. `statCard/infoLabel` and `statCard/infoValue` now alias the new names.
- **Removed:** `border/emphasis` (no longer used anywhere).
- **`border/focusHalo`** now aliases new primitives `color/primary/a25` (#435369 at 25%, Light) and `color/primary/a35` (#C6D2E3 at 35%, Dark) instead of raw rgba.
- **New spacing steps:** primitives `space/6`, `space/10`; semantic **`space/2xsPlus`** (6, `--nl-space-2xs-plus`) and **`space/xsPlus`** (10, `--nl-space-xs-plus`), gap and padding only. Used by ChoiceCard tile, StepItem and the library card rows. ⚠️ Please confirm the names.
- **Hidden primitives:** 7 primitives that showed in pickers now have no scopes. Primitives are never applied directly, with two proposed exceptions (to confirm): `size/*` for fixed dimensions, and `chart/*` as a fifth colour group.
- **Descriptions:** every Semantic and component token now has a usage description (exported in the JSON `$description`).
- **Icons:** all 1,666 icon strokes are bound to `icon/default`, so an icon with no override is `icon/default`, not #000.
- **Tabs:** `hasTab5` / `hasTab6` replaced by **`count=4|5|6`** (code: render the tabs you pass; no prop needed).
- **Corners and spacing:** components, patterns and templates are bound to Semantic `space/*` / `radius/*` (≈3,700 bindings); `radius/full` uses the Semantic token.
- **Property names kept as built (decided 23 Nov):** `tone` / `type` / `intent` for meaning; `variant` / `type` / `style` / `surface` for appearance; `checked` / `collapsed` / `isExpanded` / `isCheckbox` for true/false; TableHeaderCell `sort` has `none` and `unsorted`. Map them to your own prop names; don't use `style` as a prop name.
- **Raw values left on purpose:** List import step indent 44 (32 indicator + 12 gap), Builder empty-state padding 96, Data display BarChart gap −2 (bars touch), LibraryCard bottom padding 60 on 3-level cards (Figma-only equal-height fix; in code use the grid).

### Text field border change (22 Nov) — pending Mustafa

- New semantic token **`border/input`** → `color/gray/150` #D9D9D9 (Light) / `color/primary/500` #435369 (Dark) · `--nl-border-input`. Scope: stroke only.
- Used by TextInput (all types and sizes), Textarea, Select and NumberInput for the **default and filled** states, and by the TextInput add-on dividers (leading icon box, phone country code).
- Replaces `border/strong` #808080 (default) and `border/emphasis` #333333 (filled; token since removed) on fields. Empty and filled fields now look the same, as in the Insights screens.
- Unchanged: focus `border/focus` + `focus/ringInput`, error `border/error` (red/600), disabled `border/disabled` #BFBFBF, NumberInput read-only `border/subtle`. `border/strong` stays in the token set for other uses.
- Why: Alaa's decision — the #808080 stroke looked harsh; match Insights.
- **Accessibility exception, pending:** #D9D9D9 on white is 1.41:1, below WCAG 1.4.11 (3:1 for the field boundary). This reverses the 11 Nov decision (#808080, 3.95:1) that Mustafa approved. **Mustafa decides at delivery.** If he keeps #808080, only the `border/input` value changes (→ `gray/400`); no component work.

### Field label change (22 Nov)

- TextInput, Textarea and Select labels: `font/body/md` (Regular 14/20) → **`font/label/lg`** (Medium 14/20); RTL `font/ar/label/lg`. Colour unchanged: `text/primary`, disabled `text/disabled`; required "*" unchanged.
- Insights screens use Medium 12/18; we match the weight and keep 14 to match the field text (Alaa, 22 Nov).

### Layout rules (all patterns)

- **Content area:** inside the AppShell, padding `appShell.contentPadding` (40, component token → `space/40`; Insights uses 42; confirmed 19 Nov). At 1728 the content is 1392 wide.
- **12-column grid** for the content: `grid-template-columns: repeat(12, 1fr)`, gap `space.lg` (24). Column = 94 at 1392.
  - Spans used: 12 (full) · 6/6 · 4/8 · 7/5 · 3 (4-up) · 4 (3-up).
  - The one exception: a 5-up StatRow uses `repeat(5, 1fr)`.
- Blocks stack vertically with `space.lg`.
- `grid/desktop` (32 margin) is unchanged; it's for screens without the AppShell.
- Everything uses logical properties (`padding-inline-*`, `inset-inline-*`), so RTL mirrors with `dir="rtl"` and no extra props.

### AppShell

```tsx
<AppShell sidebar={<Sidebar product="insights" collapsed={…} />} topBar={<TopBar title subtitle user />}>
  {page}
</AppShell>
```

- Sidebar (start side, 256 / 68 collapsed) + TopBar (sticky) + `<main id="main">`. Only `main` scrolls.
- **A11y:** landmarks `nav aria-label="Main"`, `header`, `main`; a "Skip to content" link first in the tab order.
- Sidebar collapsed state is saved per user.
- Not used on sign-in / password pages. Dialogs, drawers and the notification panel render outside `main`.

### SplitLayout (19 Nov)

```tsx
<SplitLayout split="listDetail" | "equal" | "mainAside" start={…} end={…} />
```

- 12-column grid in the content area, gap `space.lg`. listDetail = 4+8 (448 + 920), equal = 6+6 (684 + 684), mainAside = 7+5 (802 + 566).
- Panes top-aligned, each hugs its content. `start` comes first in the DOM, so RTL needs nothing extra. Below desktop the panes stack, start first.
- Recipe "sidebar + 3 cards" (most common Insights layout, 41 rows): `split="listDetail"` with `<CardGrid columns={3}>` in `end`. Those cards don't line up with the page columns (as in Insights).
- Insights mapping: 437 + 926 → listDetail; 660 / 680 pairs → equal; 790 + 570 → mainAside. Gap 25 → 24.

### Panel

```tsx
<Panel density="compact" | "comfortable" title description actions={…}>{children}</Panel>
```

- `bg.surface`, `radius.md` (8) in both densities (Insights builder panels at 12 → 8), shadow `elevation/card`.
- compact: padding / gap `space.md` (data: filters, tables, lists). comfortable: `space.lg` (form sections, details).
- Header (optional): title `bodyStrong.lg text.primary`, description `body.sm text.secondary`, actions on the end (gap `space.sm`). No header when `title` is not set. The header has no background.
- **A11y:** `<section aria-labelledby>`; title is `<h2>`.
- **Panel vs Card:** Card = one record in a set (`<article>`, accent border, can be clickable). Panel = a section of the page (`<section>`, no border, never clickable, never nested).
- **Numbered header (25 Nov):** `<Panel density="comfortable" number={1} title="Core Fields">` (Figma `hasNumber`, exposed number Badge subtle info before the title). For numbered form sections (Strategy element forms). The number is part of the heading text for screen readers only if it adds meaning; otherwise `aria-hidden`.

### FilterBar

```tsx
<FilterBar search={{ placeholder: "Search…", value, onChange }}>
  <Select placeholder="Sort by: Date Updated" … />
  <Select placeholder="Filter by: All Types" … />
</FilterBar>
```

- Row, space-between, gap `space.md`, height `control.height.lg` (40).
- Search: TextInput `iconInside` lg, no label, fills up to **`filterBar.searchMaxWidth`** (440, → `size/440`).
- Each Select: lg, no label, **`filterBar.filterWidth`** (200, → `size/200`); shows its current choice in the placeholder style (decided 18 Nov).
- Max 3 filters; more go behind one "Filters" control (see §8). No page actions in the FilterBar.
- **A11y:** wrapper `role="search"`; `<input type="search">` with an `aria-label` naming the list; clear button when filled; announce the result count with `aria-live="polite"`.

### StatRow

```tsx
<StatRow>{stats.map(s => <StatCard key title value suffix icon />)}</StatRow>
```

- `<ul>` grid: count 3 → span 4 (448), count 4 → span 3 (330), count 5 → `repeat(5, 1fr)` (259). Gap `space.lg`.
- Same kind of number per row. Max 5.
- Each `<li>` keeps label and value together ("Total Assessments, 200").

### StatCard change (19 Nov)

```tsx
<StatCard tone="neutral" | "info" title value suffix icon
  trend={{ direction: "increase" | "decrease", value: "2.56%", label: "Increased By" }} />
// Figma: tone, hasTrend, trend, trendValue, trendLabel (+Ar)
```

- Trend line under the value: label `body.xs statCard.trendLabel`, value `body.xs` in `text.success` / `text.error`. Off by default; existing usage unchanged.
- `tone="info"` = Insights Pillar Library card: bg `bg.unread`, 1px border `statCard.infoBorder`, chevron 16 + label `body.md statCard.infoLabel`, value `title.sm statCard.infoValue`, no FeaturedIcon. `hasIcon` shows the chevron (decorative, as in Insights; no interaction). Values can be text (Created By, Model Type).
- New semantic tokens (Light = exact Insights / Dark):
  - `text/infoSubtle` (was infoMuted) → `color/secondary/600` #15A3C7 / `color/secondary/500` · `--nl-text-info-subtle`
  - `text/infoStrong` (was infoEmphasis) → `color/secondary/800` #0081A1 / `color/secondary/300` · `--nl-text-info-strong`
  - `border/infoSubtle` → `color/secondary/400` #72CBE9 / `color/secondary/a34` · `--nl-border-info-subtle`
- New component tokens (alias semantic, so they follow Light / Dark):
  - `statCard/infoLabel` → `text/infoSubtle` · `--nl-stat-card-info-label`
  - `statCard/infoValue` → `text/infoStrong` · `--nl-stat-card-info-value`
  - `statCard/infoBorder` → `border/infoSubtle` · `--nl-stat-card-info-border`
  - `statCard/trendLabel` → `text/secondary` (#666 / primary/300) · `--nl-stat-card-trend-label`
- **Accessibility exception (accepted 19 Nov), Light only:** on `bg.unread` the label is 2.86:1 and the value 4.35:1, below WCAG AA 4.5:1. Kept to match Insights. Dark passes (label 6.1:1, value 9.7:1). Trend label 5.5:1.

### CardGrid

```tsx
<CardGrid columns={3 | 2}>{cards}</CardGrid>
<Pagination … />
```

- `<ul>` grid, each Card `<li>` spans 4 (3 columns) or 6 (2 columns); gap `space.lg` both directions.
- One card type per grid. Pages of 6 / 9 (3 cols) or 4 / 6 (2 cols).
- Pagination below, end side; hide when everything fits. No results → EmptyState, FilterBar kept.
- The PageHeader view toggle swaps CardGrid ↔ DataPanel.
- **RTL order (Alaa, 23 Nov: left as is in Figma):** the Figma `dir=rtl` CardGrid variants keep the LTR column order. In code a CSS grid inside `dir="rtl"` places the first card on the right — build it that way.

### DataPanel

```tsx
<Panel density="compact" title="Assessments History">
  <FilterBar … />
  <Table … />
  <Pagination … />
</Panel>
```

- Full width (span 12).
- Figma: `DataPanel` content table | empty × dir, exposed Panel with FilterBar, table and Pagination in its slot. Used by every list table since 23 Nov: List (history, lists, members), Settings roles, Dashboard history, Result participants.
- Title only when the page has more than one section. Off when the PageHeader names the table (Roles and Permissions, decided 18 Nov) → use `aria-label` on the section instead.
- Empty: EmptyState (plain) replaces table + pagination; the FilterBar stays.
- **A11y:** real `<table>` (see Table), `nav aria-label="Pagination"`, result count via `aria-live`.

### FormPage + FormSection (22 Nov)

```tsx
<FormPage title description footer={<FormFooter … />}>        // Figma: dir; pageHeader, formFooter exposed; hasFooter; sections slot
  <FormSection title="Assessment Information" columns={1 | 2}>{fields}</FormSection>
</FormPage>
```

- FormPage = PageHeader + sections (gap `space.lg`) + FormFooter (optional: Settings has none; the assessment launch form has Cancel + Review Assessment).
- FormSection = Panel comfortable; fields stack with `space.md`; `columns=2` rows put two fields side by side (Start / End Date), gap `space.lg`; a label + action row (Password → Change password) sits inside the section: label `label.lg` on the start, Button outline md on the end.
- Reference: Insights Settings (951-72328), assessment launch form (951-61607).

### ResultSummary (22 Nov)

```tsx
<ResultSummary title status={{ label: "Completed", tone: "success" }} description meta={{ author: "Ahmed Hassan", publishedAt }} />
// Figma: dir; hasStatus (status Badge exposed), hasDescription, hasMeta; metaAuthor / metaDate (+Ar)
```

- Card: `bg.surface`, `radius.md`, padding `space.lg`, gap `space.xs`, `elevation/card`. Title `title.lg` (Insights Medium 20; no Medium 20 style) + Badge subtle; description `body.md text.secondary`; meta = icon 16 `icon.subtle` + `body.md text.secondary`, gap `space.md`.
- Result page header (composition, not one component): PageHeader with Share (secondary) + Export Report (primary, download icon) → ResultSummary → Tabs `segmented` with leading icons → StatRow 5 (icons / tones as Insights: flag info, refresh-ccw-dot warning, timer info, users success, files accent).
- Tabs (22 Nov; 23 Nov: Figma `count=4|5|6`): up to 6 tabs; the result page uses 5 (Overview, Pillar Analysis, Gap Analysis, Participants, AI Recommendations), Deployed Models 6 (+ History).

### Result parts (22 Nov, page "Result parts" under ➔ Display)

```tsx
<BulletItem size="md" | "sm" text />                       // info dot (6px, icon.info) + text (body.md / body.xs, text.secondary)
<BreakdownItem title subtitle score="4.0" progress={80} />  // boxed: bg.surface, border.subtle, radius.md, padding space.sm; title bodyStrong.lg, subtitle body.xs, score Badge subtle (tone by score), ProgressBar md (default colour)
<Disclosure title="Gap Analysis Methodology" expanded>{children}</Disclosure>  // bg.accentSubtle, border.accentSubtle, text.accent; aria-expanded
<GapCard priority title sections tags scores />             // bg.surface, border.subtle, radius.md, padding space.lg; boxes bg.surfaceSunken
<RecommendationCard tags title>{bullets}</RecommendationCard>
```

- Figma ProgressBar has value steps (0–100 by 25); code takes any value.
- Score badges in GapCard: Current = info, Target = success, Gap = error.

### ResultTemplate (22 Nov, LTR + RTL)

- `tab` = overview · pillarAnalysis · gapAnalysis · participants · aiRecommendations. Common: PageHeader (Share + Export Report) and Tabs segmented with icons, full width (the tab bar stretches, tabs stay at the start).
- overview: ResultSummary above the tabs · StatRow 5 without trends · RadarChart "Score Visualization" | LineChart "Assessment Level Distribution" (SplitLayout equal) · Pillars Overview (ScoreCards by level tone, 3 per row).
- pillarAnalysis: ScoreCard list | detail as three Panels: header (CircularProgress lg with the score "3.8", title, description, level Badge) · Coverage Summary (two bordered items: CardMetaItem icon + label, value label.lg) · Dimension Breakdown (boxed BreakdownItems).
- gapAnalysis: StatRow 5 · Disclosure · BarChart full width · Overall Gaps (BulletItems) + GapCards (2 per row).
- participants: DataPanel (search + one filter, table: Name two-line, Assignments = assessment Badge + neutral scope Badge ("Whole", "Pillars (1)"…), Status Badge, Last Activity, view action IconButton brandSubtle, pagination). Columns: Status 180, Last Activity 240, Actions 140, Name and Assignments share the rest.
- aiRecommendations: Overall Recommendations (BulletItems) · ScoreCard list | detail (level Badge + Edit, overview bullets, RecommendationCards).
- ResultSummary meta = two `CardMetaItem` (author, published date).
- RTL: all five tabs exist with Arabic content (`dir` = ltr · rtl, 10 variants). Phrases use Arabic-Indic digits (as the component Arabic defaults); scores and stat values stay in Western digits. In Figma the charts keep their LTR geometry (only labels are translated); in code the chart library mirrors the axes for `dir="rtl"` (x-axis reversed, y-axis on the right).
- RadarChart: outline + 10% fill (`chart.series.4`), as the component and Insights.

#### Component changes from the result review (22 Nov)

```tsx
<ScoreCard tone="success" | "default" | "error" state="default" | "selected" title meta />  // tone drives the ring (CircularProgress tone) and level Badge (success / accent / error) — Insights L4 / L3 / L2
<TableCell type="badge" hasSecondaryBadge />   // second Badge, tone neutral, after the main one (RTL: before)
```

- Charts adapt to their container (spec for the chart library): grid lines and bands stretch, y-axis fixed at the start, series / points / x labels spread over the width; bar groups share the width equally (bars keep 16px); radar stays centred. ChartCard: chart = 100% width.
- ScoreCard selected uses `bg/unread` + `border/info` (29 Nov, for contrast).
- Open question: which level maps to which tone (Insights shows L4 green, L3 blue, L2 red; no L1 / L5 example). To confirm with the Level Scale rules.

### DashboardTemplate (22 Nov, LTR + RTL)

```tsx
<DashboardTemplate case="default" | "createMenuOpen" | "notificationsOpen" | "languageMenuOpen" />   // Figma: case × dir
```

- Source: Insights "General Dashboard" (951-41518; frames 951-41519 / 41918 / 42338 / 42869).
- Page: PageHeader "Welcome Back, {name}!" + description, primary "Create New" (plus + chevron-down) → Menu (Build New Assessment Model · Start New Assessment, leading icon + description) · StatRow count 4 (file-text info, clock warning, circle-check success, target accent; "45 /5" suffix) · ChartCard "Assessment Level Distribution" with count, caption, filter and LineChart points=7 + value labels · "Ongoing Assessments" heading (`bodyStrong.lg`) + View All (Button secondary sm), space-between · CardGrid 2 columns of assessment Cards · "Assessments History" = DataPanel (title on), search (TextInput iconInside) in the panel actions, table: Execution Name, Score (TableCell score "3.8 / out of 5"), Level, Status (Badge success), Date (sortable), Actions (TableCell menu → Show / Export). No pagination (as Insights).
- RTL: all four cases in Arabic (8 variants); overlays open from the mirrored buttons (`inset-inline-end`). Line chart: library mirrors the axes for `dir="rtl"`.
- Overlays: NotificationPanel under the bell; language Menu (title "Select Language", codes EN / FR / AR, English selected) under the language button.

#### Menu + MenuItem change (22 Nov) — affects every dropdown

```tsx
<Menu title="Select Language">                       // Figma: hasTitle + title / titleAr
  <MenuItem leadingText="EN" label="English (US)" selected />   // Figma: hasLeadingText + leadingText / leadingTextAr
</Menu>
```

- Rows are full width (no inset, no radius); padding-inline `space.sm`.
- **Single-select selected row:** `bg.unread` + 2px `border.info` on the start edge (`border-inline-start`), label `text.onPrimarySubtle`, check `icon.link`. Same look as TreeItem / SortableItem selected. Checkbox (multi) lists keep the checkbox only, no tint.
- Contrast: label 7.6:1 Light / 7.7:1 Dark; check 4.35:1 / 7.7:1. The start bar is 2.96:1 in Light — decorative; the state is also shown by the tint, the check and `aria-selected`.
- Insights uses #0081A1 for the selected label (4.35:1 on the tint, below AA for 14px); we use `text.onPrimarySubtle` (#005974).
- Title: `bodyStrong.xs text.secondary`, padding `space.sm` / `space.md`, 1px `border.subtle` below. Leading text: same style as the label, `text.secondary` (selected: `text.onPrimarySubtle`).
- Language menu (TopBar language switch): Menu hasTitle "Select Language", items EN English (US) · FR French · AR Arabic (العربية), 316 wide.

#### ChartCard change (22 Nov)

```tsx
<ChartCard title count="3 Assessments" caption="Y axis = Score   X axis = Pillars"
  filter={<Select size="sm" value="All Assessments" />} chart={…} />
// Figma: hasCount (Badge subtle info), hasCaption + caption / captionAr (body.xs text.secondary), hasFilter (Select sm, 160); all off by default
```

- Header: title, count Badge, legend, then caption + filter pushed to the end (start in RTL).

#### LineChart change (22 Nov)

```tsx
<LineChart data showValueLabels />   // Figma: set, points = 5 (result overview, y 0–5) | 7 (dashboard, y 1–5); hasValueLabels
```

- Grid as Insights: horizontal and vertical lines `chart.grid`; line `chart.series.3` 2px, smooth (monotone) curve; points 8px `chart.series.2` with a 1px `bg.surface` ring; value labels `label.xs text.primary` above points; axis labels `body.2xs chart.axis`; first x label start-aligned, last end-aligned.
- Figma only: points and labels keep their size when the chart stretches; the curve scales. In code the library draws the line at the real width.

#### Card model name colour (22 Nov) — pending Mustafa

- New semantic **`text/subtle`** → `color/primary/400` #6C7B90 (Light) / `color/primary/300` #98A6B9 (Dark) · `--nl-text-subtle`; component **`cardText/subtitle`** → `text/subtle` · `--nl-card-text-subtitle`. CardText `type=subtitle` uses it.
- Why: match Insights (#6E829F, Alaa 22 Nov). **Contrast 4.31:1 on white at 12px, below AA 4.5** (Insights itself is 3.94). Mustafa decides at delivery; if refused, point `text/subtle` at `primary/500`.

### SettingsTemplate (23 Nov, LTR + RTL)

```tsx
<SettingsTemplate case="profile" | "changePasswordOpen" | "roles" | "roleMenuOpen" | "deleteUserOpen" />   // Figma: case × dir
```

- Source: Insights 951-72327 (Profile, Change Password) and 951-72833 (Users / Roles). Copy kept as Insights, including "Roles and Permission" and "Manage users roles and permission across NOMA" (Alaa, 23 Nov).
- profile: FormPage (no footer): PageHeader "Settings" / "Manage Noma Settings" → FormSection "My Profile" (User Name*, Email*, Password row + "Change password" Button outline md) → SettingsLinkCard.
- roles: PageHeader → DataPanel without title: FilterBar (search only, 440) → table (checkbox, Name, Email, Creation Date, Actions = TableCell select) → Pagination on the end.
- Overlays: ModalForm `changePassword` and ConfirmDialog `destructive` ("Delete User") on a Backdrop; role Menu (Assessment Lead · Assessor · Viewer) under the row Select. Sidebar: Settings selected.
- RTL: all five cases in Arabic (10 variants), mirrored.

#### SettingsLinkCard (23 Nov, new)

```tsx
<SettingsLinkCard icon={<UsersIcon />} title="Roles and Permissions" description="Manage Noma users roles and permissions"
  action={<Button variant="primary" size="md" href="/settings/roles">Manage Roles and Permissions</Button>} />
// Figma: title / titleAr, description / descriptionAr, hasDescription, icon (swap), action (exposed), dir
```

- `bg.unread`, 1px `border.infoSubtle`, `radius.md`, padding / gap `space.md`; icon 32 `icon.info`; title `bodyStrong.md text.onPrimarySubtle` (7.5:1); description `body.xs text.secondary`. Insights uses cyan text (below AA on the tint), so we use these.
- Not a Card (not clickable as a whole) and not an Alert (no status). The action is the only control.

#### ModalForm change (23 Nov)

- New `form="changePassword"`: Old Password*, New Password*, Confirm New Password* (TextInput lg, `type="password"`, `autocomplete="current-password"` / `"new-password"`), footer Cancel (ghost) + Submit (primary).

#### TableCell change (23 Nov)

```tsx
<TableCell type="select" value="Assessment Lead" options={roles} onChange onDelete />   // Figma: type=select, hasDeleteAction
```

- Select sm (190) + IconButton dangerSubtle sm (trash, `aria-label` "Delete user …") on the end, gap `space.xs`. Delete opens ConfirmDialog destructive.

### AuthLayout + AuthHero (23 Nov, new)

```tsx
<AuthLayout hero={<AuthHero tone="brand" | "secondary" headline description visual={<ProductPreview />} />}>
  {form}
</AuthLayout>
// Figma AuthLayout: dir; form slot, hero exposed. AuthHero: tone × dir; headline / description (+Ar), hasDescription, visual slot
```

- No AppShell. bg `bg.page`; form column content 420 wide, centred horizontally in the start area, top at **`authLayout/formOffsetTop`** (200, → `size/200`, `--nl-auth-layout-form-offset-top`) as Insights; hero on the end, 20px margin top / bottom / end, `radius.lg`; logo top-start (60 / 56). Below desktop: hide the hero, centre the form.
- AuthHero tone brand = `bg.brand` + `text.inverse` (Sign in); secondary = `bg.primary` + `text.onPrimary` (Forgot Password, 4.77:1). Base colours are tokens; on top, decorative layers copied from Insights: a radial glow (#00A3FF 15% → tone colour), a faint stripe pattern and 1px white grid lines at 5% every 100px (raw colours, decorative). No slide indicator (decided 23 Nov).
- A11y: the form is the `<main>` content with an `<h1>` ("Welcome Back"); the hero visual is `aria-hidden`.

### SignInTemplate (23 Nov, LTR + RTL)

```tsx
<SignInTemplate case="signIn" | "forgotPassword" />   // Figma: case × dir
```

- Source: Insights 2899-26237 / 2899-26894. Copy kept as Insights.
- signIn: "Welcome Back" (`heading.lg`) + description · Email Address (TextInput lg iconInside, mail, `type="email"`, `autocomplete="username"`) · Password (lock, eye toggle, `autocomplete="current-password"`) · Checkbox "Remember me" + Link `variant="neutral"` "Forgot Password?" · Button primary lg full width "Continue" · security note `body.xs text.secondary`.
- forgotPassword: "Forgot Password?" + description · Email Address · Continue · note. Same top position as Sign in.
- Hero visual: the Insights product illustration as one image (Figma: `heroImage`, PNG 2x, one per direction; 23 Nov). Export it as an asset (SVG or 2x PNG), not built from components. Headline and description stay live text.
- **Decision (Alaa, 23 Nov):** fields are the standard TextInput (label above, 14 Medium), not Insights' box with a 10px uppercase label inside — one field style across the product, readable labels, password eye toggle.
- RTL: both cases in Arabic (4 variants); hero on the left. The hero illustration stays as the Insights graphic (English).
- Not designed (not in Insights): wrong-credentials error, loading, "reset link sent", set new password.

#### Link change (23 Nov)

```tsx
<Link variant="default" | "neutral" href>Forgot Password?</Link>   // Figma: variant × state × dir
```

- neutral = `text.primary`, no underline (underline on hover), icons `icon.default`. Only for stand-alone utility links (Sign in "Forgot Password?", as Insights). Links inside running text stay `default` so they are not shown by colour alone.

### TakeAssessmentTemplate (23 Nov, LTR + RTL)

```tsx
<TakeAssessmentTemplate case="myAssessments" | "overview" | "dimensions" | "questionChoice" | "questionChoiceAnswered" | "questionYesNo"
  | "questionYesNoAnswered" | "questionRating" | "submitDialog" | "progressSavedDialog" />   // Figma: case × dir
```

- Source: Insights 951-64585. Copy as Insights.
- overview: ProgressSummary `layout="summary"` → "Assessment Pillars" (`bodyStrong.lg`) → CardGrid 3 of pillar Cards (CardHeader, CardText, CardProgress — ProgressBar `success` at 100%, CardDivider, CardMeta) → FormFooter `layout="inline"` with message + "Submit Assessment". dimensions: same, "Pillar Dimensions", no footer.
- Question: ProgressSummary `layout="question"` → Panel: "Question 4 of 8" (`body.xs`), question (`title.md`), "Answered" Badge success + check · answer · Evidence Text (Textarea + counter) · Evidence Documents (FileUpload + FileItem list) → FormFooter inline: Previous Question (secondary) + Next Question / Finish (primary). Evidence is "(Optional)" before an answer and required (*) after, as Insights.
- Dialogs: ConfirmDialog `success` "Submit Assessment?" and `warning` "Progress Saved" on a Backdrop.
- myAssessments (default, Insights 951-64586): PageHeader "My Assessments" → Panel compact with FilterBar (search · Sort By select · Filter By select) → CardGrid 3 + Pagination. Card: CardHeader + status Badge (New `info` · In Progress `warning` · Completed `success` · Not Completed `error`), CardText, two CardMeta rows (pillars / questions; date range + optional submit date), CardProgress, CardActions (Take Assessment / View Assessment). A Not Completed assessment is a disabled Card with its action disabled.
- RTL: same structure with `dir="rtl"` and Arabic copy; progress bars fill from the right, the rating scale runs 1 → 5 from the right, footer and dialog actions mirror.

#### Component changes for taking an assessment (23 Nov)

```tsx
<ProgressSummary layout="summary" | "question" title description value valueLabel action={<Link …>Save & Exit</Link>} />  // Figma: layout, hasAction (Link exposed)
<ChoiceCard type="radio" | "checkbox" | "button" label selected />      // button: centred label, selected = bg.primary + text.onPrimary
<RatingScale title="Your Rating" value={5} options={[{ value: 1, label: "Poor" }, …]} summary="Selected: 5/5 – Excellent" />  // Figma: RatingScale (title, hasSummary, summary +Ar) + RatingOption (state default|hover|selected|focus, value, label +Ar)
<FormFooter layout="bar" | "inline" message="You Can Submit …" … />    // Figma: layout, hasMessage, message / messageAr
<ConfirmDialog intent="warning" … />                                      // FeaturedIcon warning (save icon), primary action
```

- ProgressSummary is now a card with `elevation/card`; padding `space.lg` (24), as Insights.
- RatingOption: tile 48, `radius.md`; selected = `bg.accentSubtle` + `border.accent` + value `text.accent` (same as selected ChoiceCard). RatingScale = `role="radiogroup"`, arrow keys move the selection; summary bar `bg.unread`, `bodyStrong.xs text.onPrimarySubtle`.
- Card `state="disabled"` (new): content at 50% opacity, `border.subtle`, no hover; the action inside is disabled too. Use `aria-disabled` on the card.
- FormFooter `inline`: no padding, background or border — aligned with the content edges (Insights overview and question screens). `bar` stays the sticky full-width footer.

### ListTemplate (23 Nov, LTR + RTL)

```tsx
<ListTemplate case="history" | "historyRowMenuOpen" | "lists" | "listsRowMenuOpen" | "createListOpen" | "listMembers"
  | "addContactMenuOpen" | "createContactOpen" | "importUpload" | "importUploaded" | "importMapping" | "importSelectList" />   // Figma: case × dir
```

- Source: Insights 951-69176 (Assessment History), 951-67456 / 68910 (Lists), 951-68387 / 68648 (list members), 951-67743 … 68206 (Import contacts). Copy as Insights, including the lowercase stat labels "scheduled assessment" / "in progress" (Alaa, 23 Nov). Times written "10:34 AM" (Insights "10:34Am").
- history: PageHeader (no action) → StatRow 4 (copy · file-text · timer info, check success) → **filter card** → DataPanel (table + Pagination). Columns: Assessment Name (fills), Status Badge (Completed success · In Progress info · Draft neutral · Cancelled error), Overall Score (TableCell score "out of 5.0"), Start / End date (twoLine: date + time), completion (TableCell progress), Actions (menu → View · Delete). Empty values "–".
- **Filter card (Alaa, 23 Nov — Insights layout, not FilterBar):** Panel compact, no header; one row, gap `space.lg`: TextInput lg "Search" (no icon) + Select lg "Date Range" / "Sort By" / "Status", each fills; reset = IconButton outline lg (refresh-ccw, `aria-label="Reset filters"`) bottom-aligned with the fields. Labels above the fields, so no placeholder-as-label here. Wrapper `role="search"`.
- lists: PageHeader + primary "Add New List" (plus) → opens ModalForm createList. DataPanel: table (checkbox, Name, Total users, Date Added, actions → View · Edit · Add Contact · Delete) + Pagination. No search (as Insights).
- listMembers: PageHeader "{list} List" + primary "Add New Contact" → Menu (Create a contact · Import contacts from a file). DataPanel: FilterBar (search + Select `type="multi"` "Member Of") → table (checkbox, Name, Email, Date Added, actions) + Pagination.
- import: PageHeader "Import contacts from a file" + description → Panel comfortable with Stepper `orientation="vertical"`: 1 Upload your file · 2 Mapping data · 3 Select a list. Done steps show a one-line summary ("CSV_sample.csv: 4 lines and 8 columns", "6 attributes" + Link "Show Mapping"); the current step's content sits under it, indented 44 (32 indicator + 12 gap).
  - importUpload: FileUpload (".csv, .xlsx or .txt") + privacy note `body.xs text.secondary` with Link "Privacy Policy".
  - importUploaded: Alert info "Your file has been uploaded!" / file name, action Button "Cancel" → "Preview of your file" (`bodyStrong.md`) + table (Contact ID, Email, Full Name) → "Confirm your file" (primary, end).
  - importMapping: Alert info, dismissible, no title (Aura suggestion) → table: File header, Data, Contact attribute (TableCell select), Mapped (TableCell `type="icon"`, circle-check, as Insights) → footer: summary `body.sm text.secondary` on the start; Link "Reset mapping" + "Confirm mapping" on the end.
  - importSelectList: Tabs segmented (Select a list · Create a list) → FilterBar (search + Select "Folder: All Folders") → table (checkbox, ID, List name, Folder, No. of contacts, Created at) → "1 list selected" + "Confirm your list".
- RTL: all 12 cases in Arabic (24 variants), mirrored; row menus open from the mirrored buttons. Dates are written in Arabic with Arabic-Indic digits ("٥ يناير ٢٠٢٦", "١٠:٣٤ ص"); scores, counts, IDs, emails, percentages and file data stay as they are. Progress bars fill from the right.
- Not designed (not in Insights): empty list, import errors (wrong file type, unmapped required column), "Create a list" tab content, member row menu.

#### Component changes for list pages (23 Nov)

```tsx
<Select type="multi" placeholder="Member Of" value={["plan-a", …]} options={lists} />
// Figma: type default | multi; multi filled = placeholder (text.placeholder) + chip (Badge subtle info, exposed) + moreChip "+n" (hasMoreChip)
<Stepper orientation="vertical" activeStep={1}>{/* StepItem layout="inline" + the current step's content */}</Stepper>
// Figma: orientation horizontal | vertical; vertical = steps slot (StepItems, gap space.md)
<StepItem layout="inline" state="complete" | "current" | "upcoming" label description />
// Figma: layout stacked | inline; description / descriptionAr, hasDescription (inline only)
<ModalForm form="createList" | "createContact" />
<MenuItem type="destructive" label="Delete" icon={<Trash />} />   // Figma: type default | dot | destructive (isCheckbox=false only)
<TableCell type="icon" icon={<CircleCheck />} label="Mapped" />   // Figma: type=icon + icon (swap)
```

- Select multi: chips are read-only (Alaa, 23 Nov, option A); remove a value by unticking it in the Menu (`selection="multi"`). Show the first selected value; the rest as "+n". The field keeps the filter name so it stays readable without a label; give the control `aria-label` = the filter name.
- StepItem inline: indicator 32 on the start, title `body.md` (current `bodyStrong.md`), description `body.xs text.secondary`, gap 12. Vertical stepper = `<ol>`; the current step has `aria-current="step"`; done steps can reopen their content (e.g. "Show Mapping").
- MenuItem destructive (Alaa, 23 Nov, as Insights): label `text.error`, icon `icon.error`, hover `bg.errorSubtle`; disabled as default. Use for Delete in row menus; still confirm with ConfirmDialog destructive.
- TableCell icon: icon 20, default circle-check in `icon.info` (Insights' mapped tick). Icon-only, so give it an accessible name (`aria-label="Mapped"` or visually hidden text).
- createList: List Name* (TextInput lg) + Description (Textarea), primary "Create List". createContact: Full Name*, Email* (`type="email"`), Choose List (Select lg), primary "Create". Both: Cancel ghost + primary on the end.

### LibraryTemplate (23 Nov, LTR + RTL)

```tsx
<LibraryTemplate case="pillarLibrary" | "pillarCardMenuOpen" | "pillarPreviewOpen" | "modelsLibrary" | "modelCardMenuOpen" | "modelDetail"
  | "scoreScales" | "scoreScaleCardMenuOpen" | "createScoreScaleRangeOpen" | "createScoreScaleFixedOpen"
  | "levelScales" | "levelScaleCardMenuOpen" | "createLevelScaleOpen" />   // Figma: case × dir
```

- Source: Insights 951-48454 / 48082 (Pillar Library + preview), 951-52815 (Assessment Models Library), 951-56342 (model detail), 951-43301 (Score Scales), 951-44603 (Level Scales). Copy as Insights. Built only from existing components (Alaa, 23 Nov).
- Pillar Library / Models Library: PageHeader + primary ("Create New Pillar" / "Build New Assessment Model", plus icon) → Panel compact: FilterBar (search · "Sort by: Date Updated" · "Filter By: All Types") + CardGrid 3 + Pagination.
- Score Scales / Level Scales: PageHeader + primary ("Create New Score Scale" / "Create New Level Scale") → CardGrid 3 + Pagination directly on the page (no filter panel, as Insights).
- **Library card** = the **LibraryCard** pattern (see below); same order for all four:
  - CardHeader: title + menu (`hasBadge` off — it holds only one badge).
  - Status Badges row (subtle): Draft `warning` · Built-in `info` · Custom `accent`; scales: Fixed Values `warning` / Range `info`, level count `info`.
  - CardText description (pillars, models).
  - Pillars: tag Badges (subtle info) + counts as Badge outline neutral with icon ("0 Dimensions", "2 Questions") — as Insights (Alaa, 23 Nov).
  - Models: CardMeta ("7 Pillars", "150 Questions"). Score scales: CardMeta date. Level scales: LevelItem list + "Updated 2d ago".
  - Footer line (pillars, models): "Created By:" `body.xs text.secondary` + name `text.primary` on the start, "Updated 2d ago" on the end.
  - CardActions one: Preview / Start Assessment = Button secondary; scale "View" = Button brandSubtle (Insights' grey).
  - Card menus: pillars Edit · Delete; models View · Edit · Delete; scales Edit · Delete. Delete = MenuItem `destructive`.
- Pillar preview: Modal md, title = pillar name → "Description" + text → 3 StatCard `info` (Dimensions, Sub-dimensions, Questions) → "Structure": TreeItem `outline` in a `bg.surfaceSunken` box (`radius.md`) → "Created By:" + Link + "Updated 2d ago" → footer Close (ghost) + "Edit Pillar" (primary).
- Model detail: PageHeader title + Duplicate (outline, copy icon) + Edit Model (primary) → "Model Overview" (`bodyStrong.lg`) + description → StatRow 5 of StatCard `info` (Total Pillars, Total Questions, Created By, Model Type, Last Updated) → Panel "Model Structure" with Links "Expand All" · "Collapse All" in the actions and TreeItem `outline` rows (`role="tree"`) → Panel "Scoring & Levels Summary": two columns, each label `body.xs text.secondary` + scale name `bodyStrong.sm` + ScalePreview (score / level).
- Model detail title shows the "Built-in" Badge (PageHeader `hasBadge`, as Insights — Alaa, 23 Nov). The 3-tier level scale reads "3 Levels" (Insights sample says 5).
- Cards in one grid row share the tallest card's height and their buttons line up (CSS grid `align-items: stretch`, card = flex column, actions pushed to the bottom). Count-badge icons use a 1px stroke (as Insights).
- RTL: all 13 cases in Arabic (26 variants), mirrored; counts and level ranges in Arabic-Indic digits, stat values (4, 24) unchanged.
- Left out (Alaa, 23 Nov): the "Models Library" Templates dialog (placeholder content) and the hidden pillar stat cards.
- Scale editors (cases createScoreScaleRangeOpen / createScoreScaleFixedOpen / createLevelScaleOpen; Insights 951-43597 / 43930 / 44928): ModalForm on a Backdrop over the scale page.

#### Scale editors (23 Nov)

```tsx
<ModalForm form="createScoreScaleRange" | "createScoreScaleFixed" | "createLevelScale" />   // Modal lg (960), two columns, gap space.xl
<ChoiceCard type="tile" icon={<Layers />} label="Range" selected />                         // Figma: type=tile + icon (swap)
<ColorSwatch label="Color" level={1 | 2 | 3 | 4 | 5} onChange />                          // Figma: ColorSwatch level × state × dir
```

- Layout (as Insights): the two columns sit in one bordered box (`border.subtle`, `radius.md`); left = configuration on `bg.surface`, right = preview on `bg.surfaceSunken`; padding `space.lg` each, both fill. Footer Cancel (ghost) + "Save Scale" (primary).
- Score scale: "Scale Configuration" (`bodyStrong.md`) → Title* (TextInput lg) → "Type" + two ChoiceCard tiles (Range · Fixed, `role="radiogroup"`). Range → Minimum Value / Maximum Value. Fixed → "Fixed Values" + Link "+ Add Value"; each row = TextInput lg (label, fills) + TextInput lg 80 wide (value, `inputmode="numeric"`, as Insights) + IconButton dangerSubtle (trash, `aria-label` "Remove value").
- Score preview: "Preview" label → card (bg.surface, border.subtle, radius.md, padding space.md): "Sample Question" + question text → Range: Select "Select Score"; Fixed: ChoiceCard radio list (sample copy as Insights: Initial, Repeatable, Customizable, Dynamic, Interactive — in the product it lists the values entered on the left) → Alert info "Preview Information".
- Level scale: "Level Scale Configuration" → Scale Name* → From / To → "Maturity Levels *" + Link "+ Add Level" → level rows as white cards (`bg.surface`, 1px `border.subtle`, radius.md, padding space.md): drag handle, Level Name, ColorSwatch, IconButton dangerSubtle; second line Value + Level Code. Rows reorder by drag and by keyboard.
- Level preview: card "Score to Level Mapping" — one bordered row per level: LevelItem (dot + name) on the start, level number on the end → Alert info "Level Scale Usage".
- ChoiceCard tile: icon 20 above the label (`body.sm`), centred, padding space.sm; default `text.secondary` / `icon.subtle`; selected `bg.infoSubtle` + 1px `border.info`, label `text.infoStrong`, icon `icon.info` (as Insights). Selected description → `text.secondary` (fix 26 Nov).
- ColorSwatch: label `label.lg` + 40px square, `radius.md`, fill = `chart/level/N`; focus = 2px `border.focus` + focus ring. Opens the level palette (the five `chart/level` tokens) and saves the token key, not a hex, so Dark mode works. Button with `aria-label` "Color: Level N, Red" etc.
- Tile icons: after swapping the icon, set its colour again (`icon.subtle` / `icon.info` when selected); a swap drops the override.
- RTL: forms and template cases exist in RTL.

#### LibraryCard (23 Nov, new pattern)

```tsx
<LibraryCard kind="pillar" | "model" | "scoreScale" | "levelScale" title description
  status="draft" | "published" source="builtIn" | "custom" tags counts meta levels createdBy updatedAt
  menu={[…]} action={<Button …>Preview</Button>} />
// Figma: kind × dir. Wraps Card; body rows sit in the Card slot. Draft badge and LevelItems 4–5 are hidden per card by override.
```

- One card for the four library pages; `kind` picks the body (see "Library card" above). All 144 template cards use it.
- Suggested props (to confirm): `kind`, `status`, `source`, `levels[]`. In Figma there are no booleans for the Draft badge or the level count: Figma can't bind properties to layers inside a nested Card slot, so they are hidden by override.
- Equal height in a row comes from the grid (`align-items: stretch`, card = flex column, actions at the bottom). The 60px bottom padding on 3-level cards is a Figma-only workaround.
- A11y: `<article>` in a `<ul>` grid, title as heading; more menu `aria-haspopup="menu"`, `aria-label="More actions for {title}"`.

### DetailSection + DetailItem (25 Nov, new — LTR + RTL)

```tsx
<DetailSection title="Workshop Overview" columns={2}>            // Figma: columns 1 | 2 | 3 × dir; panel (Panel comfortable) exposed
  <DetailItem label="Assessment" value="CMMI Development v2.0" />
  <DetailItem label="KPI Type" value={<Badge tone="info">Strategic</Badge>} />
  <DetailItem label="Owner" value={<Link href="…">Ahmed Hassan</Link>} />
</DetailSection>
<DetailItem layout="inline" label="Validation" value={<Badge tone="success">Valid</Badge>} />
// Figma DetailItem: layout stacked | inline × valueType text | badge | link × dir; label / labelAr, value / valueAr, hasDivider (inline)
```

- Read-only facts on a record page (Strategy Workshop Overview 120:11353, KPI Basic Information 703:27499, Program Information 940:9224). Decision (Alaa, 25 Nov): **stacked** is the default, **inline** the second layout; no uppercase labels, no section numbers on read-only pages.
- stacked: label `body.xs text.secondary`, gap `space.2xs`, value `bodyStrong.md text.primary`. Grid `repeat(columns, 1fr)`, rows gap `space.md`, columns gap `space.lg`. 2 columns on full-width pages; 1 in a side pane; 3 only for short values.
- inline: label column **`detailItem.labelWidth`** (200, → `size/200`, `--nl-detail-item-label-width`) `body.md text.secondary`, value `body.md text.primary`, gap `space.lg`, padding-block `space.sm`, Divider (`border.subtle`) below; no divider on the last row. For dialogs, panes under 720 and short status lists (Initiative / Goal popups, Version Readiness).
- The same section slot also takes a text block (label `bodyStrong.md` + body text on `bg.surfaceSunken`, `radius.md`, padding `space.md`) and StatCard `tone="info"` tiles.
- Empty value "–"; dates "01 June 2026".
- RTL: grid flows right to left (first item top-right); labels and values right-aligned; inline label column on the right, value next to it (use logical props: `padding-inline`, `text-align: start`, no left/right). Arabic copy uses the `font/ar` styles; dates in Arabic-Indic digits ("١ يونيو ٢٠٢٦") via `Intl.DateTimeFormat('ar-u-nu-arab', …)` (explicit numbering system, since some Arabic locales default to Latin digits). Figma: DetailItem 12 variants, DetailSection 6 (`dir=rtl`).
- A11y: `<section aria-labelledby>` (Panel title = `<h2>`); items in a `<dl>`, each `<div><dt/><dd/></div>`.

### TableField + ToggleSection (25 Nov, new — LTR + RTL)

```tsx
<FormSection title="Workshop Details">
  <ToggleSection checked={contributes} onCheckedChange={setContributes}
    title="Contribute with Programs"
    description="Declare which organization Programs this Strategy contributes to, and the relative weight of each contribution. Weights need not sum to 100%.">
    <TableField title="Contributing Programs" count={programs.length} addLabel="Add Program" onAdd={openProgramPicker}
      columns={[{ key: "name", label: "Program" }, { key: "weight", label: "Contribution Weight", width: 200 }, { key: "remove", width: 96 }]}
      rows={programs} onRemove={removeProgram} emptyText="No programs added yet." />
  </ToggleSection>
</FormSection>
// Figma TableField: state filled | empty × dir; title / titleAr, hasCount + count (Badge, exposed), hasAddAction + addAction (Button, exposed), table (slot)
// Figma ToggleSection: checked true | false × state default | disabled × dir; title / titleAr, description / descriptionAr, hasDescription, hasStatus + status (Badge), content (slot)
```

- Source: Strategy workshop configuration (435:14715, 435:23024), Create KPI (703:27194), Add Project (172:10353), Strategy Builder overview (441:8042).
- **TableField** (Alaa, 25 Nov: option B): header row = title `bodyStrong.md text.primary` + count Badge (subtle info) on the start, Button outline sm + plus on the end, `space-between`; gap to the table `space.sm`. Table: `border.default` 1px, `radius.md`, `bg.surface`, TableHeaderCell + TableCell (same table as DataPanel). Remove column = TableCell actions with only the delete IconButton (dangerSubtle).
  - "Add …" opens a picker or a dialog (LibraryPicker, ModalForm); it never inserts an empty row.
  - Empty: header row kept + one centred line `body.md text.secondary` (padding-block `space.lg`); Add stays visible.
  - Editable value: TableCell `type="input"` = TextInput sm + suffix (`body.md text.secondary`), gap `space.xs`. Plain field, no steppers (Alaa, 25 Nov). Use `inputmode="decimal"` for numbers.
- **ToggleSection** (Alaa, 25 Nov: option A, as the reference): bordered box inside a FormSection — `border.default` 1px, `radius.md`, padding / gap `space.md`, no fill. Header: Toggle (no visible label) + title `bodyStrong.md text.primary` / description `body.sm text.secondary` (gap `space.2xs`), gap `space.sm`. Content shows below the header when on; off = header only (content not rendered).
  - **Off keeps the rows (Alaa, 25 Nov):** turning it off hides the content; rows already added stay in the form state and show again when it is turned on. Keep the content mounted-but-hidden or keep the rows in state — don't clear them.
  - `state="disabled"` + status Badge: see §8.
- RTL: header mirrors (Add on the left, title on the right), table columns flow right to left (remove column on the left), suffix "٪" on the left of the input; numbers in inputs stay Western digits, counts in Arabic-Indic. Use logical properties only.
- A11y: TableField = `<section aria-labelledby>` + real `<table>`; remove buttons `aria-label="Remove {row name}"`; value inputs `aria-label="Contribution weight for {row}"`; announce added / removed rows with `aria-live="polite"`. ToggleSection: `<button role="switch" aria-checked>` labelled by the title (`aria-labelledby`), `aria-describedby` = description, `aria-controls` = the content region.

### TableCell changes (25–26 Nov)

```tsx
<TableCell type="input" value="85" suffix="%" onChange aria-label="Target value for Digital adoption rate" />  // Figma: type=input, input (TextInput sm, 96) exposed, hasSuffix, suffix / suffixAr
<TableCell type="entity" title="Digital adoption rate" tags={[<EntityTag type="pillar" label="P3" />]} />          // Figma: type=entity, title + tags slot (EntityTag)
<TableCell type="link"><Link href="/workflows/…/versions/8">Version 8</Link></TableCell>                        // Figma: type=link, exposed Link (default)
<TableCell type="select" … />   // long values truncate to one line with an ellipsis (25 Nov); same for type=input
```

- `input` replaced `number` (25 Nov): plain TextInput, no steppers (Alaa). Numbers in inputs stay Western digits in RTL; the suffix (% / ٪) sits on the end side.
- `entity` (from Strategy data cell 2125:40136): KPI name `body.md text.primary` + the parent tags under it (EntityTag, gap `space.2xs`). Used in the KPI tables of Goal / Initiative / Project / Enabler forms.
- `link` (26 Nov): a clickable value or row action ("Version 8", "Open draft", "View") — a real `<a href>`; don't put a click handler on the row instead.
- Truncation: give the select / input text `text-overflow: ellipsis` and the full value in `title` or a Tooltip.

### EntityTag (25 Nov, new — LTR + RTL)

```tsx
<EntityTag type="pillar" | "goal" | "enabler" label="P3" />   // Figma: type × dir; label / labelAr
```

- Read-only reference to a parent Strategy element in a cell or list: 16px letter square (P / G / E, `label.xs text.inverse`, `radius.xs`) + code `bodyStrong.2xs text.primary`, gap `space.2xsPlus` (6).
- New component tokens (Light / Dark follow the primitive):
  - `entityTag/pillar` → `color/secondary/600` · `--nl-entity-tag-pillar`
  - `entityTag/goal` → `color/amber/600` · `--nl-entity-tag-goal`
  - `entityTag/enabler` → `color/primary/500` · `--nl-entity-tag-enabler`
- Codes (P3, G3, EN1, I2) stay Latin in RTL; the letter square moves to the start (right).
- A11y: the letter is decorative (`aria-hidden`); give the tag an accessible name with the element type ("Pillar P3"). The code carries the meaning; check the white-letter contrast on each colour when Dark mode is tuned.

### Badge selectable (25 Nov)

```tsx
<Badge as="button" variant="selectable" aria-pressed={selected} leadingIcon={selected ? <Check /> : undefined}>Strategic</Badge>
// Figma: variant=selectable, tone=neutral, state default | hover | focus | selected | disabled × dir
// Other Badge variants now carry state=default only (new `state` property)
```

- Chip for single / multi pickers inside forms (Initiative Type, Project Type — "System predefined, multi-select").
- default `bg.surface` + 1px `border.default`, label `body.xs text.primary`; hover `bg.hover`; focus `border.focus` + `focus/ring`; **selected `bg.info` + `text.onPrimary` + check icon**, no border; disabled `bg.disabled` + `border.disabled` + `text.disabled`. Padding `space.xs`, gap `space.2xs`, `radius.sm`, height 24.
- A group of chips: multi = `role="group"` with `aria-label` and `aria-pressed` per chip (or checkboxes); single = `role="radiogroup"` + `role="radio"`. Plain Badges stay non-interactive.

### FormulaBuilder (25 Nov, new — LTR + RTL)

```tsx
<FormulaBuilder mode="edit" | "readOnly" value={tokens} parameters onChange onValidate onPreview />
// Figma: mode × dir; expression box = slot of tokens; toolbar, preview, validation Alert
```

- Tokens: parameter = Badge subtle info, operator / bracket = Badge subtle warning, number = text. Toolbar: Add Parameter · Add Operator · Add Function; Validate Formula · Preview Result. Below: preview line and validation Alert (success "Formula is valid — all parameters resolved").
- `readOnly` (KPI detail): expression + preview + validation, no toolbar.
- RTL: toolbar, labels and Alert mirror; **the expression and its tokens stay LTR** (wrap the expression in `dir="ltr"`). Example: `(Revenue − PrevRevenue) / PrevRevenue × 100`.
- A11y (suggested, to agree with Ahmed / Hani): the expression is a list of tokens (`role="list"`); each token removable by keyboard (Backspace / Delete on focus); validation result announced with `aria-live="polite"`.
- Create KPI form: on hold until the formula builder is used in a form (decided 24 Nov).

### GroupedList (26 Nov, new — LTR + RTL)

```tsx
<GroupedList>
  <GroupedList.Group title="General Questions" count={4} defaultExpanded>
    <QuestionItem number="Q1" text="What do you do?" badge="System generated" />
  </GroupedList.Group>
  <GroupedList.Group title="Defining Ambition" count={3} />
</GroupedList>
// Figma GroupedList: dir; groups slot. GroupedListGroup: state expanded | collapsed × dir; title / titleAr, hasCount, items slot.
// QuestionItem: dir; number, text / textAr, hasBadge (edit / delete actions: §8)
```

- Source: Strategy workshop questions (125:1381 / 435:6784). Put it inside a Panel. Docs: page "GroupedList".
- Group header: title `bodyStrong.md` + count Badge (subtle info) + chevron `icon.subtle`, padding-block `space.md`; the whole header is the toggle. Items gap `space.sm`; Divider between groups.
- QuestionItem: number `title.xs text.infoSubtle`, optional Badge ("System generated"), question `body.md`; `border.subtle`, `radius.md`, padding `space.sm` / `space.md`.
- First group expanded by default; several can be open. Don't show an empty expanded group.
- A11y: header = `<button aria-expanded aria-controls>`; items region `role="region"` `aria-labelledby` the header; chevron rotation respects `prefers-reduced-motion`.
- RTL: chevron and order mirror; Q-numbers stay Latin.

### DetailTemplate (25–26 Nov, LTR + RTL)

```tsx
<DetailTemplate case="workshopDraft" | "workshopInProgress" | "workshopCompleted" | "workshopParticipants" | "workshopQuestions"
  | "kpi" | "program" | "workflow" | "version" />   // Figma: case × dir (18 variants)
```

- Record detail pages (Strategy). Built from AppShell (strategy), PageHeader `detail`, Tabs segmented, DetailSection, Panel, StatCard info, DataPanel, FormulaBuilder, GroupedList, ActivityItem, FileItem, TableCell link.
- Workshop (120:11353): page Alert for the state (Draft Mode) → back link + header (Edit Workshop neutral + Delete `dangerOutline`; actions change by state) → Tabs (Overview · Participants · Questions) → DetailSections (Workshop Overview, Current & Target State, Strategic Scope) / participants DataPanel / Questions GroupedList.
- kpi (703:27499): breadcrumb header (Clone · Archive · Edit KPI) → Basic Information (DetailSection) → Formula (FormulaBuilder readOnly) → Parameters → Change History (ActivityItem).
- program (940:9224): Program Information + Program Files (FileItem); Delete Program is destructive (`dangerOutline`).
- workflow: header with meta, status row and draft Alert (see PageHeader 25 Nov); Overview and Active version panels side by side, **equal height** (`align-items: stretch`); Versions tab = table with TableCell link for versions and row actions (Open · View · Open draft).
- version: header (Open existing draft · Deactivate version) → BPMN definition + Readiness (DetailItem inline) → Validation · Bindings · Deployment panels, each with a link action → draft Alert.
- RTL (26 Nov): all 9 cases in Arabic, mirrored. Latin stays: codes (G1, P1, M1), file names, process / BPMN ids, formula expressions. Dates in Arabic-Indic digits.

### RecordFormTemplate (25–26 Nov, LTR + RTL)

```tsx
<RecordFormTemplate case="pillar" | "goal" | "initiative" | "project" | "enabler" />   // Figma: case × dir (10 variants)
```

- Strategy element forms, rebuilt 25 Nov from the newer Strategy forms (Strategy file, 2056w): Pillar 1823:31789, Goal 701:11803, Initiative 1898:21080, Project 1905:29811, Enabler 1964:30535.
- FormPage: title + description → numbered FormSections (Panel `hasNumber`) → FormFooter bar: Cancel · Save Draft · Save {element}.
- Sections (in order, as the reference):
  - pillar: Core Fields · Structure and Alignment (Linked Missions, Select multi) · Ownership and Governance (RACI) · Performance (KPIs from KPI Library).
  - goal: Core Fields · Structure and Alignment (Linked Pillars, Goal Type) · Ownership & Governance · Performance (KPIs inherited from the linked Pillar) · Enablers (Enabler KPIs, each with its parent Enabler).
  - initiative: Core Fields (Initiative Type = Badge selectable chips) · Structure & Alignment (Linked Pillars auto, Linked Goals) · Execution Details (timeline, duration auto, effort / impact, prioritization auto) · Financials · Dependencies & Risks · Performance · Ownership & Governance.
  - project: Core Fields (Project Type chips) · Structure & Alignment (Linked Initiative) · Scope (In / Out of Scope, **Main Activities**) · Deliverables · Execution Details (+ Team Members table, as Strategy 1905:30000) · Financials · Risk & Issues · Performance · Enablers (ToggleSection "Has Enablers") · Ownership & Governance (RACI employee level).
  - enabler: Core Fields · Ownership (Enabler Owner table) · Performance (Enabler KPIs inherited from linked Goals).
- **KPI table, one shape for all elements** (Alaa, 25 Nov): KPI (Select, or TableCell entity with parent EntityTags) · Definition · Baseline Value · Target Value (TableCell input + %) · Target Year · Measurement Frequency (Select) · remove.
- **RACI** = TableField with Checkbox cells, department level (Pillar, Goal, Initiative), employee level (Project). No delete column (29 Nov).
- Team Members: TableField; Member = avatar + name + email; Role; remove.
- RTL (26 Nov): all 5 forms in Arabic, mirrored. Latin stays: codes (P3, G3, EN1, I2), RACI letters, emails. Number inputs keep Western digits; durations and dates use Arabic-Indic digits.

### PageHeader changes (18–26 Nov)

- **18 Nov:** the actions are no longer a slot. Fixed: a grid / list view toggle and one primary Button, each optional. Title and actions are spaced apart (justify `space-between`) in both directions.

```tsx
<PageHeader title description
  viewToggle={{ value: "grid" | "list", onChange }}   // Figma: hasViewToggle, gridItem / listItem exposed
  primaryAction={<Button variant="primary" size="lg">Build New Model</Button>} />   // Figma: hasPrimaryAction, primaryAction exposed
```

- The view toggle is a `role="radiogroup"` with two icon-only items (`aria-label` "Grid view" / "List view").
- **22 Nov:** optional `secondaryAction` (Button outline lg with icon, e.g. Share; Figma `hasSecondaryAction`, exposed) before the primary action. Result pages: Share + Export Report.
- **23 Nov:** optional `badge` after the title (Figma `hasBadge`, exposed Badge, default subtle info "Built-in"); used on the model detail page.
- **24 Nov — detail mode** (from Strategy Workshop Details 120:11353):

```tsx
<PageHeader variant="detail" backLink={{ label: "Back to Workshops", href: "/workshops" }}
  title="Q2 2026 Strategic Planning Workshop" badge={<Badge tone="neutral">Draft</Badge>}
  description="Assessment: CMMI Development v2.0"
  secondaryAction={<Button variant="neutral" leadingIcon={<Pencil />}>Edit Workshop</Button>}
  primaryAction={<Button variant="dangerOutline" leadingIcon={<Trash2 />}>Delete</Button>} />
// Figma: type default | detail; hasBackLink + backLink (Link default + arrow-left, exposed); detail has no view toggle
```

  - Record pages (one workshop, KPI, program, change package…) use `detail`; list and form pages keep `default`.
  - Back link above the card, gap `space.lg`: Link `default` + arrow-left, `text.link`. In RTL the arrow points right (→) at the start of the line: the Figma RTL Link rotates its icons 180°, so the same arrow-left is used in both directions (in code: mirror the icon with `[dir=rtl]`, e.g. `transform: scaleX(-1)`). The reference uses #15A3C7, below contrast on white; we keep `text.link` (Alaa, 24 Nov).
  - Card: `bg.surface`, `radius.md`, padding `space.lg`, `elevation/card`; title block on the start, actions on the end (centred vertically).
  - Title stays `title.lg` (20) as on every page built from Insights; the Strategy reference uses 24 (Alaa, 24 Nov: match what we have).
  - Page-level Alerts (e.g. "Draft Mode") sit above the back link; Tabs (segmented, full width, icons) below the header. Both are page content, not part of PageHeader.
  - A11y: the back link is a real link (`<a href>`), first in the content's tab order; the title is still the page `<h1>`.
- **25 Nov — detail additions** (Workshop / KPI / Workflow / Version pages). All off by default:

```tsx
<PageHeader variant="detail"
  breadcrumb={<Breadcrumb items={[…]} />}                         // Figma: hasBreadcrumb, exposed Breadcrumb above the card (instead of backLink)
  tertiaryAction={<Button variant="neutral">Pause workflow</Button>} // Figma: hasTertiaryAction, third Button before the secondary
  meta={["Process: employeeOnboarding", "Created 14 May 2026", …]}  // Figma: hasMeta + meta slot — text items joined by "·", under the description
  statusRow={<><Badge …>Lifecycle · Active</Badge>…</>}            // Figma: hasStatusRow + statusRow slot (Badges)
  alert={<Alert tone="warning" title description action={…} />}    // Figma: hasAlert + exposed Alert at the bottom of the card
/>
```

  - Rule (Alaa, 25 Nov): fixed parts are booleans + exposed instances (breadcrumb, tertiary action, alert); variable content is a slot (meta, statusRow).
  - With `alert` the card is a column: the title / actions row, then the Alert full width (gap `space.md`). Page-level alerts that are not about this record still sit above the header.
  - Workflow page (detail): Pause workflow (neutral) · Archive unavailable (`dangerOutline` disabled) · Create version (primary); alert "Version 8 is the only allowed draft…" with action "Open draft".
- **26 Nov — RTL alignment:** `titleBlock` fills the header row in all four variants (`flex: 1`); actions stay on the end. RTL title and description are `text-align: start` (right). In code: give the title block `flex: 1; min-width: 0` and use logical alignment only.

### FormFooter change (19 Nov)

```tsx
<FormFooter
  cancelAction={<Button variant="ghost">Cancel</Button>}            // Figma: hasCancelAction, cancelAction exposed
  secondaryAction={<Button variant="secondary">Save Draft</Button>}  // Figma: hasSecondaryAction, secondaryAction exposed
  primaryAction={<Button variant="primary">Finish</Button>} />       // Figma: primaryAction exposed, always shown
```

- The actions slot is gone; three fixed Button lg, gap `space.md`, on the end side. `position: sticky; bottom: 0` in the content area.
- Builders use "Finish" as the primary label; forms default to "Publish".

### Builders (19 Nov)

Source: Insights Pillar builder and Assessment Builder (59 screens). Full audit and content table: `claude/form-builder-audit-2026-11-19.md`. Page = PageHeader · details FormSection · "Structure" · SplitLayout listDetail (StructureTree | NodeEditor) · Weight Rules Alert · Scales Panel · FormFooter ("Finish").

#### Details panel (top)

- FormSection `columns=1` (Panel comfortable; 23 Nov, was a plain Panel). Pillar builder: Pillar Name*, Description*, Pillar Type, Tags (TagInput). Assessment Builder: Model Name*, Description*, Assessment Type.

#### TreeItem + TreeNodeIcon

```tsx
<TreeItem variant="outline" | "builder" level={1 | 2 | 3 | 4} expanded={…} selected={…} hasChildren
  icon={<TreeNodeIcon type="pillar" | "dimension" | "subDimension" | "question" />}
  title description count="14 Items" />
```

- `variant="outline"` (structure / read views): chevron on the start, plain rows, count Badges on parents. Indent per level 0 / 16 / 32 / 48 (`space.none` / `md` / `xl` / `2xl`).
- `variant="builder"` (builder tree): chevron on the end (down collapsed, up expanded); level-1 rows boxed in `bg.surfaceSunken` with padding `space.sm`; drag handle on level 1. Indent 0 / 32 / 48 / 64 (`space.none` / `xl` / `2xl` / `3xl`) so children sit past the parent icon.
- The 16px toggle space stays when there are no children, so titles line up.
- Row: padding `space.xs` / `space.sm`, gap `space.xs`, `radius.md`. Hover `bg.hover`; **selected `bg.unread` + 2px `border.info` on the start edge** (both variants); focus `focus/ring`.
- Title `body.md text.primary`, description `body.xs text.secondary`, count Badge subtle info on the end.
- TreeNodeIcon colours: pillar `icon.info`, dimension **`treeNodeIcon.dimension`** (#9333EA as Insights), subDimension `icon.warning`, question `icon.success`.
- **A11y:** `role="tree"` / `role="treeitem"`, `aria-level`, `aria-expanded`, `aria-selected`. Keys: ↑ / ↓ move; → expands or goes to the first child; ← collapses or goes to the parent (mirrored in RTL); Enter selects.

#### StructureTree

```tsx
<StructureTree title="Pillars List" count="4 Items"
  actions={[libraryAction, createAction]}   // Assessment Builder only (Figma: hasActions)
  onAdd={…} addLabel="Add New Dimension">
  <TreeItem variant="builder" … />
</StructureTree>
```

- Panel compact look: `bg.surface`, `radius.md`, padding / gap `space.md`, `elevation/card`. Fills the SplitLayout start pane (448).
- Header: title + count Badge, `border.subtle` divider below (padding-bottom `space.sm`).
- Add button: Button secondary md, full width, `circle-plus` icon, centred.
- Empty: EmptyState replaces the tree ("No pillars added yet"). The tree has `aria-label` = title.

#### NodeEditor

```tsx
<NodeEditor title="Edit Dimension" description onDelete={…}   // Figma: hasDeleteAction
  fields={<>{/* per item type, see the content table */}</>}
  children={{ title: "Sub-Dimensions List", addLabel: "Add Sub-Dimension", onAdd, items, emptyText: "No Sub-Dimensions yet." }} />
// Figma: hasChildren, hasAddChildAction, childrenTitle, emptyText (+Ar)
```

- Two stacked cards: headerCard (title `title.md`, description `body.sm text.secondary`, delete = IconButton ghost md, trash in `icon.subtle`) and bodyCard (fields + child list); `bg.surface`, `border.subtle`, padding `space.lg`, outer `radius.md`, one `elevation/card`.
- Fields stack with gap `space.sm`. Weight % is 299 wide.
- Child list: title `title.sm` + "Add …" (Button secondary sm + plus, icon `icon.link`); rows = SortableItem `item` (dimensions, sub-dimensions) or `row` (questions); empty = one centred line `bodyStrong.md text.secondary`.
- Read-only library pillar: `hasDeleteAction` off, `hasAddChildAction` off, only Weight % in fields, item rows without drag / delete.
- Content per builder and item type (title, fields, child list): see the audit doc table. No weight in the Pillar builder.

#### QuestionFields (modal only)

```tsx
<QuestionFields value onChange />   // Add / Edit Question modal, Pillar builder
```

- Question Text* (Textarea), Help Text (Textarea, `hasHelpText`), Answer Type* (Select), Evidence Settings (`hasEvidence`): legend `label.lg` (`evidenceLabel` text property); two rows, Checkbox "Show Evidence Attachment / Text" on the start, "Required" + Toggle on the end (Toggle and label disabled while the Checkbox is off).
- Inline question editing in the Assessment Builder uses NodeEditor "Question Details": Question, Description, Answer Type, Required question (Checkbox), Weight %.

#### SortableItem changes (19 Nov)

- New **`variant="item"`**: grey box (`bg.surfaceSunken`, `radius.md`, padding `space.lg` / `space.sm`), TreeNodeIcon (exposed `nodeIcon`), title `bodyStrong.md text.secondary`, optional drag handle and delete. States default / hover (`bg.hover`) / selected (`bg.unread` + start bar) / dragging (`elevation/2`).
- `hasActions` split into **`hasEditAction`** + **`hasDeleteAction`** (Assessment Builder question rows: delete only).

#### Weight Percentage field

- TextInput lg `type=iconInside` with the percent icon at the start (decided 19 Nov, option C2). `inputmode="decimal"`, 0–100, helper "Adjusting this affects the total distribution".

#### ConfirmDialog success (19 Nov)

```tsx
<ConfirmDialog intent="success" title="Assessment Saved Successfully" message
  secondaryAction="Back To Library" primaryAction="Continue Building Assessment" />
```

- 448 wide (replaces Insights 536 / 448), FeaturedIcon success with a check, two full-width buttons. `role="alertdialog"`.

#### Modal footer change (19 Nov, all sizes)

- Actions on the end side (start in RTL), as in Insights. Cancel = Button ghost; buttons hug their labels (no fixed widths). Order: Cancel, then the primary action.

#### ModalForm (19 Nov)

```tsx
<ModalForm form="item" | "question" | "createPillar" title onCancel onSubmit />   // Figma: form × dir, modal (Modal md) exposed
```

- Modal md with the form in the body slot: `item` = Add / Edit Dimension (Name, Description); `question` = QuestionFields; `createPillar` = the create-pillar fields. Footer per the Modal footer rule above. More forms: changePassword, createList, createContact, scale editors (23 Nov), createStrategy (26 Nov, §8), createStrategy* steps (30 Nov, §10).

#### ScalePreview + LevelItem (19 Nov)

```tsx
<ScalePreview type="score" name type range />          // "Type: …", "Range: …"
<ScalePreview type="level" name levels={[{ level: 1, label }]} />
<LevelItem level={1 | 2 | 3 | 4 | 5} label />
```

- Read-only summary under the Score Scale / Level Scale selects (Scales Panel). Title `bodyStrong.md text.primary`, lines `body.sm text.secondary`.
- LevelItem: 10px dot + label `body.sm text.secondary`, gap `space.xs`. The dot uses `chart/level/N`.
- New semantic tokens `chart/level/1–5` (Light = Insights defaults / Dark):
  - `chart/level/1` → red/500 / red/400 · `--nl-chart-level-1`
  - `chart/level/2` → amber/600 / amber/600 · `--nl-chart-level-2`
  - `chart/level/3` → amber/400 / amber/400 · `--nl-chart-level-3`
  - `chart/level/4` → secondary/600 / secondary/500 · `--nl-chart-level-4`
  - `chart/level/5` → green/500 / green/400 · `--nl-chart-level-5`
- **Product note:** the Level Scale colour picker should offer the palette and save the token key, not a hex, so levels adapt to Dark mode.

#### LibraryItem + LibraryPicker (22 Nov)

```tsx
<LibraryPicker title="Add From Pillar Library" items selectedIds onSearch onPreview onAdd onCancel />
<LibraryItem title description tags createdBy={{ name, href }} selected onToggle onPreview />
// Figma LibraryItem: state default | hover | selected | focus × dir; title, description, metaLabel (+Ar);
//   hasBadges + tags slot, hasMeta, hasPreviewAction; creatorLink (Link) exposed
// Figma LibraryPicker: state results | noResults | grouped × dir; modal (Modal md) exposed
```

- Modal md (784; Insights 878). Body: search = TextInput `iconInside` lg, no label ("Search pillars…"), then the list, gap `space.sm`. Only the list scrolls; header, search and footer stay fixed.
- LibraryItem: `bg.surface`, 1px `border.subtle` (#F0F0F0, same as Insights), `radius.sm`, padding `space.md`, gap `space.sm`. Checkbox (no label) on the start; title `bodyStrong.md text.primary` + tag Badges (subtle info); description `body.sm text.secondary`; "Created By:" `body.sm text.secondary` + Link; eye IconButton ghost md on the end.
- **Selected = checkbox checked only, no tint** (as Insights). Hover `bg.hover`; focus `border.focus` + `focus/ring`.
- Footer: Cancel (ghost) + "Add Selected (n)" (primary), disabled at 0. No results → one centred line "No pillars found" (`body.md text.secondary`), Add disabled.
- **A11y:** the list is a group of checkboxes (`role="group"` with `aria-label`); the whole item toggles the checkbox, but the preview button and the creator link are separate tab stops and don't toggle. Announce the result count with `aria-live="polite"`.
- `state="grouped"` (26 Nov): §8.

#### BuilderTemplate (22 Nov)

```tsx
<BuilderTemplate builder="assessment" | "pillar" />   // Figma: builder × case × dir; appShell, pageHeader, detailsSection (FormSection), structureTree, nodeEditor, formFooter exposed
```

- **assessment:** PageHeader ("Assessment Builder" + description) · details FormSection, no header (Model Name*, Description, Assessment Type) · "Structure" heading (`bodyStrong.lg`) with "Add From Pillar Library" (Button secondary md) + "Create New Pillar" (Button outline md) on the end · SplitLayout listDetail (StructureTree "Pillars List" | NodeEditor) · Weight Rules Alert (info, "Normalize Weights") · Scales Panel (Score Scale* + ScalePreview score, Level Scale* + ScalePreview level, two columns, gap `space.lg`) · FormFooter (Cancel, Save Draft, Finish).
- **pillar:** PageHeader "New Pillar" · "Pillar Details" FormSection (Pillar Name*, Description*, Pillar Type, Tags = TagInput) · "Structure" (no actions) · SplitLayout · FormFooter. No weights, no scales.
- Sections gap `space.lg`; heading → split `space.md`. StructureTree `hasActions` stays available but the builders put the actions in the heading (as Insights).
- Scales: "Create New Scales →" Link (trailing arrow) under each scale select (found in Insights' empty Assessment Builder).
- **Cases (22 Nov, `case` property)** — from the Insights screens:
  - pillar: `dimension` (default; type Dimensions → Questions, "Questions List" empty), `empty` (tree "No Dimension yet.", right pane "No structure yet. Add dimensions to begin.", Finish disabled), `validationErrors` (required-field errors), `dimensionWithSubDimensions` ("Sub-Dimensions List"), `subDimension` ("Sub-Dimensions Questions" with rows), `questionsOnly` (tree header + "Add New Question"; question rows in the right pane).
  - assessment: `libraryPillar` (default; name, Weight % only, read-only Dimensions List), `empty` (Structure panel with actions + EmptyState "No pillars added yet"; no Weight Rules; Finish disabled), `createdPillar` (Pillar Details + Weight %, "No Dimension yet."), `dimension`, `subDimension` (question rows, delete only), `question` (Question, Description, Answer Type, Required question, Weight %).
  - Library (read-only) dimension / sub-dimension / question: title + Weight % only, no add (documented, not a separate case).
  - Textareas in the editor show the counter ("112/300 characters").
  - **23 Nov:** `pillar · addQuestionOpen` (ModalForm `question` = QuestionFields, on a Backdrop) and `assessment · libraryPickerOpen` (LibraryPicker `results`, on a Backdrop).
  - Every case exists in LTR and RTL (28 variants). In RTL the "Create New Scales" arrow points left.

#### Alert change (22 Nov)

```tsx
<Alert tone="info" title description action={<Button size="sm" variant="secondary">Normalize Weights</Button>} />
```

- The action is a small Button on the end side (start in RTL), before the dismiss; the row is vertically centred (as Insights). Was a Link under the description.
- Variant by tone: info `secondary` · success `successSubtle` · warning `warningSubtle` · error `errorSubtle`.
- Contrast (label, 12px, Light / Dark): info 4.77 / 5.7 · success 10.15 / 5.16 · warning 5.69 / 5.69 · error 6.27 / 7.07. All pass.

#### Button dangerOutline (24 Nov)

```tsx
<Button variant="dangerOutline" leadingIcon={<Trash2 />}>Delete</Button>   // Figma: variant=dangerOutline, sizes sm / md / lg, all states, dir
```

- `bg.surface`, 1px **`border.error`** (26 Nov, was `border.default`), label `text.error`, icons `icon.error`; hover `bg.errorSubtle`; pressed `bg.surfaceSunken`.
- **Disabled (26 Nov):** the same red label, icon and stroke at 50% opacity (was grey like neutral), so a disabled destructive action still reads as destructive. Use `disabled` + `aria-disabled`; if a Tooltip explains why, keep the button focusable.
- For a destructive action next to neutral actions (Delete in a detail header). Still confirm with ConfirmDialog destructive. Solid `danger` stays for the confirm button itself.

#### Button changes (22 Nov)

- **`secondary` label + icon** → new semantic **`text/onPrimarySubtle`**: Light `secondary/900` #005974, Dark `secondary/400` · `--nl-text-on-primary-subtle`. Was `text/link` #0081A1 (3.45:1 on white, same as Insights) → now 6.0:1. Background unchanged.
- **New variants `successSubtle`, `warningSubtle`, `errorSubtle`** (sizes sm / md / lg, states default / hover / pressed / focus / disabled, ltr / rtl). For Alert actions; `errorSubtle` fixes a problem, it doesn't delete (deleting stays `danger` in ConfirmDialog).
- New semantic tokens (Light / Dark), contrast default / hover:

| Token | Light | Dark |
|---|---|---|
| `bg/successAction` · `bg/successActionHover` · `text/onSuccessAction` | green/300 · green/400 · green/1000 (10.15 / 8.18) | green/900 · green/1000 · green/300 (5.16 / 10.15) |
| `bg/warningAction` · `bg/warningActionHover` · `text/onWarningAction` | amber/300 · amber/400 · amber/900 (5.69 / 4.92) | amber/900 · amber/1000 · amber/300 (5.69 / 7.28) |
| `bg/errorAction` · `bg/errorActionHover` · `text/onErrorAction` | red/200 · red/300 · red/800 (6.27 / 4.7) | red/900 · red/1000 · red/300 (7.07 / 9.7) |

- CSS names follow the pattern `--nl-bg-success-action`, `--nl-text-on-success-action`, etc. Focus uses `focus/ring`; disabled matches secondary (`bg/disabled`, `text/disabled`).
- Note: in Dark the hover background equals the Alert background of the same tone, so the button shape merges with the Alert while hovered; the label stays readable.

#### TagInput change (22 Nov)

- "Add" button: Button primary → **secondary** md (as Insights).

#### New tokens (19–22 Nov)

- Primitive `color/purple/600` #9333EA · `--nl-purple-600`
- Component `treeNodeIcon/dimension` → `color/purple/600` · `--nl-tree-node-icon-dimension` (same in Dark; 3.3:1 on navy, enough for an icon)
- Semantic `chart/level/1–5` (see ScalePreview above)
- Semantic `border/input` (see "Text field border change" above)

### Open (patterns)

- **Card model name colour (pending Mustafa):** `text/subtle` 4.31:1 (see DashboardTemplate).
- **Field border (pending Mustafa, at delivery):** `border/input` #D9D9D9 (Insights, Alaa's choice) vs #808080 (approved 11 Nov for contrast).
- Elevation in Dark: all `elevation/*` effect styles use raw black shadows, which barely show on navy. Cards separate from the page only by surface colour in Dark. Not blocking; review when Dark mode is tuned.
- Icon colour after a swap: icon strokes are bound to `icon/default` (23 Nov), but a swap still drops the colour override set on the instance; set it again after a swap.
- **Audit flags kept (23 Nov):** `notificationItem/iconBg/*` (5) and `notificationItem/unreadDot` alias primitives, so they don't change in Dark (Insights colours; review with Dark tuning). Logo, LogoMark and the Flag set are brand / art fills, not tokens. 22 Semantic colours are the same in both modes on purpose (alpha tints, inverse, chart series, progress).
- Inputs still differ from Insights by decision: 14px text and labels (Insights 12px), one radius, error red/600 (Insights #EF4444). Textarea has one height (80). The border and the label weight now match Insights (22 Nov).

### Resolved (patterns)

- Button `secondary` label contrast (3.45:1, same as Insights): fixed 22 Nov with `text/onPrimarySubtle` (6.0:1).
- Panel header raw white fill in Dark: fixed 18 Nov (fills cleared on header and titleBlock in all four variants).
- Dimension icon colour: now purple #9333EA as Insights (19 Nov).

## 8. Wizard (26 Nov)

### WizardTemplate (26 Nov, LTR + RTL) — page "Wizard"

```tsx
<WizardTemplate case="configuration" | "configurationDepartment" | "configurationAligned" | "questions" | "questionsCustom"
  | "configurationNoStrategy" | "configurationErrors"
  | "participantsWhole" | "participantsDepartments" | "participantsLists" | "participantsUsers" | "participantsEmpty" | "review"
  | "createWorkflow" | "createVersion" | "editDraft" | "addBinding" />   // Figma: case × dir (34 variants)
```

- Source: Strategy "Create Workshop" (Workshop - Web 1.1: 435:5599, 435:6784, 435:7024, 435:7259 … 435:9533, 435:9919) and Workflow Management (4338:4, 4296:4954, 4338:280, 4339:46).
- **Layout (Alaa, 26 Nov, option A):** PageHeader → Stepper (horizontal) in a Panel without header → step sections (FormSection / Panel, not numbered) → FormFooter bar.
  - Footer: first step Cancel · Save Draft · Next; later steps Back · Save Draft · Next; participants step primary = "Review Workshop".
  - **Review and Launch is a separate page without the Stepper** (as the reference): Back · Save Draft · Publish.
- Built only from existing components (Alaa, 26 Nov).
- Configuration: Type (Organization / Department) → Department → ToggleSection "Align with Organization Strategy" (TableField Aligned Goals: Goal · Pillar link · Mission link · remove) → ToggleSection "Contribute with Programs" (TableField: Program · Contribution Weight input % · remove) → Title, Description, Assessment, Start / End Date, Contributors (Select multi, when aligned) → Current & Target State → Strategic Configuration: six From / To ranges (two NumberInput sm in a `border.subtle` box, required "*" in `text.error`).
- Questions: GroupedList in a Panel (first group open) + "Add Custom Question" (Button secondary md, full width, plus). Custom questions: QuestionItem with "Custom" badge + edit / delete; inline editor = TextInput md + Cancel / Save (sm).
- Participants: SplitLayout equal. Start: Panel "Workshop Audience" → Workshop Type Select (Whole Organization / Custom Audience) → Tabs segmented (Department · Lists · Specific Users; Figma uses Tabs count=4 with the 4th hidden — render 3 tabs) → checkbox table (departments: name + Total Users badge; users: search, Department / Role filters, Clear Filters, table name · email · role). Whole Organization shows an EmptyState confirmation instead. End: Panel "Selected Audience" = list rows (name, optional email) with remove IconButton ghost sm (x, `icon.error`), `border.subtle` divider.
- Review: SplitLayout equal: DetailSection (overview) · Workshop Questions (GroupedList collapsed) · Participants (StatCard info ×4 + user chips) | Current & Target State · Strategic Scope (StatCard info) · Schedule (DetailItem ×2 + Alert info "Automatic invitation").
- Workflow lifecycle (createWorkflow, createVersion, editDraft, addBinding): Stepper **count=5** with **inline** StepItems; Alert info explaining the step; sections; Alert warning for unsaved changes / optional command binding. BPMN file = FileUpload + FileItem. addBinding footer: Cancel · Delete binding (`dangerOutline`) · Save binding.
- RTL: all 17 cases. Stepper runs right to left (step 1 on the right). Latin stays: codes (G1, P1, M1), emails, file names, workflow / element IDs, Q-numbers. Number inputs keep Western digits; dates and counts use Arabic-Indic digits.
- A11y: Stepper = `<ol>` with `aria-current="step"` on the current step; completed steps are links back to their step only if the data allows editing. The participants checkbox table: header checkbox = select all on the current page. Selected list remove buttons: `aria-label="Remove {name}"`.
- **Open question (26 Nov):** `addBinding` keeps the reference Stepper labels (Binding setup · Create · Edit · Delete · View locked). They read as actions / states, not ordered steps. Kept as the reference; documented.

| New case (26 Nov) | What changes |
|---|---|
| `configurationNoStrategy` | Department level, no organization strategy: ToggleSection `state=disabled`, `hasStatus=true` |
| `configurationErrors` | Inline validation only (option A): required fields `state=error` + message. Next stays enabled; on Next, focus moves to the first error. No summary Alert. |
| `participantsLists` | Lists tab: checkbox table (List name, Total users) + selected lists |
| `participantsEmpty` | Custom audience, nothing selected: Selected Audience shows EmptyState "No departments selected" |

### Stepper change (26 Nov)

```tsx
<Stepper orientation="horizontal" activeStep={1} steps={[…]} />   // Figma: orientation × count=3|4|5|6 × dir
```

- Horizontal now has `count=3|4|5|6` (was fixed at 3). Vertical keeps the steps slot (`count=3` only in Figma). In code: render the steps you pass.
- StepItem `layout="inline"` can be used inside the horizontal stepper for compact lifecycle steps (workflow pages).

### QuestionItem change (26 Nov)

```tsx
<QuestionItem number="Q1" text badge={{ label: "Custom", tone: "accent" }} onEdit onDelete />
// Figma: badge (exposed: subtle neutral "System generated" | subtle accent "Custom"), hasBadge, hasEditAction, hasDeleteAction
```

- Edit = IconButton ghost sm, pencil, `icon.subtle`; delete = IconButton ghost sm, trash, `icon.error`; on the end of the number row. Custom questions only (Strategy 435:7191); system-generated questions have no actions.
- A11y: `aria-label="Edit question Q1"` / `"Delete question Q1"`; delete asks for confirmation.

### ModalForm `form="createStrategy"` (26 Nov, LTR + RTL)

```tsx
<ModalForm form="createStrategy" />   // Modal lg (960)
```

- Source: Create New Strategy (Strategy Builder 1129:15103).
- Form column: "How would you like to create your strategy?" (ChoiceCard tile ×2: Manual Strategy · Generate with AI) → "What level is this strategy?" (Organizational Strategy · Department Strategy) → Department Select (only for Department Strategy). Tiles have icon + label + description; each group is a `role="radiogroup"`.
- Summary column (`bg.surfaceSunken`, 280, as the reference; kept — Alaa, 26 Nov): DetailItem stacked ×3 (Strategy type, License status Badge success, AI availability Badge success) + Alert info "Helpful tip" at the bottom. In this column the item labels are `label.md text.primary` (stronger than the default DetailItem label `body.xs text.secondary`, which is too faint on `bg.surfaceSunken`).
- Footer: Cancel (ghost) · Continue (primary, chevron on the end; points left in RTL).
- **ChoiceCard fix (26 Nov):** `type=tile, state=selected` description was `text/onPrimary` (white) on `bg.infoSubtle`; now `text/secondary` (LTR + RTL).
- **Superseded 30 Nov:** step 1 is now the split Modal xl like the rest of the flow (§10). The summary column and Alert tip above are gone.

### Wizard button icons

- Swapped button icons in the Wizard were restored to the button's own icon token (Button secondary → `text/onPrimarySubtle`). Reminder for code: icon colour follows the button variant, not the icon.

### ToggleSection change (26 Nov, approved option B)

- New variant prop `state = default | disabled` (× dir). Disabled: Toggle disabled and off, title `text.disabled`, description `text.secondary` (gives the reason).
- New `hasStatus` (boolean) + exposed `status` Badge (subtle warning). Example: "No strategy yet" / "لا توجد استراتيجية بعد".
- Used in Wizard `configurationNoStrategy`: "Align with Organization Strategy" cannot be switched on while the organization has no strategy.

### LibraryPicker `state=grouped` (26 Nov, LTR + RTL, option A)

- Filter row: search + up to 2 Selects (e.g. "All goals", "All types").
- Result line: "Showing {shown} of {total} · {n} selected".
- Static group headings (not collapsible): EntityTag (goal) + group name + count ("· 3 KPIs").
- LibraryItem shows the code Badge and a meta line (level · type · unit); creator link hidden.
- Primary action counts the selection: "Add 2 KPIs".

### FilterBar — Filters button + Drawer (26 Nov, docs example only, option B)

- No FilterBar component change. When a list has more than 3 filters, put one Button in the `filters` slot instead of the Selects: secondary lg, funnel leading icon, label "Filters · {activeCount}".
- It opens a Drawer from the end side (right in LTR, left in RTL), title "Filters", one field per filter (label above), footer Reset (secondary) · Apply (primary).
- Apply updates the list and closes the drawer; Reset clears all filters.

## 9. Change Package (29 Nov)

Source: Strategy › Edit Strategy (`4Rm6r41kta39TcqM43sXgK`, page 5589:9468). Audit and decisions: `claude/changepackage-audit-2026-11-26.md`.

### Tooltip (29 Nov, new — LTR + RTL)

```tsx
<Tooltip content="Delete unavailable: this element already has an edit in the package. Drop the edit first." placement="bottom">
  <button aria-label="Why is Delete unavailable?"><CircleQuestionMark /></button>
</Tooltip>
// Figma: Tooltip, placement top | bottom | start | end × dir; text / textAr
```

- Page "Tooltip" (under Overlays). First use: the help icon on a disabled MenuItem (Strategy 6026:22641 / 6026:22646).
- Look: `bg.inverse` + `text.inverse`, `font.body.md` (14/20; Arabic `font.ar.body.md`), `radius.md` (8), padding `space.sm` / `space.md` (12 / 16), max width **`tooltip.maxWidth`** (240), beak 12 × 6 in `bg.inverse` on the side facing the trigger. No shadow.
- `placement` = side of the trigger the tooltip opens on; `start` / `end` follow `dir` (start = right in RTL). Flip to the other side when there is no room.
- **Text only, no links or buttons** (Alaa, 29 Nov — the reference has a hidden Button; dropped). A tooltip closes when the pointer leaves, so its content can't be clicked.
- A11y: `role="tooltip"` with an `id`; the trigger has `aria-describedby` = that id. Opens on hover (after ~300 ms) and on keyboard focus; closes on mouse leave, blur and Esc. The trigger must be focusable.
- Changes from the reference: radius 6 → `radius.md` (8, Alaa 29 Nov); padding 12 / 14 → 12 / 16; width 243 → max 240; text #F3F4F6 → `text.inverse`.
- Open (Dark): `bg.inverse` is close to the Dark page colour, so the tooltip only separates slightly. Review with the Dark tuning.

#### New tokens

| Token | Collection | Value | CSS |
|---|---|---|---|
| `size/240` | Primitives (hidden) | 240 | `--nl-size-240` |
| `tooltip/maxWidth` | Component | → `size/240` | `--nl-tooltip-max-width` |

### MenuItem change (29 Nov)

```tsx
<MenuItem type="destructive" label="Delete" disabled
  helpText="Delete unavailable: this element already has an edit in the package. Drop the edit first." />
// Figma: new boolean hasHelpIcon (off by default)
```

- `hasHelpIcon`: `circle-question-mark` on the end side (start in RTL), `icon.subtle`, size `menuItem.iconSize` (16 sm / 20 md). It keeps `icon.subtle` in the disabled state because it stays interactive.
- Use it on a **disabled** item to explain why it is disabled. The icon is a button that opens a Tooltip (above).
- A11y: the disabled item uses `aria-disabled="true"` (stays focusable; don't use the `disabled` attribute), so keyboard users can reach the help. Help button `aria-label` e.g. "Why is Delete unavailable?" and `aria-describedby` → the tooltip.
- Where: Strategy Elements in edit mode, row menu (Delete is disabled when the element already has a change in the package).

### Card change (29 Nov)

```tsx
<Card selected aria-current="true">…</Card>   // Figma: state=selected (LTR + RTL)
```

- `state=selected`: **`bg.unread`** + 1px `border.info`, shadow `elevation/card`. Same for ScoreCard selected (Alaa, 29 Nov, option A; was `bg.infoSubtle`, which failed AA for `text.secondary` 4.40:1). Now `text.secondary` 5.54:1, `text.success` 4.84:1; `text.subtle` 4.16:1 stays with the pending `text/subtle` decision. Content slot unchanged.
- For the current item in a list | detail layout (Change Package change list). One selected card per list. Not for multi-select (use a checkbox, e.g. LibraryItem).
- A11y: `aria-current="true"` on the selected card, or `aria-selected` when the list is a listbox.

### Menu fix (29 Nov)

- `hasSearch` (Figma) now shows / hides the search row. It was not connected in any of the 4 variants. No code impact (code renders search when `searchable`).

### Change Package — how the page is composed (29 Nov decisions)

No new patterns; built from existing parts. Editor cases are built (below); reviewer cases come later.

| Need | Built from | Decision |
|---|---|---|
| Page header (code · round, status badges, meta, Edit summary) | PageHeader `variant="detail"` (breadcrumb, badge, meta, statusRow, secondaryAction) | Q3 A |
| 5 stats (Included, Add, Edit, Delete, Dropped) | StatRow `count=5` | — |
| Phase steps | Panel (no header) + Stepper horizontal `count=4` | — |
| Phase message | Alert | — |
| Filters | Tabs segmented with counts (6) | — |
| Change list item | **Card** (`selected` for the open item) + CardHeader (title + type Badge: Add success · Edit info · Delete error, with icon) + CardText `subtitle` ("G4 · Goal · Target value, Target year") + CardMeta (status · round) | Q1 A |
| Reviewer feedback | title (`bodyStrong.md`) + status Badge (e.g. warning "Needs response") + **ActivityItem `comment`** (meta = "Name · Office · Round n", text = message); the editor's response is a second ActivityItem `comment` | Q2 A |
| Version comparison | **FactCard** × 2–3 in a row (label "Published · v2.1" / "Submitted · R1" / "Proposal · R2", subtitle = field, text = value). No tint per version — the label carries it | Q2 A |
| Change detail | Panel comfortable in SplitLayout `listDetail` end: feedback, comparison, "Reason for change" (`label.lg` + `body.md`), Divider, actions (Drop change `dangerOutline` · Keep & explain `secondary` · Revise & respond `primary`) | composition |
| Submission bar | FormFooter `layout=bar` with message (e.g. "1 change needs your response · 5 ready") + Withdraw (ghost) · Validate (secondary) · Resubmit (primary) | — |
| Disabled action reason | MenuItem `hasHelpIcon` + Tooltip | Q5 B |
| Element dialogs | One **ChangeElementDialog** with `mode` add / edit / revise / published, reusing RecordForm sections; all 8 elements + 2 sub-dialogs (29 Nov, option A) | Q4 |

- Reference issues not copied: reason fields as single-line inputs (use Textarea); Reject "Continue" as outline (use ConfirmDialog destructive); tinted modal header (use Modal).
- Dates in RTL use Arabic-Indic digits; codes (CR-093, G4, P5, E2), round numbers in "R1 / R2" and version numbers (v2.1) stay Latin.

### ChangePackageTemplate (29 Nov, rebuilt from the reference — LTR + RTL)

Set `1099:5754`, docs `1100:3213`. API: `case` × `dir` (30 variants). Editor cases + reviewer cases (see "Reviewer cases" below); the packages history list and Strategy Elements edit mode come later. Copy follows Strategy › Edit Strategy (5589:9468).

| case | What is different | Strategy reference |
|---|---|---|
| `draft` | Step 1 · badges Draft, Not validated · 5 cards Included · detail: Published vs proposal, Edit change + Drop change · bar: Validate package + Review & submit | 5589:9910 |
| `draftActivityOpen` | draft + "Activity & round snapshots" expanded | 5774:145924 |
| `draftSubmitSummaryOpen` | draft + Submission summary modal on a Backdrop (included changes, dropped note, route Alert, confirmation Checkbox, Back to changes / Submit round 1) | 5864:8981 |
| `draftBlocking` | draft + "Blocking issues (3)" Panel (Validate package + Item / Issue table) · badge "3 blocking issues" | 5611:14275 |
| `draftOnlyDropped` | All cards Dropped · stats 0/0/0/0/5 · tab "Dropped · 5" · "This change is dropped" Alert · Restore to package · Review & resubmit disabled | 5659:3655 |
| `draftEmpty` | No stats · list "No changes in this view." · detail "No change selected" · Review & submit disabled | 5659:3375 |
| `draftEmptyAfterPublished` / `…AfterRejected` / `…AfterCancelled` | draftEmpty + Alert about the previous package (success / warning with reason) + "View packages history" | 5589:10222 / 10482 / 10742 |
| `returned` | Step 2 · warning Alert "2 changes need your response" · tab "Needs response · 2" · feedback + "Compare across rounds" (3 FactCards) · Revise & respond, Keep & explain, Drop change · Review & submit disabled | 5659:4102 |
| `returnedReady` | "All requested responses are ready" · cards Revised · Sara's response recorded · Edit revision, Switch to keep & explain · Review & submit enabled | 5660:4555 |
| `returnedBlocking` | returnedReady + blocking issues Panel · Review & resubmit | 5660:5556 |
| `returnedOnlyDropped` | All cards Dropped · Restore to package ("Restoring reopens the reviewer feedback.") · Review & resubmit disabled | 5660:5048 |
| `inReview` | Step 3 · info Alert "Round 1 is with Strategy Office" · cards Awaiting package decision · "Locked in the submitted round." · bar: Withdraw package only. Stage 2 of 2 (5660:6960) is a text change | 5660:6532 |
| `closed` | All steps complete · back link "Packages history" · success Alert · cards "Applied in v2.2" · no bar | 5686:14224 |

- Content slot children (names for code): `pageHeader`, `stats`, `phasePanel`, `phaseAlert`, `blockingIssues`, `tabs`, `listDetail`, `submissionBar`, `activity` (Disclosure). Overlay case: `Backdrop` + `SubmissionSummary` (Modal md).
- The reference page title "Your change package" is carried by the PageHeader detail card: title = package name, meta = code · round · workspace · base version, status badges in `statusRow`, actions Edit summary (secondary) + View strategy elements (primary).
- Submission bar message has two lines: a title ("5 changes will be submitted together", "Submission not available yet · Approval route …") and the reason or next step.
- Detail panel: `elementRef` (type Badge + "G4 · Goal"), optional `feedback` (title + status Badge + ActivityItem comment, response as a second ActivityItem), optional dropped Alert, `compareTitle` + FactCards, reason, Divider, `actions` (primary actions on the start, Drop change or a note on the end).
- Stepper connectors follow the steps. In RTL the steps run right to left.
- RTL: dates and counts in Arabic-Indic digits; codes (CR-093, G4, P1, IN), R1 / R2 and v2.1 stay Latin. Stat values stay Western digits.
- Reference inconsistency: closed cards say "Applied in V2.1" while the package is v2.2; we use "Applied in v2.2".

### ChangeElementDialog (29 Nov, rebuilt — LTR + RTL)

Set `1138:38968`, docs `1106:27853`. One dialog for every element change inside a package (68 variants).

```ts
<ChangeElementDialog
  element="aspiration" | "mission" | "pillar" | "goal" | "initiative" | "project" | "enabler" | "value"
  mode="add" | "edit" | "revise" | "published"   // no "published" for aspiration and mission
  reviewerRequest?: string                        // revise only
  onSave / onClose
/>
// Figma: element × mode × form (default | manualScore | ownerFields) × dir
```

| mode | Body | Footer | Strategy reference |
|---|---|---|---|
| `add` | Element fields + **Status · system-managed** (disabled Select "Draft": pillar always; goal, initiative, project in add) + **Reason for this change*** | Cancel · Save to package | Add · … 5653:42016 – 44026 |
| `edit` | Element fields (filled) + Reason for this change* | Cancel · Save to package | Edit · … 5653:44077 – 46205 |
| `revise` | Fields + Reason* + Reviewer's request (ActivityItem) + **How did you address the feedback?*** | Cancel · Save revision & response | Revise & respond · … 5653:49423 – 51564 |
| `published` | Alert info "Published in v2.1 · Read-only" + the form | Close | Published details · … 5653:47207 – 49374 |

- Fields per element: pillar, goal, initiative, project, enabler = their RecordForm sections (goal includes section 5 Enablers). Aspiration = Textarea + helper; mission = TextInput; value = Value Name, Description, Achievement Score (segmented Tabs "From NOMA assessment / Manual entry" + Source · Score · Level · Operator).
- `form="manualScore"` (value, 5653:51742 / 52007): Manual entry selected; Score + Level fields. In code this is internal state of the value form, not a prop.
- `form="ownerFields"` (enabler, 5653:51796 / 52061): Primary Owner*, Co-Owner / Deputy, Department*, Reporting Line instead of the owner table. Which one ships is a product rule; both are designed.
- Modal `md` for aspiration, mission, value; `lg` for the rest. Goal Type fills its row.
- In the lg dialog the KPI tables shrink their fixed columns and the Definition wraps. In code let table columns shrink with the container and let header labels wrap.
- Published shows the form as in the reference (Alaa, 29 Nov: option A), with the read-only Alert on top. In code, render the fields read-only (`readOnly` / `aria-readonly`), not disabled.
- Saving adds or updates one card in the ChangePackageTemplate list.

### Round 3 changes (29 Nov, Alaa: 1 B · 2 A · 3 A · 4 B)

#### FeedbackNote (new pattern — LTR + RTL) — page "FeedbackNote"

```tsx
<FeedbackNote title="Reviewer requested a correction" status={<Badge tone="success">Response recorded</Badge>}
  message="Align the target with the 72% baseline. Show the phased path to 90%." meta="Khalid · Strategy Office · Round 1"
  response={{ title: "Sara’s response", text: "Added the phased path from the 72% baseline." }} />
// Figma: set 1158:35, docs 1164:44949; title, message, meta, responseTitle, responseText (+Ar), hasStatus + status (Badge, exposed), hasResponse × dir
```

- Box `bg.warningSubtle`, `radius.md`, padding `space.md`, gap `space.xs`. Title `title.xs` `text.warning` (4.51:1 on the fill) + status Badge (warning "Needs response" · success "Response recorded" · neutral "Dropped"). Message `body.md`, meta `body.md text.secondary`.
- Response box: `bg.successSubtle`, `radius.sm`, padding `space.sm`; title `title.xs text.success` (4.57:1), text `body.md`.
- A11y: `<section aria-labelledby>` on the title; colour is never the only signal.

#### Component changes

```tsx
<CardMetaItem type="status" tone="warning" label="Needs your response" />   // Figma: type icon | status × tone neutral | info | success | warning | error × dir
<Disclosure tone="neutral" title="Activity & round snapshots · 1 event" />   // Figma: tone accent | neutral
<FactCard tone="warning" label="Submitted · R1" … />                          // Figma: tone neutral | warning | success
```

- **CardMetaItem `type="status"`:** 8px dot (`cardMetaItem.dotSize` → `size/8`, `--nl-card-meta-item-dot-size`) in `icon.<tone>` (neutral `icon.subtle`) + label in `text.<tone>` (neutral `text.secondary`). Change Package statuses: Included / Dropped neutral · Needs your response warning · No feedback, Revised, Explained, Awaiting decision, Applied success.
- **Disclosure `tone="neutral"`:** `bg.surface`, `border.subtle`, title `text.primary`, chevron `icon.subtle`. `accent` stays the default (result page).
- **FactCard `tone`:** neutral = `bg.surface` + `border.subtle`; warning / success = `bg.<tone>Subtle`, no border (text.secondary 5.16 / 5.23:1). Compare: Published neutral · Submitted warning · Proposal success.

#### ChangePackageTemplate after round 3

- Header (3 A): PageHeader default — "Your change package" (`heading.sm`), description, primary "View strategy elements" (closed: "CR-093 · Strategy update v2.2" + "Packages history" with arrow). Below it `packageCard` = Panel comfortable: name (`heading.sm`), purpose (`body.md`), Edit summary (secondary; not in inReview / closed); first row = "CR-093 · Round 1" (`title.xs`) + status Badges, "Shared workspace · Based on v2.1" (`body.md text.secondary`) on the end.
- Change list sits in a Panel compact (`changeList`); card title `bodyStrong.md`, ref · field `body.md`, status = CardMetaItem status.
- Detail panel: title `heading.sm`, note / ref `body.md`, "Published vs proposal" / "Compare across rounds" and "Reason for change" `title.xs`; feedback = FeedbackNote; FactCards with tone.
- Submission bar = Panel compact + FormFooter `layout="inline"`; message line 1 `title.xs`, line 2 `body.md text.secondary`.
- Stepper labels `bodyStrong.sm`. Activity = Disclosure neutral.
- Text sizes follow the Strategy reference (Alaa, 29 Nov).

#### ChangeElementDialog after round 3

- RACI tables have no delete column (as the reference) — in the dialogs and in RecordFormTemplate (all 8 RACI tables, LTR + RTL; Alaa 29 Nov, option A). Budget fills its row. Value (NOMA): Source = Select full width (no label), Score and Level read-only (TextInput `state=readOnly` since 1 Dec, §12; was shown as disabled), Description empty in the samples.
- Pillar Status: the RecordForm field only (the duplicate was removed). Goal / initiative / project add: "Status (system-managed)".

### Reviewer cases (29 Nov, LTR + RTL) — ChangePackageTemplate

Set `1099:5754` now has 25 cases × dir (50 variants). Copy is the Strategy reference (Package Review 5891:4845) word for word.

| case | What is different | Strategy reference |
|---|---|---|
| `review` | Reviewer · step 3 current · "Review change package" · "CR-093 · Round 1" + badge "In review · Stage 1 of 2 · Strategy Office" · "Submitted by Sara Ahmed · Based on v2.1" · no Edit summary · info Alert (feedback is a reviewer-only draft) · cards Awaiting package decision / Feedback added · detail: Published vs proposal + "Add feedback" · bar: Return for correction (1) (outline), Reject package (dangerOutline), Approve whole package (primary) | 5891:4846 |
| `reviewFeedback` | review + Fast-Track card selected · "Your feedback" FeedbackNote (no status, meta, response) · Remove feedback (dangerOutline) + Edit feedback | 5891:5255 |
| `reviewRound2` | Round 2 · stats 5/2/3/0/2 · tab Dropped · 2 · Alert adds the resubmission line · card statuses Revised / Changed since last round / Explained / New in this round · detail: Earlier feedback · round 1 (status + Explanation), Compare across rounds (v2.1 · R1 · R2), Your feedback | 5891:5675 |
| `reviewFinal` | Stage 2 of 2 · Strategy Committee · description ends "Your approval publishes it." · bar note "Approving publishes v2.2 immediately. No validation runs at this point." · Approve and Publish | 5891:6143 |
| `reviewEmpty` | No package at this stage · PageHeader only + Panel with EmptyState "Nothing to review right now" + View published strategy (outline) / Packages history (primary) | 5891:6595 |
| `reviewApproveOpen` | Modal sm over review · "Approve stage 1 ?" · Cancel / Approve | 5893:5719 |
| `reviewApprovePublishOpen` | Modal sm over reviewFinal · "5 changes apply together." + info Alert · Cancel / Approve and publish | 5893:6170 |
| `reviewRejectOpen` | Modal sm · Textarea "Rejection reason" (required) · Cancel / Continue (danger) | 5893:6618 |
| `reviewCancelOpen` | Modal sm · notice + Textarea "Reason" (required) · Keep package / Cancel package (danger) | 5893:7082 |
| `inReviewWithdrawOpen` | Editor · Modal sm over inReview · Continue review / Withdraw package | 5893:7527 |

- `FeedbackNote` has a new boolean `hasMeta` (hides the meta line). "Your feedback" = `hasStatus=false`, `hasMeta=false`, `hasResponse=false`. "Earlier feedback · round 1" = status (Explained success / Revised warning) + meta + response ("Explanation" or "Response to Feedback").
- Detail footer: note "Feedback is given on the whole change." (`body.sm text.secondary`) on the start, actions on the end.
- Overlay variants: `Backdrop` + `dialog` (Modal sm) are absolutely positioned over the page.
- Open: the reference "Your feedback" text is test data ("dasdsa"); we show the round-1 reviewer text. "Approve stage 1 ?" keeps the reference spacing. The cancel dialog's Reason has no placeholder. Withdraw primary is `primary` (the reference copy doesn't say danger).

### Modal sm width + dialog position (29 Nov)

- Modal `size="sm"` is now **560** wide (was 448). Confirmation dialogs with a reason Textarea wrapped every line at 448 and looked cramped. 560 is the usual maximum for a simple dialog: it keeps lines readable and leaves room for a reason field. md 784 and lg 960 are unchanged. ConfirmDialog (centred, icon on top) stays 448.
- Dialogs are centred in the viewport (`position: fixed`, centred both ways), not in the page. In Figma the reviewer dialogs sit in the centre of the first 1728 × 1117 screen.
- Only the ChangePackage dialogs used Modal sm, so no other screen changes.

### Sidebar `product="strategyWorkspace"` (29 Nov, LTR + RTL) — OPEN QUESTION

```tsx
<Sidebar product="strategyWorkspace" collapsed={…} workspace={{ label: "Ministry of Sport", onChange }}
  license="Organization + AI" helpHref="/help" user={{ name: "Sarah Chen", role: "Strategist" }} />
// Figma: Sidebar product insights | strategy | strategyWorkspace × collapsed × dir (set 108:214)
```

- Source: Edit Strategy reference (Aside 5589:10085). It differs from the Strategy navigation in the other Strategy pages, which `product="strategy"` follows.
- **Open question:** which Strategy navigation ships. Templates (Detail, RecordForm, Wizard, ChangePackage, Packages history) still use `product="strategy"`; nothing switches until this is decided.
- Expanded:
  - Header: logo + product label "Strategy" (`body.xs text.inverse`).
  - Workspace switcher (built inside the Sidebar; not a separate component yet): `bg.inverseHover`, `radius.md`, padding `space.sm` / `space.md`; label "Workspace" (`font.overline`) + value (`bodyStrong.md`) + chevron-down 16. Opens a workspace menu (not designed in the reference).
  - Sections with overline titles: Executive (Command Center, Home, My Work) · Strategy (Strategies, Workshops, Approval Inbox + count) · Capabilities (Enablers, Gaps & Recommendations, KPI Library) · System (Notifications + count, Admin). Gap between sections `space.lg`.
  - Footer: License (award icon, "License" + "Organization + AI") · Help & Documentation (circle-question-mark) · user button (Avatar initials solid md + name + role + chevrons-up-down, `border.inverse` above). The user button opens the user menu (`aria-haspopup="menu"`).
- Collapsed: icon-only items, in the same order (no section titles, no workspace switcher, no footer text).
- Kept from our DS rather than the reference: width 256 (reference 280), count badges = Badge subtle neutral (reference red / blue), item style = SidebarItem. "Gaps & Recommendations" truncates at 256 (labels are one line).
- Reference inconsistency: the sidebar user is "Sarah Chen · Strategist" while the TopBar shows "Ahmed Hassan · Admin"; the reference TopBar title "Admin Dashboard / Assessment Management System" looks like Insights leftover.

### Packages history (29 Nov, LTR + RTL) — ListTemplate

```tsx
<ListTemplate case="packagesHistory" | "packagesHistoryRowMenuOpen" | "packagesHistoryReviewer" />   // Figma: case × dir; Strategy AppShell
```

| case | What is different | Strategy reference |
|---|---|---|
| `packagesHistory` | Editor. PageHeader "Packages history" + description + primary "Current package: CR-094" (arrow-right) · DataPanel table, no pagination · note under the table | 5862:4092 |
| `packagesHistoryRowMenuOpen` | packagesHistory + current-package row menu "Open" | 5862:4092 |
| `packagesHistoryReviewer` | Reviewer. No header action · current package Actions = text "Opens only while it is in review at your stage" (`text.link`) · closed-row menu "View" open | 5862:3670 |

- Columns: Package (TableCell `twoLine`: "CR-093 · Strategy update v2.2" + "Current package" or the package purpose) · Status (Badge: Returned · action required warning, Closed neutral) · Result (TableCell `badge` + caption: result Badge — In progress info, Approved (Published) - v2.1 success, Rejected error, Cancelled neutral — with the "By: …" line under it) · Changes · Rounds · Submission Date (`twoLine` date + time) · Closure Date ("—" while open) · Actions (TableCell `menu`: Open for the current package, View for closed ones).
- **TableCell caption (29 Nov, new):**

```tsx
<TableCell type="badge" badge={<Badge tone="success">Approved (Published) - v2.1</Badge>} caption="By: Stage 1 · Strategy office · Khalid Nasser (returned)" />
// Figma: type=badge only — hasCaption, caption / captionAr
```

  Caption under the badge: `body.xs text.secondary` (Arabic `font.ar.body.md`), gap `space.2xs`, wraps. Existing badge cells are unchanged (hasCaption off).
- Same table setup as the other list tables (29 Nov fix): header cells 48 high, the first column (Package) fills the width, other columns fixed (Status 210 · Result 260 · Changes 120 · Rounds 90 · Submission Date 140 · Closure Date 130 · Actions 130), values hug and start-aligned. Only the Package purpose, the Result "By:" line and the reviewer Actions text wrap (long reference copy), so these rows are taller than in other lists. No pagination (the reference has none).
- RTL: the header button arrow points left.
- RTL: columns mirror; dates in Arabic-Indic digits; counts, CR codes and v2.1 stay Latin.
- Open:
  - Result cell: decided A (Alaa, 29 Nov) — see TableCell caption below.
  - Sidebar: see "Sidebar `product="strategyWorkspace"`" below (open question).
  - Reference copy kept as written: "Current package: CR-094" while the list shows CR-093, "Khalid Naser" / "Khalid Nasser", "Strategy office" in lower case, "22 days ago" is bold in the reference (one style here). The note under the table ("One change per element…") is about Strategy Elements, not history.

### Strategy Elements — edit mode and Viewer (29 Nov, LTR + RTL) — DetailTemplate

```tsx
<DetailTemplate case="strategyElements" | "strategyElementsEditor" | "strategyElementsEditView" />   // Figma: case × dir (set 915:5747)
```

| case | What is different | Strategy reference |
|---|---|---|
| `strategyElements` | Viewer. PageHeader default "Corporate Strategy 2026–2030" + statusRow (Active success · Org Strategy info) · Tabs underline 6 (Dashboard · Strategy Overview · **Strategy Elements** · Strategy Performance · Strategy Analysis · Strategy History) · Tabs segmented 8 with counts (Aspiration 1 · **Missions 3** · Enablers 5 · Pillars 5 · Goals 6 · Initiatives 6 · Projects 6 · Values 4) · "Missions" + Badge "3 total" + description · filter card (Search · Sort By · Filter · reset) · table Mission (twoLine, one line each with ellipsis) · Status · Linked Entities (EntityTag aspiration) · Last Updated (date + "by M. Hassan") · Actions (menu) · row menu "View" open | 6036:32975 |
| `strategyElementsEditor` | Editor, edit view off. Info Alert "You are preparing changes · Round 1" + action "Current Package" (primary, chevron-down) → Menu: "Current package" (description "CR-093 2 changes need your response" + Badge warning "Returned") · "Package history" ("3 closed packages") · "Edit view" Toggle (off) in a bordered box next to the Alert | 6020:5831 |
| `strategyElementsEditView` | Edit view on. "+ Add mission" (primary) · column "Package change": "Published" or Badge Edit / Add + Link "View change →" · row menu View / Edit / Delete (destructive) · on an element with a pending change: Edit, View disabled, Delete disabled + help icon → Tooltip "Delete unavailable: this element already has an edit in the package. Drop the edit first." | 6020:22521 |

Component changes (Alaa, 29 Nov: 1A–5A):

```tsx
<Tabs variant="segmented">…8 tabs…</Tabs>                                   // Figma: count=4|5|6|7|8
<EntityTag type="aspiration" | "mission" | "initiative" | "project" | "value" label />   // new types; letters A · M · I · PR · V
<TableCell type="badge" badge={<Badge tone="info" leadingIcon={<Pencil/>}>Edit</Badge>} link={<Link href="…">View change</Link>} />  // Figma: hasLink + exposed link
<MenuItem label="Current package" description="CR-093 2 changes need your response" badge={<Badge tone="warning">Returned</Badge>} />  // Figma: hasBadge + exposed badge
<PageHeader title="Corporate Strategy 2026–2030" statusRow={<><Badge tone="success">Active</Badge><Badge tone="info">Org Strategy</Badge></>} />  // statusRow now also on type=default
```

- New tokens (Component collection, aliases): `entityTag/aspiration` → `color/primary/900` · `entityTag/mission` → `color/indigo/600` · `entityTag/initiative` → `color/purple/600` · `entityTag/project` → `color/green/700` · `entityTag/value` → `color/gray/700` (`--nl-entity-tag-<type>`). Check the white-letter contrast on each when Dark is tuned.
- MenuItem badge sits on the end side, before the help icon (start side in RTL). TableCell link sits under the badge (and under the caption when both are on).
- "Current Package" is one Button that opens a Menu (the reference uses a split button; the DS has none). "Edit view" = Toggle with label inside a box (`border.default`, `radius.md`, padding `space.sm` / `space.md`, `bg.surface`).
- Menus in the Figma cases are open the way the reference shows them (more than one at a time); in the product only one menu is open.
- RTL: all three cases; codes (CR-093) stay Latin; counts and dates in Arabic-Indic digits. Sidebar = `product="strategy"`.
- Open:
  - Project letter "PR" (two letters, because P is Pillar). To confirm.
  - Reference: 4 identical mission rows while the count says 3; the tooltip says "already has an edit" but opens on the **Add** row; "Export", "Follow", "Edit Strategy" layers exist but are hidden (left out); TopBar "Admin Dashboard" replaced by "Strategy / Corporate Strategy 2026–2030".
  - The reference count badges for the 8 element tabs — Pillars and Enablers both say 5 — kept as written.

## 10. Strategy lists + Create New Strategy (30 Nov)

Source: Strategy file `4Rm6r41kta39TcqM43sXgK` (Listing Screens, Strategy Builder). Re-scan, decisions and node IDs: `claude/rescan-2026-11-30.md`. All cases below exist in LTR and RTL.

### ListTemplate — Strategy lists

```tsx
<ListTemplate case="strategies" | "strategiesRowMenuOpen" | "workshops" | "workshopsRowMenuOpen" | "workflows" | "kpiLibrary"
  | "programs" | "programsRowMenuOpen" | "myProjects"
  | "createStrategyDraftExistsOpen" | "createStrategySelectWorkshopOpen" | "createStrategyNoWorkshopOpen" | "createStrategyGeneratingOpen"
  | "createStrategyConfigurationOpen" | "createStrategyConfigurationAlignedOpen" | "createStrategyConfigurationProgramsOpen"
  | "createStrategyOpen" | "createStrategyDepartmentMenuOpen" />
// Figma: case × dir (set 764:7886, now 33 cases / 66 variants)
```

- AppShell `product="strategy"`, TopBar "Strategy" without subtitle. Copy word for word from the reference, with the flagged fixes ("Department", "Workshops", "12:14 AM", "–" for empty values, search placeholders per list).
- Lists use the labelled filter card (FilterBar `layout="labelled"`, below) + DataPanel table + Pagination. Workflows shows the result count on the start of the pagination row ("Showing 1–10 of 48").
- Workflows and Programs have no sidebar item in `product="strategy"`, so nothing is selected there.
- myProjects: Project (twoLine) · Linked Entities (TableCell entity, `hasTitle` off, tags stacked) · Performance (TableCell `progressDetail`) · Status · dates · Role 110 · Scope 160 · menu.
- Create New Strategy cases = the strategies page + Backdrop + ModalForm `createStrategy*`, centred when it fits, otherwise 80 from the top at full height. `createStrategyDepartmentMenuOpen`: department Menu (single, search "Search Departments...": Strategic · Operational selected · Performance) under the Select, aligned to its start edge (end edge in RTL).
- RTL: dates and counts in Arabic-Indic digits; scores, percentages, codes (G2, I3, RACI, ERP, employee-onboarding) and version numbers stay as they are.

### Component changes (30 Nov)

```tsx
<StatCard badge={<Badge tone="warning">Draft</Badge>} … />                         // Figma: hasBadge + exposed Badge (title row; info variant: label row)
<TableCell type="progressDetail" value="72%" progress={72} caption="18 of 25 KPIs on track" />  // Figma: type=progressDetail; text / textAr, caption / captionAr, hasCaption
<TableCell type="entity" showTitle={false} tags={[…]} />                             // Figma: hasTitle (default on); off = tags only, stacked
<FilterBar layout="inline" | "labelled" onReset />                                     // Figma: layout, hasReset
<ChoiceCard type="radio" badge={<Badge variant="outline">12 Participants</Badge>} />  // Figma: hasBadge + exposed Badge (radio / checkbox)
<Card.Header badgePosition="below" | "end" />                                          // Figma: CardHeader badgePosition
<SettingsLinkCard action={false} href="…" />                                           // Figma: hasAction (default on); off = whole card is the link
<Modal size="xl" />                                                                    // 1440, split modal (below)
<TipCard title="Helpful Tip" description="…" icon={<Lightbulb />} />                   // new pattern (below)
```

- **StatCard `hasBadge`:** Badge subtle after the title; RTL badge first. Off by default.
- **TableCell `progressDetail`:** value `title.xs text.link` (bold, Alaa Q2 B) → ProgressBar sm without its label → caption `body.xs text.secondary`; column width 200. Use `role="progressbar"` with `aria-valuetext` = value + caption.
- **TableCell entity `hasTitle`:** off shows only the EntityTags, stacked vertically (gap `space.2xs`).
- **FilterBar `layout="labelled"`** (the Insights / Strategy filter card): Panel look (`bg.surface`, `radius.md`, `elevation/card`, padding `space.md`), fields with labels above, gap `space.lg`, each field fills; reset = IconButton outline lg `refresh-ccw` (`aria-label="Reset filters"`), bottom-aligned. `inline` is the old FilterBar (unchanged). Used by ListTemplate history, Strategy lists and DetailTemplate strategyElements.
- **ChoiceCard `hasBadge`:** Badge outline neutral on the end (start in RTL), e.g. workshop participants. The badge is part of the label text for screen readers ("Q4 Strategy Retreat 2024, 12 participants").
- **CardHeader `badgePosition="end"`:** Badge in the title row before the menu (RTL: menu · badge · title). `below` is the old layout.
- **SettingsLinkCard `hasAction=false`:** no button; the whole card is one link (`<a href>`), with hover `bg.hover` and focus `focus.ring`. Tinted look unchanged (`bg.unread`, `border.infoSubtle`).

### Modal `size="xl"` — split modal (30 Nov)

- 1440 wide, `radius.lg`. Height 800 when the step fits (as the reference); taller steps (generating, configuration) show at their full height (Alaa, 30 Nov) — in code, a max height with the main panel scrolling is fine as long as the footer stays visible. Body has no padding or gap (`space.none`); it holds two panels:
  - **main panel** (fills): content padding **`modal.splitContent.paddingBlock`** (80, → new primitive `space/80`) top and bottom and **`modal.splitContent.paddingInline`** (40, → `space/40`) start and end, as the reference; gap `space.md`; heading `title.lg` + description `body.lg text.secondary`.
  - **context panel** (317): `bg.page`, 1px `border.subtle` on the inline start, padding `space.lg`, gap `space.xl`. Items: label `font.overline text.secondary` + value (Badge / CardMetaItem status / Alert info). TipCard pinned to the bottom.
- **Footer rule (Alaa, 30 Nov, option A):** `hasFooter` off; the footer row sits inside the main panel, padding `space.lg`, `space-between`: Cancel (neutral lg) on the start · Back (secondary lg) + Continue (primary lg, chevron-right — also chevron-right in RTL, Alaa 30 Nov) on the end. The footer sits at the bottom of the main panel; the context panel runs the full height.
- In code: `<Modal size="xl" footer={null}>` + a `SplitModalBody` layout (`grid-template-columns: 1fr 317px`), `dir` handles the mirroring (context panel on the left in RTL).
- A11y: one `role="dialog"` for the whole flow; the step heading is the dialog's `aria-labelledby` target when the step changes, and focus moves to it.

### TipCard (30 Nov, new pattern — LTR + RTL) — page "TipCard"

```tsx
<TipCard title="Helpful Tip" description="Continuing your draft saves time and preserves your previous planning work." icon={<Lightbulb />} />
// Figma: set 1265:418, docs 1270:44973; title / titleAr, description / descriptionAr, icon (swap), dir
```

- `bg.surface`, 1px `border.subtle`, `radius.md`, padding `space.md`, gap `space.xs`. Header: icon 16 `icon.warning` + title `label.md text.primary`; description `body.xs text.secondary`. Width follows the parent.
- Arabic default title "نصيحة" (as the existing createStrategy form).
- A11y: `<aside>` with plain text; the icon is decorative (`aria-hidden`). No links or buttons inside. For status or validation use Alert.

### ModalForm — Create New Strategy steps (30 Nov)

```tsx
<ModalForm form="createStrategy" | "createStrategyDraftExists" | "createStrategySelectWorkshop" | "createStrategyNoWorkshop" | "createStrategyGenerating"
  | "createStrategyConfiguration" | "createStrategyConfigurationAligned" | "createStrategyConfigurationPrograms" />
// Figma: form × dir (set 523:2068); each = Modal xl split
```

| form | Main panel | Footer | Strategy reference |
|---|---|---|---|
| `createStrategy` (step 1, rebuilt 30 Nov, Alaa option A) | "How would you like to create your strategy?" (ChoiceCard tile ×2: Manual Strategy · Generate with AI) · "What level is this strategy?" (Organizational · Department) · "Select Department To Continue" + Select (no label). Context: Strategy Type "–", License, AI Availability, TipCard. Replaces the 26 Nov Modal lg version (§8) | Cancel · Continue | 1150:63008 |
| `createStrategyDraftExists` | "A draft strategy already exists" · draft Card (CardHeader `badgePosition=end`, Badge subtle info "Draft", CardText "Last edited 3 days ago.") · ChoiceCard radio ×2 (Continue Draft / Create New Draft) | Cancel · Back · Continue | 1063:41882 |
| `createStrategySelectWorkshop` | "Select Workshop To Continue" · search · ChoiceCard radio + participants Badge ×3 (one `role="radiogroup"`) · context panel: SettingsLinkCard tinted "Start a New Workshop" (`hasAction` off) | Cancel · Back · Continue | 1063:43391 |
| `createStrategyNoWorkshop` | "There Is No Workshop To Select" · "Start a New Workshop" card | Back only (as the reference) | 1063:43846 |
| `createStrategyGenerating` | illustration (decorative) · "Generating Your Strategy" · ProgressBar md + value · "AI Reasoning": StepItem inline ×4 (complete · complete · current · upcoming) · locked "Generated Content Preview" (disabled look, lock icon) · context: AI Status Badge info "Running" | none (the step advances when generation completes) | 1590:14813 |
| `createStrategyConfiguration` | "Workshop Strategic Configuration" · ToggleSection ×2 (off) · Assessment Select · Current & Target State (Textarea ×2 side by side) · Strategic Configuration: six From / To ranges (NumberInput sm), two per row | Cancel · Back · Continue | 1989:40630 |
| `createStrategyConfigurationAligned` | configuration + "Align with Organization Strategy" on: TableField Aligned Goals (Goal · Pillar link · Mission link · remove) | Cancel · Back · Continue | 1989:41641 |
| `createStrategyConfigurationPrograms` | configuration + "Contribute with Programs" on: TableField Contributing Programs (Program · Contribution Weight input % · remove) | Cancel · Back · Continue | 1989:42956 |

- Context panel items per step: Strategy Type (Badge outline neutral), License Status (Badge subtle success "Enterprise"), AI Availability (CardMetaItem status success "Available"); with a draft: Draft Status (Badge subtle warning "Draft Found") + Validation (Alert info, no title). TipCard text changes per step.
- The three-button footer (Cancel · Back · Continue) replaces the earlier Wizard footer rule for this flow (newer decision, Alaa 30 Nov).
- Generating: announce progress with `aria-live="polite"` on the step list (not on every percent); the locked preview is `aria-disabled` and not focusable.
- RTL: all 7 forms. Dates, counts and range values in Arabic-Indic digits; percentages (65%, weights) and codes (G1, P1, M1) stay as they are; "Vision 2030" keeps its official name (رؤية 2030).

### New tokens (30 Nov)

| Token | Collection | Value | CSS |
|---|---|---|---|
| `space/80` | Primitives | 80 | `--nl-space-80` |
| `modal/splitContent/paddingBlock` | Component | → `space/80` | `--nl-modal-split-content-padding-block` |
| `modal/splitContent/paddingInline` | Component | → `space/40` | `--nl-modal-split-content-padding-inline` |

- Component tokens (not new Semantic steps) because only the split modal uses these values. ⚠️ Please confirm the names.

### Open (30 Nov)

- The open department Select shows `state=filled` (the DS `focus` state shows the placeholder, not the value). In code the open Select keeps its value and shows the focus border.
- Modal and ModalForm docs say "no multi-step flow in a modal" and "long forms use a Drawer or a page"; Create New Strategy is documented as the exception (as the reference).
- Arabic copy for the new steps is our translation (the reference has no Arabic); to review with the content owner.

## 11. StrategyWorkspace — component changes (30 Nov)

Scan and comparison: `claude/strategy-workspace-scan-2026-11-30.md`. Decisions (Alaa, 30 Nov): G1 A · G2 A · G3 B · G4 A · G5 B · G6 B · G7 A. The template cases are in §12 (1 Dec).

### FormFooter meta (G1)

```tsx
<FormFooter layout="bar" meta={[{ label: "Builder Started", value: "May 31, 2026 · 9:14 AM" }, { label: "Strategy Status", value: <Badge tone="accent">Draft</Badge> }]}
  primaryAction={<Button>Submit for Approval</Button>} />
// Figma: hasMeta + meta (slot) on layout=bar; off by default
```

- Meta sits on the start side and takes the free width; actions stay on the end. Item = label `body.xs text.secondary` over value `bodyStrong.sm text.primary` or a Badge; gap between items `space.xl`, label–value `space.2xs`. Use `<dl>` with `<dt>/<dd>`.
- Reference: builder status bar 337:4860; also the read-only preview bar (1645:15019).

### ToggleSection action (G2)

```tsx
<ToggleSection title description checked action={<Button variant="primary" size="md" leadingIcon={<Plus />}>Add Goal</Button>}>
  <FilterBar layout="labelled" … /> <Table … /> <Pagination … />
</ToggleSection>
// Figma: hasAction + exposed action (Button), header end side; disabled with the section
```

- The content can be a full list (labelled filters, table, pagination) — Strategy Builder Overview 441:8042.
- Icon colour: a swapped button icon keeps the button's icon token (`icon.onPrimary` on primary). Code: the icon inherits `currentColor` from the button.

### Modal header icon + overline (G3) and EntityTag size

```tsx
<Modal size="sm" icon={<EntityTag type="mission" size="lg" />} overline="Mission" title="M1 · Distinguished Sports Journeys">…</Modal>
// Figma Modal: hasIcon (exposed EntityTag size=lg) + hasOverline (overline / overlineAr), off by default
<EntityTag type="mission" size="sm" | "lg" label="M1" />   // lg = 32 letter box only, radius.md, letter label.md
```

- Entity quick view (Strategy 337:6551): Status, Linked Entities (Parents), Last Updated, footer "Open in Builder". Overline `font.overline text.secondary`. RTL: icon on the right.
- A11y: the icon is decorative (`aria-hidden`); the overline is part of the dialog label (`aria-labelledby` = overline + title).

### LibraryItem compact + LibraryPicker checklist (G4)

```tsx
<LibraryPicker variant="checklist" title="Add Departments" description="Add departments to this Pillar's RACI matrix." items onAdd />
<LibraryItem layout="compact" title="Finance" description?="name@example.com" selected onToggle />
// Figma: LibraryItem layout = default | compact (+ hasDescription); LibraryPicker state=checklist
```

- compact = checkbox + title `bodyStrong.sm` (Medium 13, changed 1 Dec) + optional description `body.2xs text.secondary`; person row (avatar + email) since 1 Dec, §12; padding `space.sm` / `space.md`; `border.subtle`, `radius.sm`. No tags, meta or preview.
- Picker: description line, search, "Showing 12 of 12 · 0 selected", rows, footer Cancel · "Add n Departments" (disabled at 0). Used for Add Departments (337:7466), Pick Team Members (337:30484), Add Owner (1999:25112).

### TableCell scoreLevel (G6)

```tsx
<TableCell type="scoreLevel" score="3.5" level="Operator" />   // Figma: type=scoreLevel; score / scoreAr, level / levelAr
```

- Score `bodyStrong.md` + level `body.md`, `text.primary`, one line, gap `space.2xs`, start-aligned (Values "Achievement Score", 337:33686). Scores keep Western digits in RTL.

### Without component changes

- **G5 Two page tabs:** Tabs `count=4` with tabs 3–4 hidden (as the Wizard participants tabs). In code render the two tabs.
- **G7 List / grid toggle:** left out of the element sections until a grid view is designed.

### Open (30 Nov)

- Arabic level names ("مشغّل" for Operator) and the Modal overline Arabic ("الرسالة") are our translations.

## 12. Strategy Builder cases (1 Dec)

Scope A (Alaa, 30 Nov): the builder now; the read-only Strategy Preview waits for StrategyDetails. Sidebar B: `product="strategy"`. Reference: Strategy file `4Rm6r41kta39TcqM43sXgK`, page "Strategy Builder - Web 1.1". All cases exist in LTR and RTL. In both template sets the LTR cases are in the top row and each RTL case sits directly under its LTR case.

### DetailTemplate — builder cases

```tsx
<DetailTemplate case="builderOverview" | "builderOverviewCollapsed" | "builderAspiration" | "builderAspirationBlocking" | "builderAspirationAddOpen"
  | "builderMissions" | "builderEnablers" | "builderPillars" | "builderPillarsQuickViewOpen" | "builderGoals" | "builderInitiatives"
  | "builderProjects" | "builderValues" | "builderValuesAddOpen" />   // Figma: case × dir (set 915:5747)
```

| case | What is on the page | Strategy reference |
|---|---|---|
| `builderOverview` | Tabs underline (Overview selected · Strategy Elements) · Panel "Strategy Snapshot" (Current State / Target State, two Textareas) · ToggleSection "Align with Organization Strategy" with "+ Add Goal" (labelled FilterBar: Search · Filter By Pillars · Filter By Missions; table Goal · Pillar · Mission · remove; Pagination) · ToggleSection "Contribute with Programs" with "+ Add Program" (search; Program · Contribution Weight · remove; Pagination) · status bar | 441:8042 |
| `builderOverviewCollapsed` | Snapshot + both ToggleSections off (action disabled) + status bar | 441:7810 |
| `builderAspiration` | Tabs underline (Strategy Elements) · Tabs segmented 8 with counts · section header (title + count Badge + description + "+ Add Aspiration") · table Aspiration (twoLine) · Status · Last Updated · Actions · status bar | 337:4860 |
| `builderAspirationBlocking` | Panel compact "Blocking issues (3) · Checked 14 Oct, 16:54 by Sara" + Item · Issue table above the element tabs. No action (the reference "Validate package" button is hidden) | 337:4860 |
| `builderAspirationAddOpen` | Backdrop + ChangeElementDialog aspiration `add` without the Reason field: Aspiration* Textarea + helper · Cancel · Save Aspiration | 337:5142 |
| `builderMissions` | Mission · Status · Linked Entities · Last Updated · Actions | 337:5446 |
| `builderEnablers` | Enabler · Status · Type · Enabler KPIs · Last Updated · Actions | 1888:52022 |
| `builderPillars` | Pillar (twoLine) · Status · Priority · Linked Entities · KPIs · Last Updated · Actions | 337:6123 |
| `builderPillarsQuickViewOpen` | Modal sm `hasIcon` (EntityTag lg mission) + `hasOverline` "Mission" · "M1 · Distinguished Sports Journeys": Status, Linked entities (parents), Last updated · "Open in Builder" (no Cancel) | 337:6551 |
| `builderGoals` | Goal · Status · Type · Linked Entities · KPIs · Last Updated · Actions | 337:10826 |
| `builderInitiatives` | Initiative · Status · Type · Linked Entities · Last Updated · Actions | 337:23215 |
| `builderProjects` | Project · Status · Linked Entities (up to 4) · Manager · Actions | 337:27885 |
| `builderValues` | Value · Status · Achievement Score (TableCell `scoreLevel`) · Last Updated · Actions | 337:33686 |
| `builderValuesAddOpen` | ChangeElementDialog value `add` without Reason: Value Name*, Description, Achievement Score tabs (From NOMA assessment selected), survey Select, Score + Level `readOnly` · Save Value | 337:34032 |

- Status bar (all cases) = FormFooter bar `hasMeta`: Builder Started · May 31, 2026 · 9:14 AM, Strategy Status Badge "Draft" · "Submit for Approval".
- Badge tones in the element tables: Active success, Completed info, Pending warning, Archived neutral, Draft accent, Rejected error; priority Very High / Critical / High error, Medium / Moderate warning, Low neutral; Type info.
- Reference fixes and test data: "Emplyees" → "Employees". The Overview Pillar column holds aspiration-style sentences (test data, copied as is). The Programs search placeholder is "Search aligned goals…" (copied). Not built: "Preview Strategy House" (Preview waits for StrategyDetails).

### RecordFormTemplate — picker cases

```tsx
<RecordFormTemplate case="pillarDepartmentsOpen" | "projectTeamMembersOpen" | "enablerOwnerOpen" />   // Figma: case × dir (set 917:8067)
```

| case | Dialog (LibraryPicker `state=checklist`, over the form) | Strategy reference |
|---|---|---|
| `pillarDepartmentsOpen` | "Add Departments" · search · "Showing 12 of 12 · 0 selected · 3 already in RACI" · 12 departments · Cancel · Add 0 Departments | 337:7466 |
| `projectTeamMembersOpen` | "Pick Team Members" · search + All Roles + All Departments · "Showing 16 of 16 · 0 selected" · 16 person rows · Cancel · Add 0 Members | 337:30484 |
| `enablerOwnerOpen` | "Add Owner" · User / Department segmented tabs · same filters and person rows · Cancel · Add 0 Owner | 1999:25112 |

- Lists show every row (Alaa, 1 Dec: no scroll cap in the design); the dialogs are full height. In code: max height with the list scrolling, header, filters and footer fixed.
- Result line: numbers `bodyStrong.xs text.primary`, the rest `body.xs text.secondary`, "·" `text.subtle`. Announce changes with `aria-live="polite"`.

### Component changes (1 Dec)

```tsx
<TextInput state="readOnly" value="3.5" label="Score" />   // Figma: state=readOnly (18 new variants)
// code: <input readOnly aria-readonly="true">, still focusable and copyable — not disabled
<LibraryItem layout="compact" avatar={<Avatar initials="YA" />} title="Yusuf Al-Hamdan"
  description="Senior Engineer · IT Infrastructure" meta="yusuf.alhamdan@example.com" />   // Figma: hasAvatar (exposed Avatar) + hasMeta / metaLabel
<ToggleSection checked={false} action={<Button>Add Goal</Button>} />   // action rendered disabled while off
```

- **TextInput `readOnly`** (Alaa, 1 Dec, option A): field `bg.surfaceSunken`, `border.input`, value `text.primary`, label `text.secondary`. For values the system sets (NOMA Score / Level). ChangeElementDialog value (NOMA source, all modes) now uses it instead of disabled.
- **LibraryItem compact** (all compact rows): title `bodyStrong.sm` (Medium 13), description `body.2xs text.secondary`, new meta line `body.2xs text.subtle`, new `hasAvatar` (Avatar initials solid md 36, after the checkbox; RTL: on the right, next to the checkbox). Person row = checkbox · avatar · name · role · department · email (reference order). The reference gives each person a different avatar colour; we use the one Avatar solid colour.
- **ToggleSection:** the header `action` is disabled whenever the section is off (`checked=false`) or `state=disabled` (Alaa, 1 Dec, option B). The button stays in place so the header does not jump.
- **Copy in RTL:** all new Arabic text is our translation (the reference has no Arabic); dates and counts use Arabic-Indic digits; scores, percentages and codes (M1, P1, G3, RACI) stay as they are.

### Open (1 Dec)

- Missions in Arabic (Alaa, 1 Dec, A): "الرسالة" / plural "الرسالات" everywhere. "المهام" was replaced in the builder, workshop and Wizard RTL cases ("عدد الرسالات").
- Strategy RecordForm TopBar (Alaa, 1 Dec, C): keeps the reference text "Admin Dashboard / Assessment Management System".
- Sidebar: decision postponed.

## 13. Strategy Details (1 Dec)

Scan, gaps and decisions: `claude/strategy-details-scan-2026-12-01.md`. Reference: Strategy file `4Rm6r41kta39TcqM43sXgK`. Decisions (Alaa, 1 Dec): cases in DetailTemplate (1 A) with the read-only Preview (2 A); G1–G10 A; G11 A; G12 A; G13 A; differences board: 1 A · 2 A · 3 A · 4 A · 5 B · 6 B · 7 A · 8 A. All cases exist in LTR and RTL.

### DetailTemplate — Strategy Details cases

```tsx
<DetailTemplate case="overview" | "overviewExpanded" | "overviewEditGoalsOpen" | "overviewEditProgramsOpen" | "performance" | "history"
  | "previewOverview" | "previewElements" | "previewPillar" | "previewGoal" | "previewInitiative" | "previewProject" />   // Figma: case × dir (set 915:5747)
```

| case | What is on the page | Strategy reference |
|---|---|---|
| `overview` | Header "Corporate Strategy 2026–2030" + statusRow · Tabs underline 6 (Strategy Overview) · "Strategic Transformation Campus" · Disclosure `tone=section` ×2 collapsed · StrategySummary · RoadmapChart · MetricCard tinted ×4 · GapCard compact (GAP / RECOMMENDATION ×4) · FormFooter meta only | 4516:48066 |
| `overviewExpanded` | Same, both Disclosures open: Goal · Pillar · Mission table; Program · Contribution Weight table | 4504:39508 |
| `overviewEditGoalsOpen` | Modal lg, overline "Edit Goals": section header + count + Add Goal; table Goal · Pillar · Mission · delete (IconButton dangerSubtle) | 4504:41493 |
| `overviewEditProgramsOpen` | Modal lg, overline "Edit Programs": Program (fill) · Contribution Weight 176 · Actions 248, end-aligned; editing row = TableCell input + "%" + Save / Cancel; other rows edit (brandSubtle) + delete (dangerSubtle) | 4924:50450 |
| `performance` | FilterBar labelled (Pillars · Status · Expand all) · ProgressTreeItem tree in a card · Enablers Performance block | 4167:55775 |
| `history` | Header + Export log · FilterBar (Search + Element · Actions · User · Date) · ActivityFeed card + "Load 20 more events" | 3947:5060 |
| `previewOverview` | builderOverview read-only: PageHeader badge "Read-Only" (eye) · Snapshot as DetailItems · sections without toggle / Add · tables without Actions · bar "Read-Only Preview" + Cancel · Create Strategy | 1645:15019 |
| `previewElements` | builderAspiration read-only: 7 element tabs (no Enablers) · no Add · no row actions · list / grid toggle | 1645:15521 |
| `previewPillar` · `previewGoal` | Numbered Panels with DetailItems, linked-element chips (Badge info), type chips (Badge accent), KPI / Enabler tables (TableCell entity + EntityTag, "+3" overflow Badge) · footer message "Read-only … preview" + "Back to Strategy" | 2159:42595 · 2159:42885 |
| `previewInitiative` | + Execution Details: DateRange · DetailItem rating ×2 · DetailItem score "4.6 / 5 · High" | 2159:43262 |
| `previewProject` | + Scope: ListCard tinted ×3 (success / error / accent) · Deliverables · Execution Details (3 ratings + score) · Financials (score style, no level) · Enablers | 2159:43621 |

- Bottom bar (Overview, Performance, History) = FormFooter bar `hasMeta`, `hasPrimaryAction` off: Last Data Refresh · Jun 12, 2026 · 2:45 PM, My Active Workload Badge "10 Projects".
- TopBar subtitle "Strategy Details & Performance" (previews: the strategy name). TopBar user stays Ahmed Hassan · Admin (difference 8 A). Sidebar `product="strategy"` (workspace switcher waits for the sidebar decision).
- Kept from the reference as written (Alaa, 1 Dec): Edit Programs count 20 / weights 15 % vs the page's 15 / 20 %; History third group "28 Aug 2026" without a day label; event counts larger than the rows shown. Fixed: "Approvals Tean" → "Approvals Team". Previews: TopBar "Admin Dashboard" replaced; the Programs table copied from Goals (test data) not copied; Aspiration headers "Goal / Pillar / Mission" kept as the builder's.

### New patterns

```tsx
<StrategySummary title vision currentLevel={{ label, value: "2.2 / 5" }} pillars={{ label, count: 5, chips }} futureLevel={{ label, value: "3.9 / 5" }} />
// Figma: set 1353:128; title, visionLabel, vision, currentLabel, currentValue, pillarsLabel, pillarsCount, futureLabel, futureValue (+Ar), pillarChips (slot), dir
<RoadmapChart title description years={[2026, 2027, 2028, 2029]}>
  <RoadmapGroup label="Strategic Goals" />
  <RoadmapRow bars={[{ label: "G1. 100% digital licensing by 2028", start, end, value: 58 }]} />
</RoadmapChart>
// Figma: set 1354:328; rows slot = RoadmapGroup (1354:7) + composed row frames
<ProgressTreeItem level="goal" | "initiative" | "project" isExpanded title codes meta description status value={62} />
// Figma: set 1355:209; level × isExpanded × dir; title, meta, description, value (+Ar), hasCodes, hasMeta, hasDescription, hasStatus, children (slot)
<ActivityFeed>{days.map(d => <DayGroup day date count>{d.events.map(e => <TimelineItem time title description actor />)}</DayGroup>)}</ActivityFeed>
// Figma: TimelineItem 1356:29 (time, title, description, actor + Ar, hasDescription, hasLineBefore, hasLineAfter), DayGroup 1356:52 (day, date + Ar, hasDay, count Badge)
<ListCard tone="default" | "success" | "error" | "accent" surface="card" | "tinted" title items />   // Figma: set 1386:1102
```

- **StrategySummary:** container `bg.surfaceSunken` `radius.lg`; banner `bg.brand` with divider `border.inverse`, overline + quote `heading.sm text.inverse`; levels row: current `bg.errorSubtle`, pillars `bg.surface` + dashed `border.accent` (count `heading.lg`, chips Badge subtle info), future `bg.successSubtle`. Vision = `<blockquote>`.
- **RoadmapChart:** year cells `bg.surfaceSunken` `radius.md`, last cell ends in an arrow; 3 year grid lines `border.subtle`; group headers `bg.brand`. Bars: height 32, arrow tip 11, track `bg.surfaceSunken` + outline `border.subtle`, progress `bg.primarySubtle` clipped to the arrow (mask), label + value `bodyStrong.sm text.primary` (6 B), label truncates. Bars inset `space.md`; x / width from dates. Several bars share a row when they don't overlap. RTL: x mirrored, arrow points left. A11y: list "label, start–end, value% complete".
- **ProgressTreeItem:** goal = card (collapsed `bg.surfaceSunken`, expanded `bg.surface` + `border.default` + start border `borderWidth.accent`), title `title.md`, codes Badge, "n initiatives"; initiative = `bg.primarySubtle` + start `border.info` `borderWidth.accent`, title `bodyStrong.lg text.onPrimarySubtle`; project = indented `space.xl`, surface `bg.surface` with start `border.subtle` `borderWidth.strong` + bottom 1, padding start `space.md`, status Badge. Values: goal `text.primary`, initiative and project `text.onPrimarySubtle` (3 A). ProgressBar sm 240. Tree = `role="tree"`, `aria-level`, `aria-expanded`.
- **ActivityFeed:** TimelineItem time `label.xs` (column 88), marker 40 `bg.infoSubtle` + dot `icon.info`, lines `border.default` 2 joining the markers (first row `hasLineBefore` off, last row of a day `hasLineAfter` off), title `title.xs`, description `body.md text.secondary`, actor `bodyStrong.md` (200, end-aligned), bottom `border.subtle`. DayGroup day `body.md text.secondary`, date `title.xs`, count Badge info. One `<ol>` per day, `<time datetime>`.
- **ListCard (G11 A):** card = `bg.surface` + `border.subtle`; tinted = `bg.{tone}Subtle` (default `bg.surfaceSunken`); title `title.xs`; items = BulletItem sm with the same tone. Title names the group (colour is not the only signal).

### New components

```tsx
<RatingDisplay value={4} max={5} showValue />                                  // Figma: set 1386:1859, value 0–5 × dir
<DateRange startLabel="Start" start="Apr 1, 2026" endLabel="End" end="Sep 30, 2027" duration="18 months" />   // Figma: set 1387:701
<DetailItem valueType="score" score="4.2" scoreMax="/ 5" level={<Badge tone="error">High</Badge>} />   // Figma: valueType=score, hasLevel
<DetailItem valueType="rating" label="Priority (1–5)" rating={<RatingDisplay value={5} />} />          // Figma: valueType=rating
```

- **RatingDisplay (G13 A):** 5 dots 12 (filled `bg.primary`, empty `border.default`, gap `space.2xs`) + "N / 5" `bodyStrong.sm`. `role="img"` with `aria-label="Priority 4 out of 5"`.
- **DateRange (G12 A):** start / end label (DetailItem label style) + date `bodyStrong.md`; line 2 `bg.primary` with end dots 10 (ring); duration Badge info centred on the line on a `bg.surface` backing (`hasDuration`). Read it as one text: "Start Apr 1, 2026 – End Sep 30, 2027 (18 months)".
- **DetailItem score:** `heading.sm` + max `body.sm text.secondary` + level Badge; Budget uses it without level. Scores keep Western digits.

### Component changes (1 Dec)

```tsx
<Disclosure tone="section" title count={20} action={<Button variant="secondary">Edit</Button>} expanded />   // Figma: tone=section, hasCount, hasAction
<MetricCard surface="tinted" tone="info" | "brand" | "accent" | "success" label value />                       // Figma: surface card | tinted
<GapCard layout="compact" tone="error" | "success" title="GAP">{bullets}</GapCard>                          // Figma: layout default | compact, tone
<BulletItem tone="default" | "success" | "error" | "accent" />
<ProgressBar value={60} />                                                                                    // Figma: value steps of 10
<FormFooter hasPrimaryAction={false} meta={…} />
```

- **Disclosure `section`:** chevron at the start, `title.md`, count Badge, secondary Edit md on the end; collapsed `bg.surfaceSunken`, expanded `bg.surface` + `border.default` + start border `borderWidth.accent`. The content slot was restored in the section variants (it had become a plain frame).
- **MetricCard tinted:** horizontal, `bg.{tone}Subtle`, label `bodyStrong.md text.secondary` fills, value `heading.md` in `text.infoStrong` / `text.brand` / `text.accent` / `text.success`; `radius.lg`. The reference blue maps to `brand` (navy) — decided 1 Dec (1 A).
- **GapCard compact (5 B):** heading `overline` in `text.error` (GAP) / `text.success` (RECOMMENDATION) + BulletItem sm list; card `bg.surface` + `border.subtle`, `radius.md`, padding `space.md`. Default GapCards are unchanged (`layout=default, tone=default`).
- **ProgressBar:** value variants every 10% (A). Code takes any value.
- **Token:** primitive `borderWidth/4` → semantic **`borderWidth/accent`** (`--nl-border-width-accent`, stroke only) for start accent bars (reference 5 px; we keep 4 — 7 A).

### RTL notes

- Codes stay Latin (G3, P1, M2, EN1, I1, PR3, RACI) and lead the label with a right-to-left mark (U+200F) so they sit on the right: "‏P3 · الابتكار الرقمي". In code: `dir="auto"` is not enough; set `dir="rtl"` on the cell or prefix the mark.
- Roadmap goal labels use the Arabic prefix "ه١." (matches the RoadmapChart RTL variant).
- Scores, percentages and weight inputs keep Western digits; dates, counts and durations use Arabic-Indic digits.
- Arabic copy is our translation (the reference has no Arabic); to review with the content owner.

### Open (1 Dec)

- Long roadmap labels truncate at 1728 (the reference is drawn at 2056 wide); full label in a tooltip in code.
- DateRange's backing assumes a `bg.surface` panel.

## 14. Strategy Dashboard (6 Dec)

Scan, gaps and decisions: `claude/analytics-dashboard-scan-2026-12-06.md`. Reference: Strategy file `4Rm6r41kta39TcqM43sXgK`, page "Strategy Details + Projects". Decisions (Alaa, 6 Dec): D1 A · D2 A (no new pattern, composed from existing parts) · D3 A · D4 A · D5 A · D6 A · D7 A. All cases exist in LTR and RTL.

### AnalyticsDashboardTemplate (new, page "AnalyticsDashboard")

```tsx
<AnalyticsDashboardTemplate case="overview" | "performance" | "timeline" | "budget" | "risks" />   // Figma: case × dir (set 1448:3437)
```

| case | What is on the page | Strategy reference |
|---|---|---|
| `overview` | 3 MetricCards · "Strategy health by pillar" (BarListItem sm, tone) \| "Goal performance distribution" (PieChart donut `palette=status` + CardMetaItem status legend), 7 : 5 · "Initiative status" / "Project status" (count `heading.sm text.onPrimarySubtle`, legend, stacked bar) · "Management alerts" (Panel + AlertItem ×3) · AIInsightsPanel | 4930:84482 |
| `performance` | 5 MetricCards · bar cards by pillar / goal / initiative / project (2 × 2) · tables "KPI performance" (KPI · Linked element · Baseline · Target · Actual · Variance · Status) and "Performance vs Target vs actual" | 4930:85120 |
| `timeline` | 5 project + 3 goal MetricCards · RoadmapChart `scale=quarter` (Q3 2026 – Q4 2027, 3 rows) · 4 "Delayed performance…" bar cards with descriptions | 4930:87120 |
| `budget` | 4 MetricCards · "Budget breakdown" (`title.lg`) · 4 bar cards with a Select sm "Actual Spent" in the Panel actions · table "Budget details" | 4930:85884 |
| `risks` | 4 MetricCards (Critical risks = tone warning) · 4 bar cards + full-width "Risk by KPI" · table "Projects · Top risks" (Severity Badge: Severe error, Major warning) | 4930:86505 |

- Shell as the Strategy Details cases: AppShell `product="strategy"`, PageHeader + statusRow, Tabs underline 6 (Dashboard selected), Tabs segmented `count=5` full width (Overview · Performance & KPIs · Timeline & Milestones · Budget & Costs · Risks & Issues), FormFooter bar meta only (Last Data Refresh · My Active Workload).
- Layout: body stack gap `space.lg`; metric rows equal widths; Panels in pairs (equal); tables full width. Number columns end-aligned (table rule; the reference start-aligns).
- **Status block (D2, composed, no component):** Panel compact → count text → CardMetaItem `type=status` legend (success / warning / error / info) → stacked bar: flex row, gap `space.2xs`, height 12, segments `flex-grow` = count, colours `bg.progressSuccess` / `bg.progressWarning` / `bg.progressError` / `bg.progress`, `radius.sm`. A11y: visually hidden list of the counts.
- Status colours on bars (D1): green = on track, amber = attention, red = delayed / high risk, cyan (`default`) = neutral. The product decides the thresholds; the reference colours are copied.
- The Select in budget cards switches the measure; only "Actual Spent" is shown in the reference (options to define).
- Reference data kept as written (flagged as test data): repeated KPI rows, every Timeline tile "82", P17 three times in "Budget by project", "Actual budget" = total, AI summary that contradicts the tiles. Fixed: typos ("wdigital", "30 Sip", double spaces), "Digital" as a Risk by KPI value → "–", UPPERCASE risk tile titles → sentence case (D7).

### New components and patterns

```tsx
<AlertItem tone="error" | "warning" | "info" title description hasDivider />          // Figma: set 1441:1903 (page AlertList), tone × dir
<AIInsightsPanel title summary insights={[…]} recommendations={[…]} />                 // Figma: set 1443:35, dir; hasSummary / hasInsights / hasRecommendations; slots insights, recommendations
```

- **AlertItem (D4):** start bar `borderWidth.accent` in `border.error` / `border.warning` / `border.info` (`radius.xs`), title `bodyStrong.md text.primary`, description `body.xs text.secondary` (Arabic `body.md`), padding-block `space.sm`, gap `space.sm`; `hasDivider` = `border.subtle` under the row (off on the last). Use inside Panel compact (title + description). A11y: `<ul>/<li>`; not `role="alert"` (static list); no actions inside.
- **AIInsightsPanel (D5):** `bg.unread`, 1px `border.infoSubtle`, `radius.lg`, padding / gap `space.lg`; title `title.lg text.onPrimarySubtle` (reference #15A3C7 fails AA); sections = heading `title.xs` + content (gap `space.xs`): summary `body.md`, insights = BulletItem, recommendations = BulletItem `type=numbered`. A11y: `<section aria-labelledby>`, label it as AI-generated, insights `<ul>`, recommendations `<ol>`; no buttons inside.

### Component changes (6 Dec)

```tsx
<BarListItem tone="default" | "success" | "warning" | "error" size="md" | "sm" label value />   // Figma: tone × size × dir (16)
<BulletItem type="bullet" | "numbered" number="1." text />                                       // Figma: type; number / numberAr
<PieChart type="donut" palette="series" | "status" />                                            // Figma: palette
<RoadmapChart scale="year" | "quarter" periods={[…]} />                                          // Figma: scale; period1–period6 (+Ar)
```

- **BarListItem:** `tone` passes to the ProgressBar fill (`bg.progressSuccess` / `Warning` / `Error`); `size="sm"` = 6px bar for dashboard cards. Existing instances = `tone=default, size=md`.
- **BulletItem:** height now hugs the text (was fixed 20, long text overlapped); `type=numbered` replaces the dot with `number` (`text.secondary`, Arabic-Indic in RTL: ١. ٢. ٣.). In code an `<ol>` with the marker from CSS is fine.
- **PieChart:** `palette=status` = success / warning / error / progress / progressTrack, for status splits only; `series` (chart.series order) for categories.
- **RoadmapChart:** `scale=quarter` = 6 period cells (the last ends in the arrow), grid lines between periods; groups optional (slot content). Figma properties `year1–year4` renamed `period1–period6` (instances keep their values). In code: periods are data, the canvas scrolls sideways when they don't fit.

### RTL notes

- Counts, dates and durations in Arabic-Indic digits (٨٢, ٢٨ مبادرة, ٣٠ يومًا, ١٥ سبتمبر ٢٠٢٦); percentages, scores, money ("14.8 مليون", "63.5 مليون درهم"), "99 نقطة" and codes (G04, P17, I02, G07-03) as written. Code-led labels start with U+200F.
- Roadmap: quarters run right to left, bars mirrored (arrow points left, fill from the right). Donut keeps its LTR drawing in Figma; the chart library handles direction.
- Arabic copy is our translation (the reference has no Arabic); to review with the content owner.

### Open (6 Dec)

- Status thresholds (which value is green / amber / red) are product rules; the reference colours are copied, and the Risk by Initiatives bars don't match their values in the reference.
- ProgressBar is 10% steps in Figma, so small risk values (2–7%) show as 10%; code takes any value.
- Budget measure Select options not defined in the reference.

## 15. Strategy Analysis (6–7 Dec)

Scan, gaps and decisions: `claude/strategy-analysis-scan-2026-12-06.md` (§6 S1–S18). Reference: Strategy file `4Rm6r41kta39TcqM43sXgK`, page "Strategy Analysis" (6949:34949). All cases exist in LTR and RTL.

### StrategyAnalysisTemplate (new, page "StrategyAnalysis")

```tsx
<StrategyAnalysisTemplate case="editionsList" | "editionsEmpty" | "editionsBackfill" | "editionsViewer"
  | "createDraft" | "createDraftUpToDate" | "createDraftExists"
  | "draft" | "draftGenerating" | "draftGoals" | "draftReady" | "draftInvalidated" | "editAnalysis" | "publish" | "regenerate"
  | "edition" | "editionGoal" | "editionOutside"
  | "exploreTimeline" | "exploreConsolidated" | "exploreGantt" | "exploreMatrix" | "exploreTable" | "exploreNoMatches"
  | "businessYear" />   // Figma: case × dir (set 1533:2097, 50 variants)
```

| case | What is on the page | Strategy reference |
|---|---|---|
| `editionsList` | PageHeader + Create draft · CoverageGrid (scope, totals, year rows of PeriodChips, error + warning Alerts, legend) · ButtonGroup filter · editions table (pinned draft row, Missing rows with "Missing since" caption, row actions) | 6949:36336 |
| `editionsEmpty` · `editionsBackfill` · `editionsViewer` | no edition published · Q2 missing between Q1 and Q3 · Nora Ali (viewer): no Create draft / Open draft | 6949:38901 · 39552 · 42840 |
| `createDraft` · `createDraftUpToDate` · `createDraftExists` | Modal md: ChoiceCard md (A period / Up to date) + year segmented + ChoiceCard compact period rows (status on the end) + info Alert · draft-exists dialog (Continue / Discard and create new) | 6949:36466 · 36499 · 36338 |
| `draft` … `draftInvalidated` | summary card (overline meta + "Draft · only you can see it", cut-off, counts) · Stepper horizontal 3 (stacked StepItems with descriptions) · Tabs In / Outside this period · ButtonGroup filter + Select · SplitLayout: AnalysisListItem list \| AnalysisDetail · FormFooter bar with message | 6949:36653, 36744, 37097, 37378, 37578 |
| `editAnalysis` · `publish` · `regenerate` | Modal md over the draft: Textareas with labelMeta · cut-off summary + divider + note · warning Alert + item | 6949:38769 · 38863 · 38825 |
| `edition` · `editionGoal` · `editionOutside` | published edition: summary card, Tabs underline Projects / Goals + segmented In / Outside, search + status filter, list \| AnalysisDetail readOnly (goal: related projects as bordered cards; outside P-09: closing panel + footnote) | 6949:41818 · 42198 · 41909 |
| `explore*` | PageHeader (Saved view Select, Save view, Copy link, Export) · FilterPanel · Tabs segmented full width with icons (rows-2 · git-commit-vertical · chart-gantt · grid-3x3 · list) · info Alert · result line · view: EditionTimeline / AnalysisCards + StatusTrend table / GanttChart / Matrix (MatrixCell) / Table (labeledText) / EmptyState | 6949:45313 · 45628 · 45884 · 46215 · 46416 · 48560 |
| `businessYear` | Product settings › Years card: calendar year (Always on), business year Toggle, Starts in April, Strategy Analysis row (On) + Edit, lock line | 6949:44232 |

- Users: Sara Ahmed · Strategy editor (TopBar and sidebar footer); Nora Ali · Strategy viewer in `editionsViewer`. Sidebar `product="strategy"`; the "My Workshops" count badge is off in these cases.
- About 100 more states and ~40 tooltips are documented only (template docs table, with reference links): list scenarios and roles, the other create-draft dialogs, 20 more draft states, add manually, validation errors, clear, discard, export, saved views, Matrix / Table side panels, presets.
- Test data kept: "Created 2 Oct" vs "20 Oct 2026" between draft cases; "· 111" in the Table group row.

### Toast (new, Alert page) — reverses the 12 Nov "Alert replaces Toast" decision; needs Mustafa's OK

```tsx
<Toast tone="default" | "progress" | "error" message action={{ label, onClick }} onDismiss />
// Figma: set 1502:776, tone × dir; message / messageAr, hasAction + action / actionAr, hasDismiss
```

- `bg.inverse`, `text.inverse` `body.md`, `radius.md`, padding `space.sm` / `space.md`, max width 480; bottom-start (bottom-right in RTL), newest on top. Auto-dismiss ~5 s, paused on hover / focus; progress stays until replaced; error stays until dismissed.
- `role="status"`; error `role="alert"`. One action at most.
- Use only for the result of the user's own action or a background task; never for blocking errors or anything the user still has to act on. Per-message table: scan doc §6 S15.

### New components (Analysis parts page)

```tsx
<PeriodChip status="published" | "due" | "missing" | "notRequired" | "notEnded" | "outside" label date hasDraft count? />   // set 1507:75
<StatusTrend>{statuses.map(s => <StatusTrendDot tone={s} />)}</StatusTrend>   // 1507:94 / 1507:83; tone success | warning | error | accent | neutral | info | empty
<MatrixCell tone state="default" | "faded" | "selected" label caption />    // 1507:203; tone adds "empty" (7 Dec): "—", no caption
<AnalysisListItem code title status performance source state="default" | "selected" isClosing links? />   // 1507:447
```

### New patterns

```tsx
<CoverageGrid scope totals rows onHide />                       // 1512:421
<AnalysisDetail mode="edit" | "readOnly" code title meta source summary gaps recommendations
  relatedProjects? isClosing? footnote? />                       // 1513:383; slots meta, source, gapsList, recommendationsList, relatedProjectsList
<AnalysisCard title counts summary gaps recommendations relatedProjects? />   // 1514:489
<EditionTimeline>{<EditionTimelineEntry type="published" | "notEnded" … />}</EditionTimeline>   // 1516:390 / 1516:135
<GanttChart editions axis lanes />                               // 1517:237 (rebuilt 7 Dec)
<FilterPanel isExpanded groups chips />  <FilterGroup icon title summary fields />   // 1520:678 / 1520:23
```

- **AnalysisDetail `isClosing` (7 Dec):** the analysis (summary, gaps, recommendations) sits in a box: `bg.warningSubtle`, 4 px start border `border.warning` (`borderWidth.accent`), `radius.md`, padding 16, 24 on the border side. `footnote` = `body.xs text.secondary` under it.
- **GanttChart:** label column 280 + track (scrolls sideways). Editions row (sunken 32): "EDITIONS Quarterly" + link chip per cut-off (arrow-up-right; arrow-up-left in RTL). Axis row (sunken 40): quarters, year lines `border.strong`, "Today" (`text.link`) and "Strategy ends …". Current quarter shaded `bg.info` 6%; today line 2 px `bg.info`; strategy end 2 px `bg.brand`; cut-off lines 1 px dashed `border.strong`. Goal lane tinted `bg.info` 8% with a 3 px start bar; project lanes indented (corner-down-right / -left icon). Segments 6 px: goal `bg.info`; projects `bg.progressSuccess` / `Warning` / `Error`, on hold `bg.accent`, not started `border.strong` 45%. Cut-off dots 12 with a 2 px surface ring. Grouped legend (Goals, Projects, Performance, Marks). **All x positions are computed from dates in code.** Give it a table alternative (the Table view).
- **FilterPanel (S9):** kept to match the reference. The better UX is the labelled FilterBar + "Filters" Drawer (26 Nov rule for more than 3 filters); use that for new screens.

### Component changes (6–7 Dec)

```tsx
<TableCell type="badge" captionTone="secondary" | "error" | "warning" />   // caption tone (badge cells)
<TableCell type="twoLine" hasBadge />                                     // Pinned badge next to the title
<TableCell type="button" />                                               // exposed Button neutral sm
<TableCell type="trend" />                                                // exposed StatusTrend (7 Dec)
<TableCell type="labeledText" caption="GAP" text="…" />                   // overline label + one line, ellipsis (7 Dec)
<ChoiceCard size="md" | "compact" hasStatus status />                     // compact: inline description + badge, trailing status
<TextInput hasLabelMeta labelMeta="· needed to publish · max 2,000" />    // also Textarea
<PageHeader hasControl tertiaryAction />                                  // Saved view Select (240) before the actions
<StepItem layout="stacked" description />                                 // stacked now shows the description (7 Dec)
<Tabs count={2 | 3} />                                                    // new 2- and 3-tab variants (7 Dec)
<TopBar user={{ name }} />                                                // avatar exposed; initials from the name
```

- TableHeaderCell stays 48 high; don't let it fill a hug row.
- ChoiceCard compact RTL order (fixed 7 Dec): control on the right, then label, description, badge; status at the far left.
- BulletItem: the source label (Manual / AI-generated / AI-edited) is part of the same text (two spaces, `body.xs text.subtle`), so it wraps with the line.

### RTL notes

- Counts, dates and durations in Arabic-Indic digits ("٣٠ سبتمبر ٢٠٢٦", "٥ من ٨"); percentages and scores as written (74%, 80); codes (P-01, G-02, v12) start with U+200F; "·" becomes "،" in Arabic; quarters "ر٣ ٢٠٢٦".
- Directional icons mirror (chevrons, indent arrow, "View Q2 2026 ←", external-link arrow → arrow-up-left). Stepper step 1 on the right.
- Arabic copy is our translation (the reference has no Arabic); to review with the content owner.

### Open (7 Dec)

- Toast reverses the 12 Nov decision: Mustafa to approve.
- Tooltip copy for coverage chips, timeline and Gantt dots: documented only.
- Business year Settings section is composed (no SettingsSection pattern yet; not needed for now).

## 16. Project workspace + My Projects update (7 Dec)

Scan, gaps and decisions: `claude/project-workspace-scan-2026-12-07.md` (§3 W1–W17, §6 decisions, §7 build). Reference: Strategy file `4Rm6r41kta39TcqM43sXgK`, page "Strategy Details + Projects". All cases exist in LTR and RTL. Product rules (who may edit what, what is auto-logged, how values are calculated) are not designed here.

### ProjectWorkspaceTemplate (new, page "ProjectWorkspace")

```tsx
<ProjectWorkspaceTemplate case="statusTab" | "budgetTab" | "kpisTab" | "commentsTab" | "information"
  | "statusDialogOpen" | "statusKpiMenuOpen" | "kpiHistoryOpen" | "commentsOpen"
  | "initiativeDetailsOpen" | "goalDetailsOpen" />   // Figma: case × dir (set 1631:7118, 22 variants)
```

| case | What is on the page | Strategy reference |
|---|---|---|
| all tabs | AppShell (Sidebar `product="strategyWorkspace"`, TopBar "My Work / Strategy Execution Workspace", L. Saeed · Responsible User) · PageHeader · 4 MetricCards (equal height) · Tabs underline (Performance & KPIs · Project Information) · Tabs segmented (Project Status · Budget & Costs · KPIs · Project Comments) · right rail: Update Reminders panel, Related Strategy Context (Card tinted initiative + Card goal, progress, links) | 4930:107209 |
| `statusTab` | Panel "Project Performance & Status" + 52%: TextInput readOnly + Button secondary "Edit" (W5) · status history ActivityItem `type="change"` | 4930:107209 |
| `budgetTab` | ValueEntryRow (readOnly + edit rows with AED addon, "Previous: …") · DetailItem `surface="highlight"` + note (Utilization, Variance) · "Save cost update" · history ActivityItem `change` + "Load older history" | 5016:114308 |
| `kpisTab` | KpiCard expanded: formula box, Baseline / Target, parameter ValueEntryRows, 3 MetricCards `surface="outline" hasHelp` (Tooltip `hasTitle`, placement bottom, beak on the help icon), KPI history, Composer · 2 collapsed KpiCards (one with overline) | 5016:115352 |
| `commentsTab` | ActivityItem comments + "Load older comments" + Composer | 5016:116300 |
| `information` | read-only Create Project record (previewProject content): numbered Panels, ListCards, DateRange, RatingDisplay, KPI and Enabler tables, Execution Team & Ownership, FormFooter Back to Projects · Request Change | 4930:108092 |
| `statusDialogOpen` · `statusKpiMenuOpen` | Modal md: Select, Risk configuration box (`bg.infoSubtle`, ChoiceCard radio md in 3 columns), TagInput + Menu, Textarea (required) | 4930:106188 · 5016:139140 |
| `kpiHistoryOpen` · `commentsOpen` | Modal: Select "All History", history / comment rows, Composer | 5016:137818 · 5016:138406 |
| `initiativeDetailsOpen` · `goalDetailsOpen` | Modal lg `hasOverline hasBadge` ("Read-only"): fields in a bordered card (DetailItem inline), RACI card with a title bar, no column dividers | 4930:109350 · 4930:109892 |

### New patterns

```tsx
<ValueEntryRow mode="edit" | "readOnly" label hint? value unit? previous? />   // 1623:52028
<Composer label? placeholder action note? onSubmit />                          // 1623:52085
<KpiCard overline? title meta value valueLabel expanded onToggle>{body}</KpiCard>   // 1623:52136
<ChangeLine label oldValue? newValue tone="default" | "muted" />               // 1622:724 (Activity & RACI page)
```

- **ValueEntryRow:** label (`bodyStrong.sm`) + hint (`body.sm text.secondary`, joined with " · ") · value (`bodyStrong.md`) or TextInput sm with a text addon · previous (`body.sm text.secondary`, end). Only the Responsible gets `mode="edit"`. `<label for>`; previous in `aria-describedby`.
- **Composer:** `bg.infoSubtle`, `radius.md`, padding `space.md`, gap `space.xs`: label (`label.md`), input + primary button, note (`body.xs text.secondary`). A `<form>`; button disabled while empty.
- **KpiCard:** `bg.surface`, `border.subtle`, `radius.md`, padding `space.lg`. Header is a `<button aria-expanded aria-controls>`: overline (`body.xs text.link`), title (`title.sm`), meta (`body.xs text.secondary`), value (`title.md text.link`) + label, chevron.
- **ChangeLine:** label and old value `body.md text.primary`, arrow, new value `bodyStrong.md`; `tone="muted"` = all `text.secondary`, no emphasis (derived values). Arrow is `aria-hidden`; read "changed from X to Y". In a history row, lines are grouped as the reference: Actual Spent • Forecast Cost / Estimated Budget • Allocated Budget / Actual Budget / Utilization • Variance (muted); separator "•" `text.secondary`.

### Component changes (7 Dec)

```tsx
<MetricCard hasProgress progress={52} />                       // ProgressBar sm under the value
<MetricCard surface="outline" hasHelp help="…" />              // border.info, no fill; help icon opens a Tooltip
<ActivityItem type="change" badge meta>{changes}</ActivityItem> // changes slot of ChangeLines
<DetailItem surface="highlight" note noteTone />               // bg.infoSubtle + border.info, end note
<DetailItem valueType="textBadge" value badge />               // value followed by a Badge ("24 months" + "Auto-calculated")
<Card surface="tinted" />                                      // bg.infoSubtle (related initiative)
<Modal hasBadge badge="Read-only" />                           // Badge before the close button; header stays plain
<Tooltip title="KPI Performance" />                            // title line above the text
<TextInput addonText="AED" />                                  // text addon instead of the icon
<TableCell type="text" />                                      // text now fills the cell and wraps
```

### My Projects list update (W14)

- `ListTemplate case="myProjects"` (LTR + RTL) now follows the newer frame 7483:2233: Sidebar `product="strategyWorkspace"` (workspace switcher, Main Menu, Workshops, My Projects selected, Configurations), TopBar "My Work / Strategy Execution Workspace", user L. Saeed · Responsible User. Table, filters and page header were already the same.
- Kept on purpose: DS Pagination (current page + "…"; the reference shows "1 2 3" with no current page); "I3 · Public Awareness" (the reference has a stray "G").

### RTL notes

- Counts, dates and durations in Arabic-Indic digits ("١٢ يونيو ٢٠٢٦", "٧ أشهر"); money, percentages and scores Latin ("450,000 درهم", "63.9%"); codes start with U+200F ("‏KPI، …", "‏G3 …"); "·" becomes "،".
- History lines in RTL don't wrap: one frame per line. Overlays (modal, menu, tooltip) are mirrored.
- Arabic copy is our translation; to review with the content owner.

### Test data and flags

- Header "Project 6 — Policy Update" vs the Information record "Unified Beneficiary Portal"; Execution Details Start Sep 30, 2027 after End Apr 1, 2026; repeated history rows and timestamps. Kept as the reference.
- Comments composer label "Regular KPI update" (copied from the KPI composer in the reference). Tooltip titles replace the placeholder "Tooltip title".
- Not matched to the reference (DS decisions): uppercase labels and badges, tinted modal header, regular-weight RACI header cells, brand-coloured popup overline, medium-weight badge text.

## 17. Strategy Dashboard — Option E rebuild + feedback round 1 (7–8 Dec)

Replaces §14 for the dashboard. Reference: Strategy file `4Rm6r41kta39TcqM43sXgK`, Option E screens 7144:21893 (Overview) · 7144:21894 (Performance & KPIs) · 7144:21895 (Timeline & Milestones) · 7144:21896 (Budget & Costs) · 7144:21897 (Risks & Issues). Scan: `claude/dashboard-option-e-scan-2026-12-08.md`. Set 1448:3437, docs 1464:5866; 5 cases × LTR / RTL.

### AnalyticsDashboardTemplate (rebuilt)

```tsx
<AnalyticsDashboardTemplate case="overview" | "performance" | "timeline" | "budget" | "risks" />   // Figma: case × dir
```

| case | What is on the page |
|---|---|
| `overview` | 3 summary Panels (overall health, pillars performance, budget utilization) · Strategy health by pillar (BarChart `palette=status`, threshold 70%, **status Tabs with counts**: On track 5 · At risk 2 · Off track 1) · Goal performance distribution (PieChart donut + StatusLegendItem inline) · Initiative / Project status (StatusBar + StatusLegendItem stacked) · Management alerts table · AIInsightsPanel |
| `performance` | KPI summary: Strategy performance + Improvement progress (Panel, value + meter, 392 wide) · KPI status donut (560) · Data freshness (SummaryPanel, 392) · Performance by pillar (RadarChart `axes=8`, 770 × 460, centred) · Performance by goal (ScoreCard) · by initiative (table) · by project (ProjectPerformanceCard + Pagination) · KPI performance table · Performance vs Target vs Actual (ComparisonBarChart, 10 rows) + AIInsightsPanel |
| `timeline` | Project / Goal schedule status (StatusBar + legend) · Transformation roadmap (GanttChart `layout=roadmap`, 14 rows: 6 initiatives, 8 projects) · Delayed performance by pillar / goal / initiative (BarListItem plan marker + delta) · Delayed projects table · AIInsightsPanel |
| `budget` | Budget position (4 stats, StatusBar + legend in chart series colours) · Spend vs results · Budget details (8 pillars, utilization ProgressBar, Pillar / Goal / Initiative / Project tabs) · AIInsightsPanel |
| `risks` | Open risks (4 stats, severity StatusBar + legend) · Mitigation status · Risk breakdown heatmap (HeatmapCell + Tooltip list) · Projects · Top risks table · AIInsightsPanel |

- Shell: AppShell `product="strategyWorkspace"`, TopBar and sidebar user **Morhaf Alwassouf · Blueprint Super Admin** (AR "مرهف الوسوف" · "المسؤول الأعلى للنظام", initials "MA" / "مو"), PageHeader + statusRow, package Alert, Tabs underline (Dashboard) + Tabs segmented 5, last data refresh line.
- KPI summary card (Performance): Panel comfortable; header = title, description, status Badge in actions; content row = value `display.md text.primary` + meter (caption `body.md text.secondary` over ProgressBar md), gap `space.lg`, the meter fills.
- Text styles from the reference: stat values `heading.sm text.primary`; stat labels and captions `body.md text.secondary`; Panel titles `title.md`; legend label `body.md text.secondary`, legend value `body.md text.primary` with count and percent in one string ("4 · 9%", RTL "٤ ، 9%").
- Budget position colours: Spent `chart.series.1` · Released, not spent `chart.series.2` · Allocated, not released `chart.series.3` · Unallocated `bg.progressTrack`; the legend dots use the same tokens.
- Number columns end-aligned. Test data in the reference kept as written.

### New components (7–8 Dec)

```tsx
<BarChartColumn value label hasValue />                                // inside BarChart (palette series | status, hasThreshold, thresholdLabel)
<RadarLabel tone="success" | "warning" | "error" | "neutral" label value hasValue />
<ComparisonBarChart>{rows}</ComparisonBarChart>
<ComparisonBarRow title caption variance varianceTone="error" | "success" | "neutral" hasActual />
<HeatmapCell severity intensity="low" | "medium" | "high" count isSelected />
<TooltipListItem label />                                              // Tooltip hasList
<ProjectPerformanceCard title status parent planned actual achievement achievementTone />
<SummaryPanel title description value hasBadge visual footer />
<GanttRow rowType="initiative" | "project" status isExpanded title caption progress />
<StatusLegendItem tone layout="inline" | "stacked" label value percent hasValue hasPercent />
<StatusBar><StatusBarSegment tone value /></StatusBar>
```

- Each has a docs frame in Figma (Data display page, Tooltip, Card, SummaryPanel and GanttChart pages).
- **Chart geometry is computed from values in code.** In Figma lengths are set with padding: BarChartColumn bar area padding-top = 240 − 240 × value / 100; ComparisonBarRow end padding = 396 × (1 − value / 100); GanttRow track padding-start = 16 + startQuarter × 43.2, padding-end = 864 − (endQuarter + 1) × 43.2 (20 quarters, 2023 Q1 – 2027 Q4), fill = progress share; RTL swaps the sides.
- Status thresholds used for tones (product to confirm): ≥ 70% success, 50–69% warning, < 50% error.

### Component changes (7–8 Dec)

```tsx
<RadarChart axes={5 | 8} />                   // Figma: axes=5|8 × dir; axes=8 = 770 × 460, scale labels 25–100%, toned RadarLabels
<StatusBarSegment tone="series1" | "series2" | "series3" />   // + StatusLegendItem; chart.series.1–3
<StatusLegendItem layout="inline" />          // label fills the row so values align at the end
<AIInsightsPanel insights={[…]} recommendations={[…]} />      // plain paragraphs, no bullets or numbers
<BarListItem hasPlanMarker caption hasDelta delta />
<Tooltip hasText hasList>{items}</Tooltip>
<GanttChart layout="editions" | "roadmap" />
```

- **AIInsightsPanel (replaces the 6 Dec spec):** Summary, Insights and Recommendations each hold paragraphs (`body.md text.primary`, 16 between paragraphs). In code render `<p>` per item; insights and recommendations are no longer `<ul>` / `<ol>`. Horizontal layout: three columns with Dividers between them.
- RadarChart fill is its own layer (`series1Fill`, 10% opacity) under the stroke (`series1`).

### RTL notes

- Counts and dates in Arabic-Indic digits; money, percentages and scores Latin ("16.2 مليون دولار ، 58%"); codes start with U+200F; "·" becomes "،".
- Gantt quarters and bars mirror; radar axes run counter-clockwise from the top; status bars and legends start on the right.

### Open (8 Dec)

- Status thresholds and heatmap intensity bands are product rules.
- Pending Mustafa (sign-off list items 18–22, FigJam section 9): AI insights as paragraphs (reverses the 6 Dec lists), the Option E component set, the 5-level severity scale, the dashboard sidebar (`strategyWorkspace`, open with the navigation question), and RadarChart publishing — its label layers were replaced, so label text overrides in files that already use RadarChart reset on update.
- Next (not decided, no API yet): Strategy Campus (`claude/strategy-campus-scan-2026-12-08.md`) and Strategy House (`claude/strategy-house-scan-2026-12-08.md`); gaps are on the Playground for comparison.
- "Budget utilization" sits on the Overview (as the reference); the Performance tab has none.
- Arabic copy is our translation; to review with the content owner.


### Update 8 Dec (evening) — Arabic and missing rows

- RTL Arabic wording now follows the reference AR frames (Option E, 7135:73137 … 7135:80473). Our digit rule stays until Mustafa answers (questions #23). Details: `claude/ar-reference-comparison-2026-12-08.md`.
- Performance: Performance by goal 10 goals (5 rows of 2) · by initiative 9 rows · by project 10 ProjectPerformanceCards (wrap, 5 per row, card width 256, row gap 16) · KPI performance 10 rows. AI panel action label "Generate AI insights" / "توليد رؤى بالذكاء الاصطناعي" on this tab (other tabs keep "Regenerate").
- ProjectPerformanceCard achievement label AR: "نسبة التحقيق".
- Timeline: roadmap footer = caption "Showing 6 of 20 initiatives, sorted by schedule risk" (`body.sm text.secondary`) + View full roadmap, space-between.

## 18. Strategy Campus + Strategy House — new parts (8 Dec)

Scans and decisions: `claude/strategy-campus-scan-2026-12-08.md` (C1–C9), `claude/strategy-house-scan-2026-12-08.md` (H1–H6). Drafts approved by Alaa on 8 Dec (Playground 1735:587). Templates (StrategyCampusTemplate, the StrategyHouse block) come next. All parts exist in LTR and RTL.

### New

```tsx
<VisionRoof overline="Strategy vision" vision period="2023 → 2027" counts="8 pillars · 32 goals · 20 initiatives · 40 projects" />  // page VisionRoof; Figma: dir; hasOverline, hasMeta
<MaturityStateCard side="current" | "target" label level levelIndex={2} levelCount={5} />                                       // Data display; levelSteps = SegmentedProgress count=5
<PillarWheel value="72%" label="Pillar health" pillars={[{ label, value, status }]} />                                            // Data display; points = PillarWheelPoint (tone × side × dir)
<GoalColumn goals={[…]} />                                                                                                         // page StrategyHouse; goals slot of GoalCell
<LevelLabel icon={<Target />} label="Goals" />                                                                                     // page StrategyHouse
```

- **VisionRoof:** triangle `bg.brand` (CSS clip-path or SVG, `aria-hidden`), content centred and anchored 24 above the base: overline `label.sm`, vision `heading.sm` (max 560), period `title.sm`, counts `body.sm`, all `text.inverse`. Campus 1392 × 280; Strategy House 1488 × 200 with overline and meta off. The vision is a `<blockquote>` or heading.
- **MaturityStateCard:** current `bg.infoSubtle` + level `heading.md text.infoStrong` + steps `bg.progress`; target `bg.successSubtle` + `text.success` + `bg.progressSuccess`; label `body.md text.secondary`; padding `space.lg`, `radius.md`; fills its column, content centred vertically. Show both cards and say the gap in words.
- **PillarWheel:** ring 320 `bg.surfaceSunken`; points start at −67.5° and step 45° clockwise (counter-clockwise in RTL), 4–8 pillars, positions computed in code. Point = dot 64 in `bg.progressSuccess / Warning / Error` with a 3 px `bg.surface` ring, value `label.md` (`text.onPrimary`; `text.primary` on warning for contrast), label `body.md` (max 140) on the outer side. Hub 132 `bg.surface`: value `heading.sm` + label `body.sm text.secondary`. Needle `bg.brand` (decorative). A11y: render a list of pillars with value and status; the drawing is `aria-hidden`.
- **GoalColumn:** capital and base 8 high `bg.brand` (160, the pillar tile width); goals 144 wide `bg.surface`, GoalCell `body.xs text.primary` centred, padding `space.sm`, 1 px `border.subtle` between cells. Columns in a row stretch to the tallest (grid `align-items: stretch`). `<ul>` per pillar.
- **LevelLabel:** FeaturedIcon brand (icon per level: eye, flag, landmark, target, rocket, wrench, heart) + `bodyStrong.md` + 1 px `border.default` leader that runs to 8 px before its tier (Vision: to the roof base + 48).

### Changed

```tsx
<SegmentedProgress steps={5} tone="default" | "success" value={40} />   // Figma: count=5|10, tone=default|success
<GanttRow barStyle="labelled" status title meta="2 projects" progress />  // Figma: barStyle=default|labelled; meta / metaAr, hasMeta
```

- **SegmentedProgress `count=5`:** 6 high, gap `space.2xs`, `radius.full`; values by 20. `tone=success` uses `bg.progressSuccess`. `count=10` unchanged.
- **GanttRow `barStyle=labelled`** (Campus timeline): no label / progress columns; bar 36 in `bg.{status}Subtle` (completed: `bg.infoSubtle`), `radius.sm`; title `bodyStrong.sm` (one line, ellipsis), meta `body.sm text.secondary`, value `title.xs text.{status}`; 4 px progress line at the bottom in `bg.progress{Status}`. x / width from dates as the default rows.
- **No change needed:** Today chip (C7) — GanttChart `layout=roadmap` already has it; badges beside the title (C8) — PageHeader `statusRow` already sits on the title row.
- Lane headers (C6) use the existing RoadmapGroup strip. House tier bands and initiative categories (H2, H4) are composed in the block from tokens, not components.

### StrategyCampusTemplate (8 Dec, page "StrategyCampus", set 1751:4664)

```tsx
<StrategyCampusTemplate case="default" />   // Figma: case × dir (2 variants)
```

| Block | Built from |
|---|---|
| Shell | AppShell `product="strategy"` (C1 C), TopBar "Strategy Campus / NuLyne Strategy Management", user Morhaf Alwassouf · Blueprint Super Admin |
| pageHeader | PageHeader default + statusRow (Active success, Department Strategy accent) + Package history (outline) |
| visionRoof | VisionRoof 1392 × 280 |
| assessmentResult | Panel comfortable + Badge warning "2 levels to the target"; MaturityStateCard current · PillarWheel · MaturityStateCard target |
| strategyTimeline | Panel comfortable + legend (StatusLegendItem inline ×3). Axis: 5 years × 4 quarters over the content width; dashed year lines, today line `bg.brand` + Today chip. Lanes: LaneHeader (8 Dec, replaces the RoadmapGroup strip) + GanttRow `barStyle=labelled` (8 goals, 10 initiatives with "n projects"); Performance: StatCard ×5 with FeaturedIcon gauge; Gaps: goal list Card (selected row `bg.unread` + 2 px `border.info` on the start edge) + goal detail Card (Summary box, Gap / Recommendation Alerts without title, Previous / Next goal); footer caption + "View full roadmap" |

- Timeline geometry is data: x and width from start / end quarter over the axis width; progress line from the value. In RTL the axis, bars and lines mirror (2023 on the right) and directional icons flip.
- Reference data kept as written (flag): 2027 "79%" achieved before the year starts; 74% shown amber; 2026 72% with an error icon; lane counts vs the vision counts.

### LaneHeader (8 Dec, new — GanttChart page)

```tsx
<LaneHeader icon={<Goal />} title="Strategic goals" meta="8 of 32 goals" href="/goals" />   // Figma: dir; title, meta (+Ar), hasMeta, hasLink; icon exposed
```

- `bg.infoSubtle`, `radius.md`, padding `space.2xsPlus` / `space.sm`, gap `space.sm`; FeaturedIcon info; title `title.sm text.info` (fills); meta `body.md text.info`; arrow 20 `icon.info` (arrow-left in RTL). Replaces the navy RoadmapGroup strip on Campus (Alaa: match the reference). Gap / Recommendation heading icons use `icon.warning` / `icon.success`.

### StrategyHouse (8 Dec, new — page StrategyHouse, set 1756:703)

```tsx
<StrategyHouse vision missions pillars={[{ name, goals }]} initiativeCategories={[{ name, icon, initiatives }]} enablers values showLevelLabels />   // Figma: dir
```

- Width 1632 (8 Dec, as the reference; was 1392): level labels as a full-width overlay, temple 1488 with 144 start padding (roof 1488 · missions 1456 · pillars 1424 · goals 1392 · initiatives 1424 · enablers 1456 · values 1488). Tiers (gap `space.xs`): VisionRoof (no overline / meta, 200 high) · missions band (`bg.brandSubtle`, tiles `bg.surface` + `border.default`, `body.md`) · pillars (`bg.brand` tiles, `bodyStrong.sm text.onPrimary`) · GoalColumn per pillar (same columns as the pillars, all as tall as the tallest) · initiatives by category (icon + `bodyStrong.sm`, `body.xs` tiles with side padding `space.xs`, 3 + 2 per row, `border.default` dividers) · enablers (as missions) · values (`bg.brand` band, `bg.brandHover` tiles). Each tier is 32 narrower towards the goals, as the reference.
- GoalColumn change: goals stack from the top, the base is pinned to the bottom and the shaft background stretches, so columns can share the tallest height in a grid (`align-items: stretch`).
- Names only (no status). RTL mirrors every tier; Arabic copy from the reference AR frame. In code: a `<section>` per tier with a heading; pillar → goals as nested lists.

### StrategyHouseTemplate (8 Dec, page "StrategyHouse (template)", set 1759:5591)

```tsx
<StrategyHouseTemplate case="default" />   // Figma: case × dir
```

- Own page (Alaa, 8 Dec). No app shell, as the reference: page background `bg/page`, padding `space/2xl`, gap `space/lg`. Content: PageHeader "Strategy house" + "Department Strategy — HR Department · Version 3.2" (no badges or actions), then the StrategyHouse block.

### Open (8 Dec)

- C5 may move to a StrategyTimeline pattern after comparing the built timeline with the reference.
- Arabic maturity level names ("باني", "رائد") and the vision overline are our translation.


## 19. Library check fixes (9 Dec)

Details: `claude/library-check-2026-12-08.md` §7–§8.

- **No visual change.** Spacing and radius that were raw numbers are now bound to the semantic token of the same value. This covers 26 components and all template slot content. In code, use the token, not the number.
- **No visual change.** Primitive `radius/full` → semantic `radius/full` in SegmentedProgress, TimelineItem, StatusBar, MaturityStateCard and PillarWheelPoint.
- **HeatmapCell:** radius → `radius.md` (8, was 6).
- **AuthLayout:** panel padding → `space.lg` (24, was `size/20` = 20).
- **CircularProgress `size="md"`:** the label now follows `hasLabel`, like sm and lg.
- **Templates, rounded to the nearest token:**

  | Template | Element | Before | After |
  |---|---|---|---|
  | Builder | empty-state padding block | 96 | `space.3xl` (64) |
  | List | step indent | 44 | `space.2xl` (48) |
  | Library | content bottom | 60 | `space.3xl` (64) |
  | Strategy Analysis | badge padding | 18 | `space.md` (16) |

- **Still primitives (proposal pending):** the MenuItem dot (`size/8`) and the ChartLegendItem swatch (`size/10`).

### 19.1 Proposed fixes A–D, F (9 Dec; E kept as is)

- **New semantic tokens `bg/category/1`–`11`** (Light / Dark). These are categorical identity fills, not statuses; CSS `var(--nl-bg-category-N)`, scopes fill + stroke. The component tokens now alias them, so the Light values don't change:

  | Token | Uses | Light | Dark |
  |---|---|---|---|
  | 1 | entityTag/pillar · notificationItem/iconBg/info · notificationItem/unreadDot | secondary/600 | same |
  | 2 | notificationItem/iconBg/accent | purple/500 | same |
  | 3 | entityTag/initiative · treeNodeIcon/dimension | purple/600 | same |
  | 4 | notificationItem/iconBg/success | green/500 | same |
  | 5 | entityTag/goal · notificationItem/iconBg/warning | amber/600 | same |
  | 6 | notificationItem/iconBg/error | red/600 | same |
  | 7 | entityTag/mission | indigo/600 | same |
  | 8 | entityTag/project | green/700 | same |
  | 9 | entityTag/enabler | primary/500 | **primary/400** |
  | 10 | entityTag/aspiration | primary/900 | **primary/500** |
  | 11 | entityTag/value | gray/700 | **gray/500** |

  The white letter / icon stays readable in both modes.
- **New component tokens:**
  - `menuItem/dotSize` = 8 (`--nl-menu-item-dot-size`): MenuItem status dot.
  - `chartLegendItem/swatchSize` = 10 (`--nl-chart-legend-item-swatch-size`): legend swatch.
- **Renamed props** (update the code to match):

  | Component | Old prop | New prop |
  |---|---|---|
  | Sidebar | `collapsed` | `isCollapsed` |
  | SidebarItem | `collapsed` | `isCollapsed` |
  | NotificationItem | `type` | `tone` |
  | ConfirmDialog | `intent` | `tone` |
  | CardDivider | `style` | `variant` |

  `checked` stays on Checkbox, Radio, Toggle and ToggleSection. These are form controls, it's the HTML / React name, and Checkbox has three states.
- **StatRow `count={6}`:** 6-column grid, span 2 each. This is for the Detail workshop stats, which today use 3 + 3.
- **LineChart `dir`:** `rtl` puts the y axis on the end side and the first category on the right. The chart library mirrors this in code.
- **Flag set:** unchanged.

### 19.2 CardGrid slot (9 Dec)

- **CardGrid:** the fixed `card1…cardN` cards are replaced by a slot, `cards` (`children` in code).
  - It wraps.
  - Columns stay `columns={2|3}`; in code it's still `grid-template-columns: repeat(12, 1fr)`, with span 6 / 4.
  - The gap is `space.lg`. Inside a Panel it's `space.md`.
  - Any number of cards, one card type per grid.
  - All 47 existing uses keep their cards (Dashboard, Library, TakeAssessment, docs).
- **Detail workshop cases** (`workshopDraft`, `workshopInProgress`, `workshopCompleted`): Strategic Scope is now `<CardGrid columns={2} hasPagination={false}>` with 6 StatCards `tone="info"` and gap `space.md`. It was 3 hand-built rows; it looks the same and matches the reference's 2 × 3 layout.

### 19.3 CSS name fixes (9 Dec, library check run 5)

No visual change. The output names change, so update any reference to the old ones:

| Token | Old | New |
|---|---|---|
| Primitive `radius/full` | `--nl-radius-full` (collided with the semantic) | `--nl-radius-full-primitive` (semantic `radius/full` keeps `--nl-radius-full`) |
| `color/black/a20` | `--nl-black-a20` | `--nl-color-black-a20` |
| `color/black/a50` | `--nl-black-a50` | `--nl-color-black-a50` |
| `color/secondary/25` | `--nl-secondary-25` | `--nl-color-secondary-25` |
| `color/purple/500` | `--nl-purple-500` | `--nl-color-purple-500` |
| `color/purple/600` | `--nl-purple-600` | `--nl-color-purple-600` |
| `menuItem/iconSize/md` | `--nl-menu-item-icon-size` | `--nl-menu-item-icon-size-md` |
| `menuItem/minHeight/md` | `--nl-menu-item-min-height` | `--nl-menu-item-min-height-md` |

Border widths in components now come from `borderWidth.default` (1), `borderWidth.strong` (2) and `borderWidth.accent` (4). Use the tokens in code.

### 19.4 Renamed values and new size tokens (9 Dec, library check run 5, B + C)

**New component tokens:**
- `fileItem/actionSize` = 16 (`--nl-file-item-action-size`).
- `alert/dismissSize` = 16 (`--nl-alert-dismiss-size`).

These replace the primitive `size/16` on the FileItem action icon and the Alert dismiss icon.

**Renamed values** (update props in code; existing instances keep their choice):

| Component | Prop | Old | New |
|---|---|---|---|
| Button | `variant` | `danger` | `error` |
| Button | `variant` | `dangerOutline` | `errorOutline` |
| IconButton | `variant` | `dangerSubtle` | `errorSubtle` |
| MenuItem | `type` | `destructive` | `error` |
| ConfirmDialog | `tone` | `destructive` | `error` |
| ConfirmDialog | `tone` | `default` | `neutral` |
| ProgressBar, SegmentedProgress, CircularProgress, BulletItem, GapCard, MetricCard, BarListItem, ChangeLine, Toast, ListCard, ScoreCard | `tone` | `default` | `neutral` |
| GroupedListGroup | `state` | `expanded` \| `collapsed` | `isExpanded` = `true` \| `false` |

`state="default"`, `surface="default"`, `layout="default"` and similar don't change: they are not the colour / meaning base.

Exception: Link keeps `variant="neutral" | "default"`. Both values exist, so `default` can't become `neutral`; this needs a name for the brand link (e.g. `brand`).
