# Component registry

Figma property → code prop, for every component set on the "— Components —" pages. Filled **batch by batch** (see `docs/component-build-plan.md`), never all at once. A component is built only from its section here.

Sources: the Figma snapshot `docs/figma/component-sets.txt` (property names and values) and the front-end handoff `docs/source/frontend-handoff.md` (agreed APIs and accessibility). **The handoff is not in this folder yet; no section is filled until it is.**

## Mapping rules
| Figma | Code |
|---|---|
| Component set name | Component name, PascalCase, the same (`Button`) |
| Variant property | Prop with the same name; a union of the Figma values in Figma order, default first (`size?: 'md' \| 'sm' \| 'lg'`) |
| Boolean property | Prop with the same name, `true` / `false`, same default (`hasLeadingIcon?: boolean`) |
| Text property | `string` prop with the same name. The main label becomes `children` (one prop for both languages) |
| Instance swap (icon) | Icon prop with the same name, taking a lucide-react icon component (`leadingIcon?: LucideIcon`) |
| Instance swap (other) or slot | A slot prop with the same name (`ReactNode`), or `children` when it is the main content |

**Not props:**
- `dir` — the component follows the page `dir`. Arabic is shown by changing the page direction, not by a prop.
- `…Ar` text properties (`labelAr`, `titleAr`, …) — the same prop carries Arabic text; code has one prop per text.
- Hover, focus and pressed — CSS states (`:hover`, `:focus-visible`, `:active`). Other `state` values (disabled, selected, error, …) follow the handoff.

**Never invent a prop.** Anything the handoff asks for that Figma does not have goes under "Not in Figma yet" below, with the set and the handoff section.

## Sets
_Filled per batch. Format per set:_

## Batch 1 (12 Dec)

Sources: Figma bindings read 12 Dec (size md / LTR per set, all variants and states) and handoff §5 Button, IconButton, Checkbox/Radio/Toggle, Link, TextInput, Textarea, NumberInput, ButtonGroup; §7 (Button variants 22–24 Nov, `border/input`, field label); §12 (TextInput `readOnly`); §19.1 (`checked` stays); §19.4 (`danger` → `error`). Native attributes (`onClick`, `href`, `name`, `id`, `aria-*`, `autoComplete`, `inputMode`…) pass through to the element; they are not listed.

### Button (51:980, page Button) — batch 1
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| label / labelAr | text | `children` | `ReactNode` | — | One prop for both languages. |
| variant | variant | `variant` | `'primary' \| 'secondary' \| 'outline' \| 'neutral' \| 'ghost' \| 'link' \| 'brand' \| 'brandSubtle' \| 'successSubtle' \| 'warningSubtle' \| 'errorSubtle' \| 'error' \| 'errorOutline'` | `'primary'` | §19.4: `danger` → `error`, `dangerOutline` → `errorOutline`. |
| size | variant | `size` | `'md' \| 'sm' \| 'lg'` | `'md'` | 32 / 36 / 40 (`control.height.*`). |
| state | variant | — and `isDisabled` | `boolean` | `false` | hover / focus / pressed are CSS. `disabled` → `isDisabled` (handoff §5). Renders `disabled` (or `aria-disabled` for `errorOutline`, see notes). |
| hasLeadingIcon | boolean | `hasLeadingIcon` | `boolean` | `true` | Shows `leadingIcon` when both are set. |
| leadingIcon | instance swap | `leadingIcon` | `LucideIcon` | — | Figma default `icon/plus`; code has no default icon. |
| hasTrailingIcon | boolean | `hasTrailingIcon` | `boolean` | `false` | |
| trailingIcon | instance swap | `trailingIcon` | `LucideIcon` | — | |
| isLoading | boolean | `isLoading` | `boolean` | `false` | Decided 12 Dec (keep as built): `loader-circle` replaces the leading icon, the label stays, the button is disabled for clicks (`aria-disabled`) and `aria-busy`. |
| dir | variant | — | — | — | Page `dir`. |

Accessibility: native `<button type="button">`. Focus ring = `focus/ring` (2px `bg.surface` gap + 2px `border.focus`). Icons are `aria-hidden`. Loading: `aria-busy="true"`. `errorOutline` disabled keeps the red look at 50% and stays focusable with `aria-disabled` (handoff §7, 24 Nov).

### IconButton (51:1581, page Button) — batch 1
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| icon | instance swap | `icon` | `LucideIcon` | — (required) | Figma default `icon/ellipsis-vertical`. |
| variant | variant | `variant` | `'primary' \| 'secondary' \| 'outline' \| 'neutral' \| 'ghost' \| 'link' \| 'brand' \| 'brandSubtle' \| 'errorSubtle'` | `'primary'` | §19.4: `dangerSubtle` → `errorSubtle`. |
| size | variant | `size` | `'md' \| 'sm' \| 'lg'` | `'md'` | Square, `control.height.*`; icon `iconButton.iconSize.*`. |
| state | variant | — and `isDisabled` | `boolean` | `false` | As Button. |

Accessibility: `aria-label` is **required** (type-checked). A Tooltip on hover comes with Tooltip (batch 8).

### ButtonGroupItem (103:291, page ButtonGroup) — batch 1
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| label / labelAr | text | `children` | `ReactNode` | — | |
| hasLabel | boolean | `hasLabel` | `boolean` | `true` | Icon-only items need `aria-label`. |
| hasIcon / icon | boolean + swap | `hasIcon`, `icon` | `boolean`, `LucideIcon` | `false`, — | |
| position | variant | — | — | — | Not a prop (handoff §5): first / last item from `:first-child` / `:last-child` with logical sides. |
| state | variant | — | — | — | `selected` comes from the group (`ButtonGroup value`, batch 5) through context; `focus` is CSS. |
| size | variant | `size` | `'sm' \| 'md' \| 'lg'` | `'sm'` | Figma order and Figma default (`sm`); Button sizes. A ButtonGroup's size wins. |
| — | — | `value` | `string` | — | Handoff §5 (`<ButtonGroupItem value="weekly">`); identifies the item in its group. |

Accessibility: in a choice group (`ButtonGroup value`) the item is `role="radio"` with `aria-checked`; in an action group it is a plain button. No hover and no disabled (handoff §5).

### Link (69:28, page Link) — batch 1
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| label / labelAr | text | `children` | `ReactNode` | — | |
| variant | variant | `variant` | `'neutral' \| 'default'` | `'default'` | Figma order (audit C3-1 / F11: `default` = brand link, open). |
| state | variant | — | — | — | hover / focus are CSS. |
| hasLeadingIcon / leadingIcon | boolean + swap | `hasLeadingIcon`, `leadingIcon` | `boolean`, `LucideIcon` | `false`, — | `link.iconSize` (16). |
| hasTrailingIcon / trailingIcon | boolean + swap | `hasTrailingIcon`, `trailingIcon` | `boolean`, `LucideIcon` | `false`, — | |

Accessibility: native `<a href>`. Inherits the surrounding font size (handoff). Hover underline (handoff §5, kept 12 Dec); Figma fix F39 adds it to Figma.

### TextInput (71:1644, page TextInput) — batch 1
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| label / labelAr, hasLabel | text + boolean | `label`, `hasLabel` | `string`, `boolean` | —, `true` | `font.label.lg`. `hasLabel=false` keeps an accessible name via `aria-label`. |
| isRequired | boolean | `isRequired` | `boolean` | `false` | "*" in `text.error` + `aria-required`. |
| labelMeta / labelMetaAr, hasLabelMeta | text + boolean | `labelMeta`, `hasLabelMeta` | `string`, `boolean` | —, `false` | After the label (handoff §15): `font.label.lg` in `text.secondary` (Figma StrategyAnalysis `editAnalysis`, read 12 Dec). |
| placeholder / placeholderAr | text | `placeholder` | `string` | — | |
| value / valueAr | text | `value` | `string` | — | Native controlled value (with `onChange`) or `defaultValue`. |
| helperText / helperTextAr, hasHelperText | text + boolean | `helperText`, `hasHelperText` | `string`, `boolean` | —, `false` | Linked with `aria-describedby`. |
| type | variant | `type` | `'default' \| 'iconInside' \| 'phone'` | `'default'` | `default` = add-on box at the start; `phone` renders `<input type="tel" dir="ltr">`. |
| size | variant | `size` | `'md' \| 'sm' \| 'lg'` | `'md'` | Text 14/20 at every size. |
| state | variant | — and `error`, `disabled`, `readOnly` | `string`, `boolean`, `boolean` | — | focus is CSS; `filled` = has a value; `error` = message (handoff), sets `aria-invalid` and replaces the helper; `disabled` and `readOnly` are native (handoff §5, §12). |
| hasLeadingIcon | boolean | `hasLeadingIcon` | `boolean` | `true` | `default`: shows the add-on box; `iconInside`: shows the icon. |
| hasAddonIcon / leadingIcon | boolean + swap | `hasAddonIcon`, `leadingIcon` | `boolean`, `LucideIcon` | `true`, — | The icon in the add-on box (`default`) or inside (`iconInside`). |
| addonText / addonTextAr, hasAddonText | text + boolean | `addonText`, `hasAddonText` | `string`, `boolean` | —, `false` | Text in the add-on box. |
| hasTrailingIcon / trailingIcon | boolean + swap | `hasTrailingIcon`, `trailingIcon` | `boolean`, `LucideIcon` | `false`, — | |
| flag | instance swap | — | — | — | Flag is outside the 88: `phone` shows a placeholder where the flag goes (decided 12 Dec). |

Accessibility: `<label for>`; helper and error linked by `aria-describedby`; required → `aria-required`; error → `aria-invalid`. Focus = `border.focus` + `focus/ringInput` halo. `readOnly` stays focusable and copyable.

### Textarea (207:585, page TextInput) — batch 1
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| label / labelAr, hasLabel | text + boolean | `label`, `hasLabel` | `string`, `boolean` | —, `true` | |
| isRequired | boolean | `isRequired` | `boolean` | `false` | |
| labelMeta / labelMetaAr, hasLabelMeta | text + boolean | `labelMeta`, `hasLabelMeta` | `string`, `boolean` | —, `false` | |
| placeholder / placeholderAr, value / valueAr | text | `placeholder`, `value` | `string` | — | Native. |
| helperText / helperTextAr, hasHelperText | text + boolean | `helperText`, `hasHelperText` | `string`, `boolean` | —, `false` | |
| hasCounter | boolean | `hasCounter` | `boolean` | `false` | "n/max characters" with native `maxLength`, `aria-live="polite"`. |
| state | variant | — and `error`, `disabled` | `string`, `boolean` | — | As TextInput. |

### NumberInput (247:1070, page TextInput) — batch 1
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| value / valueAr | text | `value` | `number` | — | With `onChange(value: number)`; `min`, `max`, `step` native (handoff). |
| size | variant | `size` | `'sm' \| 'md' \| 'lg'` | `'sm'` | Figma order and Figma default (`sm`). |
| state | variant | — and `disabled`, `readOnly` | `boolean` | `false` | focus is CSS. `readOnly`: value only, `bg.surfaceSunken`, `border.subtle`. |

Accessibility: `<input type="number" inputMode="numeric">` (spinbutton) with − / + `<button aria-label>`: "Decrease" / "Increase", in RTL "تقليل" / "زيادة" (our translation, flag for the content owner); − disabled at `min`, + at `max`; arrow keys step natively. Western digits in RTL (handoff §7/§8, decided 12 Dec; Figma fix F40).

### Checkbox (66:107, page Controls) — batch 1
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| label / labelAr, hasLabel | text + boolean | `label`, `hasLabel` | `ReactNode`, `boolean` | —, `true` | Handoff uses `label` for controls. Without a visible label, pass `aria-label`. |
| checked | variant | `checked` | `boolean \| 'indeterminate'` | `false` | §19.1: `checked` stays (three states). With `onChange`. |
| state | variant | — and `disabled` | `boolean` | `false` | hover / focus are CSS. |

### Radio (66:164, page Controls) — batch 1
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| label / labelAr, hasLabel | text + boolean | `label`, `hasLabel` | `ReactNode`, `boolean` | —, `true` | |
| checked | variant | `checked` | `boolean` | `false` | Native `name` / `value` for the group. |
| state | variant | — and `disabled` | `boolean` | `false` | |

### Toggle (66:229, page Controls) — batch 1
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| label / labelAr, hasLabel | text + boolean | `label`, `hasLabel` | `ReactNode`, `boolean` | —, `true` | |
| checked | variant | `checked` | `boolean` | `false` | `<input type="checkbox" role="switch">`. Knob on the end when on (left in RTL). |
| state | variant | — and `disabled` | `boolean` | `false` | No hover change in Figma for "off". |


```
### <SetName> (<node id>, page <page>) — batch <n>
| Figma property | Kind | Code prop | Type | Default | Notes |
Accessibility: role, name, keyboard, ARIA (from the handoff §…)
```

## Not in Figma yet
| Set | What the handoff asks for | Handoff section | Status |
|---|---|---|---|
| Link | `external` (opens in a new tab, `external-link` icon) | §5 Link | Not built; use `hasTrailingIcon` + `trailingIcon` and native `target`. |
| IconButton | `isLoading` (swap the icon to `loader-circle`) | §5 IconButton | Not built (no Figma property). |
| TextInput | HTML input type (`email`, `password`, `search`…) — the Figma `type` prop (default / iconInside / phone) has the same name | §7 SignIn, Settings | Open for Ahmed and Hani: name for the HTML type. The sandbox renders `text` (`tel` for phone). |
| NumberInput | Arabic `aria-label`s for − / + | §5 NumberInput | Done 12 Dec: "تقليل" / "زيادة" when the field is RTL (our translation, flag for the content owner). |
