---
# GENERATED from Figma by scripts/figma-docs-to-md.mjs — do not edit. Edit the Figma docs container instead.
figma: {"file":"RngKUPOsHTpz8bVBrAzQ7M","container":"90:155","name":"Select · docs","page":"Select","url":"https://www.figma.com/design/RngKUPOsHTpz8bVBrAzQ7M/?node-id=90-155"}
covers: [{"set":"Select","id":"88:364"},{"set":"MenuItem","id":"89:322","section":"MenuItem · covered here"},{"set":"Menu","id":"89:399","section":"Menu · covered here"}]
status: "stable"
exported: "2026-12-21"
source-hash: "sha256:0ec42ea11daef30c"
body-hash: "sha256:4fd7d1654a80fc09"
lint: []
---
## Overview

Select · Menu · MenuItem

Select picks one or several options from a list. Rebuilt from the old kit "Dropdown Input" + "_DropdownListItem" and the Insights selects and menus.

Select = the TextInput field with chevron-down (the old kit Dropdown also reuses Input), so tokens, sizes (sm 32 · md 36 · lg 40) and states match TextInput: default · focus (open) · filled · error · disabled. Insights uses lg.

Menu = the dropdown panel, as the Insights filter menu: bg.surface, border.subtle, radius.md, elevation/1. Sections divided by border.subtle: header (search = TextInput default type with clear) · actions (multi only: Select all / Clear) · list. selection: single · multi. Max height about 320, then the list scrolls.

MenuItem = one option. size sm for select / filter lists (Insights 12 Medium, now 14; min 32, radius.sm) · size md for action menus (old kit: 16 Medium, min 40, radius.md). type default (optional icon) · dot; isCheckbox for multi-select; states default · hover · selected · disabled. 22 Nov: rows are full width (no inset radius), padding space.sm; single-select selected row = bg.unread + 2px border.info on the start edge + label text.onPrimarySubtle + check (icon.link), as Insights and TreeItem. Checkbox lists keep the checkbox only. Optional leadingText (e.g. language code EN) before the label; Menu hasTitle adds a header (“Select Language”, bodyStrong.xs text.secondary, divider).

Rules: use Select for 5+ options (Radio for 2–4) · add the search header when the list has more than ~10 options · multi-select adds Select all / Clear · single select closes on pick and shows the value; multi-select stays open and shows "3 selected" · selected = check + text.link, never colour alone · keyboard: ↑ ↓ to move, Enter to pick, Esc to close, type to jump.

## Changes from the reference

| Area | Reference | NuLyne v1 | Why |
|---|---|---|---|
| Field | Old kit reuses Input; Insights 40px, border #D9D9D9, radius 5, text 12 | TextInput field: border.input, radius.sm, body.md 14, sizes sm/md/lg | Same component as TextInput so forms line up; border for AA (approved). |
| Field value colour | Insights cyan #069ABD | text.primary | Matches TextInput; cyan is kept for links and the selected item in the list. |
| Menu border | #E2E8F0 (old kit) / #F0F0F0 (Insights) | border.subtle #D9D9D9 | One token: follows border.subtle (gray/150, #D9D9D9) by decision 16 Dec. |
| Menu shadow | old kit 2-layer; Insights y4 blur 4 at 5% | elevation/1 | Insights is the live product; elevation/1 is the nearest light shadow. |
| Item text | Old kit 16 Medium #475569; Insights lists 12 Medium #4D4D4D (34px rows) | size sm: bodyStrong.xs 14, min 32 · size md: bodyStrong.lg 16, min 40 | Insights lists → sm (34 → 32 token); old kit / action menus → md. 14 in both languages (16 Dec). |
| Search | Old kit: grey search row with filter icon; Insights: a real Input (grey icon box, clear x) in a header | TextInput (default type) in the Menu header, padding space.sm, divider | Follows Insights; the MenuItem search type was removed. |
| Trailing text | #94A3B8 14 | text.secondary #666666, body.md 14 | WCAG AA (2.6 → 5.7:1). |
| Selected item | not in the old kit; Insights shows it in cyan | text.link + check icon (multi: checked checkbox) | Needed for single select; check so it is not colour alone. |
| Disabled item | — | text.disabled / icon.disabled | Added: some options are unavailable by role. |
| Description line | Insights menus (12px) | body.xs, text.secondary | From Insights. |
| Multi-select value | — | "3 selected" text | Added; chips wait for a Tag component. |
| Arabic / RTL | — | dir=rtl variants for all three | Added for Arabic support. |
| Select all / Clear | Insights multi-select menus | Button secondary sm + Button neutral sm | "Clear" is grey-filled in Insights; there is no grey Button, so neutral (outline) is used. |
| Item radius | 8 (old kit) / 4 (Insights) | sm radius.sm 4 · md radius.md 8 | Each size follows its source. |

## Anatomy

```jsx
<Select hasMoreChip={false} value="Plan A" hasLeadingIcon={false} hasHelperText={false} placeholder="Select an option" hasLabel type="default" size="lg">Member of</Select>
<Menu hasActions hasTitle={false} selection="single">Select Language</Menu>
```

Select  
1  Label + required "*" (as TextInput)  
2  Field: control.height, radius.sm, border.input → border.focus + focus/ringInput when open  
3  Value or placeholder: body.md 14/20  
4  chevron-down: input.iconSize 16  
5  Helper / error text  
  
Menu  
6  Panel: bg.surface, border.subtle, radius.md, elevation/1, no outer padding  
7  Header: TextInput (default type, clear icon), padding space.sm, divider border.subtle  
7b Actions (multi): Button secondary sm "Select all" + Button neutral sm "Clear", padding space.xs  
  
MenuItem  
8  Container: min height menuItem.minHeight.sm 32 (md 40), padding space.xs, radius.sm (md: radius.md); hover bg.surfaceSunken  
9  Leading: checkbox (multi) · icon menuItem.iconSize.sm 16 / md 20 · dot 8  
10 Label bodyStrong.xs 14 (md: bodyStrong.lg 16) + optional description body.xs  
11 Trailing text (optional) · check icon when selected

## Properties

| Component · Figma property | Code prop | Values |
|---|---|---|
| Select · size / state / dir | size; error; disabled | sm · md · lg; focus = open |
| Select · type (default · multi) · chip, moreChip (exposed) · hasMoreChip | multiple | multi: first selected value as Badge subtle info, “+n” Badge for the rest; opens Menu selection=multi (23 Nov) |
| Select · label / labelAr / hasLabel / isRequired | label, isRequired | string; no label → aria-label |
| Select · placeholder / value (+Ar) | placeholder, value / defaultValue | string; type=multi: placeholder = the filter name, kept visible next to the chips |
| Select · helperText (+Ar) / hasHelperText — also the error message in state=error | helperText, error | string → aria-describedby |
| Select · hasLeadingIcon + leadingIcon | leadingIcon | ReactNode |
| — | options, multiple, searchable, onChange | array, boolean, boolean, fn |
| Menu · selection / hasSearch / hasActions / hasTitle (+ title, titleAr) | multiple; searchable; (Select all / Clear shown when multiple) | boolean |
| MenuItem · size / type | — (sm in Select; md in action menus); option.destructive | sm · md; default · dot · destructive (red label + icon, for Delete in row menus; 23 Nov) |
| MenuItem · isCheckbox | multiple (on Select) | boolean |
| MenuItem · state | — (hover from browser); selected; disabled | default · hover · selected · disabled |
| MenuItem · label / description / trailingText / leadingText (+Ar) · hasLeadingText | option.label, option.description, option.shortcut | string |
| MenuItem · hasLeadingIcon + leadingIcon | option.icon | ReactNode |

## Do / Don't

### Do

```jsx
<Select hasMoreChip={false} hasLeadingIcon={false} value="Plan A" placeholder="Select a department" hasLabel hasHelperText={false} type="default" size="lg">Department</Select>
```

Use Select when there are 5 or more options. The list stays compact until the user needs it.

### Don't

```jsx
<Select placeholder="Select an option" value="Yes" hasHelperText={false} hasMoreChip={false} hasLeadingIcon={false} hasLabel type="default" size="lg">Is it compliant?</Select>
```

Don't use Select for 2–4 options like Yes / No. Users need an extra click to see the choices; use Radio so every option is visible.

### Do

```jsx
<Radio hasLabel checked="true">Yes</Radio>
<Radio hasLabel checked="false">No</Radio>
<Radio hasLabel checked="false">Partially</Radio>
```

For a short list, show the options as Radio buttons. Users compare them at a glance.

### Don't

```jsx
<Menu hasActions hasTitle={false} selection="single">Select Language</Menu>
```

Don't add a search row to a short list. Searching 4 items is slower than reading them; add search from about 10 options.

### Do

```jsx
<Select placeholder="Select an option" value="3 selected" hasHelperText={false} hasMoreChip={false} hasLeadingIcon={false} hasLabel type="default" size="lg">Plans</Select>
```

In multi-select, show the count ("3 selected"). The field keeps its height and the full list is one click away.

### Don't

```jsx
<Select placeholder="Select an option" value="Plan A, Plan B, Plan C, Plan D, Plan E" hasHelperText={false} hasMoreChip={false} hasLeadingIcon={false} hasLabel type="default" size="lg">Plans</Select>
```

Don't list every selected value in the field. It truncates, so users can't tell what is selected, and the field looks broken.

## MenuItem

MenuItem: covered by this container (it has no docs container of its own). One option inside a Menu. size: sm = select / filter lists, as Insights (12 Medium, now 14; min height 32, radius.sm, gap space.sm) · md = action menus, as the old kit (16 Medium, min height 40, radius.md). type: default…  
Code: &lt;MenuItem label description hasDescription trailingText hasTrailingText leadingIcon hasLeadingIcon leadingText /&gt;  
RTL: trailingText keeps the English style (font/body/md) because it is Latin only: shortcuts and counts (F2).

29 Nov: MenuItem: new boolean hasHelpIcon (off by default) — circle-question-mark on the end side, icon.subtle, size menuItem/iconSize (16 sm / 20 md). Use it on a disabled item to say why it is disabled; the icon opens a Tooltip on hover and focus (Strategy 6026:22641). The icon keeps icon.subtle in the disabled state because it is still interactive.

Code: the disabled item uses aria-disabled (stays focusable, not the disabled attribute); the help icon is a button with aria-label "Why is this unavailable?" and aria-describedby pointing at the Tooltip.

## Menu

Menu: covered by this container (it has no docs container of its own). Dropdown panel for Select, as the Insights filter menu. Sections divided by border.subtle: header (search = TextInput default type with clear, padding space.sm) · actions (multi only: Select all = Button secondary sm, Clear =…  
Code: &lt;Menu title searchable searchPlaceholder selectAllLabel clearLabel selection items value /&gt;

Menu: hasSearch now shows / hides the search row. It was not connected to the header layer in any variant (fixed 29 Nov).
