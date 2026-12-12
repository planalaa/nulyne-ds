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

## Batch 2 (12 Dec)

Sources: Figma bindings read 12 Dec (LTR, every variant; ProgressBar values 0/50/100 per tone and size; SegmentedProgress all) and handoff §5 Badge, Avatar, Divider, Progress, Extras (FileUpload); §7 Tag/TagInput (12 Nov review), TakeAssessment (RatingScale), Builders (ColorSwatch), EntityTag (25 Nov), Badge selectable (25 Nov); §11 EntityTag size; §19.4 (`tone` base `neutral`). Native attributes pass through.

### RatingOption (735:408, page Controls) — batch 2
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| value | text | `value` | `string \| number` | — | Shown in the tile (`font.title.md`); identifies the option. Scores stay Latin. |
| label / labelAr | text | `label` | `ReactNode` | — | Under the tile (`font.body.sm`). |
| state | variant | — | — | — | `selected` comes from RatingScale (`value`, batch 5) through context; hover / focus are CSS. |

Accessibility: `role="radio"` + `aria-checked` inside RatingScale's `role="radiogroup"` (handoff §7); arrow keys belong to RatingScale. Tile 48 has no token.

### ColorSwatch (790:565, page Controls) — batch 2
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| label / labelAr, hasLabel | text + boolean | `label`, `hasLabel` | `ReactNode`, `boolean` | —, `true` | `font.label.lg`. |
| level | variant | `level` | `1 \| 2 \| 3 \| 4 \| 5` | `1` | Fill `chart.level.N` (the token key, so Dark works). |
| state | variant | — | — | — | focus is CSS (2px `border.focus` + focus ring). |

Accessibility: a `<button>` (it opens the level palette) with `aria-label` "{label}: Level N" (handoff §7). Square 40 has no token.

### FileUpload (154:41, page File upload) — batch 2
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| title / titleAr | text | `title` | `ReactNode` | — | `font.bodyStrong.md`. |
| hint / hintAr | text | `hint` | `ReactNode` | — | `font.body.xs`, `text.secondary`. |
| state | variant | — and `error` | `string` | — | `dragOver` is the live drag state (fixed copy "Drop to upload", handoff); `error` = the message, shown in place of the hint. |

Accessibility: a real `<input type="file">` covers the zone, so it works by keyboard and click; native `accept`, `multiple`, `onChange` pass through. Focus ring on the zone (Figma has no focus variant: F66). Border stays CSS `dashed` at 2px; Figma's dash is 6/4, which `dashed` can't set — note for front-end (decided 12 Dec).

### Badge (58:260, page Badge) — batch 2
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| label / labelAr | text | `children` | `ReactNode` | — | `font.body.xs`; Arabic `font.ar.body.md` in the same 24px. |
| variant | variant | `variant` | `'subtle' \| 'outline' \| 'solid' \| 'selectable'` | `'subtle'` | `selectable` renders a `<button>` (handoff §7 `as="button"`). Figma naming question F70. |
| tone | variant | `tone` | `'neutral' \| 'brand' \| 'info' \| 'success' \| 'warning' \| 'error' \| 'accent'` | `'neutral'` | `selectable` is neutral only. |
| state | variant | — and native `aria-pressed`, `disabled` | — | — | `selectable` only: hover / focus are CSS, selected = `aria-pressed="true"`, disabled = native (handoff §7). Other variants: default only. |
| hasLeadingIcon / leadingIcon | boolean + swap | `hasLeadingIcon`, `leadingIcon` | `boolean`, `LucideIcon` | `false`, — | `badge.iconSize` (12). Selected chips show `check` (handoff §7, decided 12 Dec; Figma fix F67). |
| hasTrailingIcon / trailingIcon | boolean + swap | `hasTrailingIcon`, `trailingIcon` | `boolean`, `LucideIcon` | `false`, — | |

Accessibility: plain Badges are text (not interactive). Selectable chips: `aria-pressed` per chip in a `role="group"` (multi) or `role="radio"` in a `radiogroup` (single).

### Tag (237:272, page Badge) — batch 2
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| label / labelAr | text | `children` | `ReactNode` | — | `font.body.xs`, `text.info`. |
| isRemovable | boolean | `isRemovable` | `boolean` | `true` | Shows the 16 remove button (12 ✕). |
| state | variant | — and `disabled` | `boolean` | `false` | hover / focus are on the remove button (CSS). |
| — | — | `onRemove` | `() => void` | — | Handoff §5 Tag: the remove `<button aria-label="Remove …">`. |

Accessibility: remove button `aria-label` "Remove {label}" / "إزالة {label}" (our translation).

### EntityTag (941:792, page Badge) — batch 2
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| label / labelAr | text | `label` | `string` | — | The code (P3, G3, EN1), `font.bodyStrong.2xs`; stays Latin in RTL. Not shown at `lg`. |
| type | variant | `type` | `'pillar' \| 'goal' \| 'enabler' \| 'aspiration' \| 'mission' \| 'initiative' \| 'project' \| 'value'` | `'pillar'` | Letter P · G · E · A · M · I · PR · V; colour `entityTag.{type}` (F25 naming open). |
| size | variant | `size` | `'sm' \| 'lg'` | `'sm'` | `lg` = 32 letter box only, `radius.md`, `font.label.md` (handoff §11). |

Accessibility: the letter is decorative; the tag's accessible name is "{type name} {label}" ("Pillar P3"; Arabic type names are our translation). Letter boxes 16 / 32 have no token.

### AvatarStatus (63:38, page Avatar) — batch 2
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| status | variant | `status` | `'online' \| 'offline'` | `'online'` | online `bg.success`, offline `icon.subtle`, ring `bg.surface` at `borderWidth.strong`. Size `avatar.statusSize.*` (set by Avatar, batch 5; alone: `sm` = 10). |

Accessibility: `role="img"` with `aria-label` "Online" / "Offline" ("متصل" / "غير متصل", our translation); Avatar (batch 5) can hide it when it states the status in text.

### Divider (69:32, page Divider) — batch 2
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| orientation | variant | `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | 1px `borderWidth.default`, `border.subtle`. |

Accessibility: `<hr>` (horizontal) or `role="separator" aria-orientation="vertical"`.

### ProgressBar (135:333, page Progress) — batch 2
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| hasLabel | boolean | `hasLabel` | `boolean` | `true` | Value text `font.body.md` on the end side (handoff: always show the value). |
| size | variant | `size` | `'md' \| 'sm'` | `'md'` | Track `progressBar.height.md` 12 / `sm` 6. |
| tone | variant | `tone` | `'neutral' \| 'success' \| 'warning' \| 'error'` | `'neutral'` | §19.4 `default` → `neutral`. |
| value | variant | `value` | `number` (0–100) | `0` | Figma has steps; code takes any value (handoff §7). |

Accessibility: `role="progressbar"` with `aria-valuenow` / `aria-valuemin` / `aria-valuemax`; name via native `aria-label`. RTL fills from the right.

### SegmentedProgress (135:679, page Progress) — batch 2
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| hasHeader | boolean | `hasHeader` | `boolean` | `true` | "Progress:" (`text.secondary`) + value (`text.link`), `font.bodyStrong.xs`. The title is fixed copy in Figma ("التقدم:" in RTL, our translation). |
| count | variant | `count` | `10 \| 5` | `10` | 10: segments touch in one pill, `segmentedProgress.height` (10). 5: separate pills, gap `space.2xs`, height 6 (no token). |
| value | variant | `value` | `number` (0–100) | `0` | Rounded to the step (10 or 20). |
| tone | variant | `tone` | `'neutral' \| 'success'` | `'neutral'` | Figma has `success` for `count=5` only. |

Accessibility: `role="progressbar"` with the value; segments are decorative.

## Batch 3 (12 Dec)

Sources: Figma bindings read 12 Dec (every LTR variant; CircularProgress values 0/50 per size and tone) and handoff §5 Progress, Result parts (22 Nov), Activity & RACI (12 Nov), Tree (TreeNodeIcon), Change Package (CardMetaItem, FactCard, 29 Nov), Analysis parts (PeriodChip, ChangeLine), §19.4 (`tone` base `neutral`, CardDivider `style` → `variant`). Arabic text styles have the same sizes as English (read 12 Dec).

### CircularProgress (135:917, page Progress) — batch 3
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| hasLabel | boolean | `hasLabel` | `boolean` | `true` | Value text in the centre: sm `font.bodyStrong.xs`, md / lg `font.title.lg`. |
| size | variant | `size` | `'sm' \| 'md' \| 'lg'` | `'sm'` | `circularProgress.size.*` 48 / 64 / 80. Ring thickness from Figma's arc (inner radius 0.80 / 0.86 / 0.88) — geometry, drawn in SVG units. |
| tone | variant | `tone` | `'neutral' \| 'success' \| 'warning' \| 'error'` | `'neutral'` | Fill `bg.progress*`, track `bg.progressTrack`. |
| value | variant | `value` | `number` (0–100) | `0` | Starts at 12 o'clock, clockwise (handoff §5). |
| — | — | `label` | `string` | `"{value}%"` | Handoff §5 (`label="3/5"`). Latin (F4). |

Accessibility: `role="progressbar"` + `aria-valuenow/min/max`; name via native `aria-label`.

### BulletItem (650:19, page Result parts) — batch 3
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| text / textAr | text | `children` | `ReactNode` | — | `font.body.md` (md) / `font.body.xs` (sm), `text.secondary`. |
| number / numberAr | text | `number` | `string` | — | `type="numbered"` only ("1." / "١."). |
| tone | variant | `tone` | `'neutral' \| 'success' \| 'error' \| 'accent'` | `'neutral'` | Dot `icon.info` (neutral) / `icon.success` / `icon.error` / `icon.accent`. Figma has tones for `bullet` only. |
| size | variant | `size` | `'md' \| 'sm'` | `'md'` | |
| type | variant | `type` | `'bullet' \| 'numbered'` | `'bullet'` | |

Accessibility: an `<li>`; the list (`<ul>` / `<ol>`) belongs to the parent. The dot is decorative. Dot 6 has no token.

### CardText (193:467, page Card) — batch 3
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| text / textAr | text | `children` | `ReactNode` | — | Padding `space.md` / `space.xs`. |
| type | variant | `type` | `'description' \| 'subtitle'` | `'description'` | description `font.body.xs text.secondary`; subtitle `font.bodyStrong.xs cardText.subtitle`. |

### CardMetaItem (193:476, page Card) — batch 3
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| label / labelAr | text | `label` | `ReactNode` | — | `font.bodyStrong.xs`. |
| icon | instance swap | `icon` | `LucideIcon` | `GalleryVerticalEnd` | `type="icon"`: 18 icon (no token) in `icon.subtle`. |
| type | variant | `type` | `'icon' \| 'status'` | `'icon'` | `status`: dot `cardMetaItem.dotSize` (8) in `icon.<tone>`. |
| tone | variant | `tone` | `'neutral' \| 'info' \| 'success' \| 'warning' \| 'error'` | `'neutral'` | `status` only (handoff §9): label `text.<tone>` (neutral `text.secondary`). |

### CardDivider (193:561, page Card) — batch 3
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| variant | variant | `variant` | `'solid' \| 'dashed'` | `'solid'` | §19.4 (`style` → `variant`). 1px `border.subtle`; Figma dash 4/4, CSS `dashed`. |

Accessibility: `<hr>`.

### TreeNodeIcon (472:243, page Tree) — batch 3
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| type | variant | `type` | `'pillar' \| 'dimension' \| 'subDimension' \| 'question'` | `'pillar'` | Icons `layers` · `folder` · `list` · `circle-question-mark`, 16; colours `icon.info` · `treeNodeIcon.dimension` · `icon.warning` · `icon.success` (handoff Tree). |

Accessibility: decorative (`aria-hidden`); the tree item names the node.

### FactCard (251:83, page Activity & RACI) — batch 3
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| label / labelAr | text | `label` | `ReactNode` | — | `font.title.xs`. |
| subtitle / subtitleAr | text | `subtitle` | `ReactNode` | — | `font.body.md text.secondary`. |
| text / textAr | text | `children` | `ReactNode` | — | `font.body.md`. |
| tone | variant | `tone` | `'neutral' \| 'warning' \| 'success'` | `'neutral'` | neutral `bg.surface` + `border.subtle`; warning / success `bg.<tone>Subtle`, no border (handoff §9). |

### RaciCell (251:108, page Activity & RACI) — batch 3
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| state | variant | `state` | `'allowed' \| 'denied' \| 'none'` | `'allowed'` | allowed `check` `icon.link`, denied `minus` `icon.disabled`, none empty; cell 48 × 24 (no token). |

Accessibility: content of a `<td>` in a real `<table>` (handoff). Visually hidden text "Allowed" / "Not allowed" ("مسموح" / "غير مسموح", our translation).

### ChangeLine (1622:724, page Activity & RACI) — batch 3
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| label / labelAr | text | `label` | `ReactNode` | — | `font.body.md`. |
| oldValue / oldValueAr, hasOldValue | text + boolean | `oldValue`, `hasOldValue` | `ReactNode`, `boolean` | —, `true` | Hides the old value and the arrow. |
| newValue / newValueAr | text | `newValue` | `ReactNode` | — | `font.bodyStrong.md` (neutral) / `font.body.md` (muted). |
| tone | variant | `tone` | `'neutral' \| 'muted'` | `'neutral'` | §19.4 (`default` → `neutral`); muted = all `text.secondary`. |

Accessibility: arrow "→" / "←" is `aria-hidden`; visually hidden "changed from … to …" ("تغيّر من … إلى …", our translation), as the handoff asks.

### PeriodChip (1507:75, page Analysis parts) — batch 3
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| label / labelAr | text | `label` | `ReactNode` | — | `font.bodyStrong.xs`. |
| date / dateAr | text | `date` | `ReactNode` | — | `font.body.2xs`. Dates use Arabic-Indic digits in RTL (content). |
| status | variant | `status` | `'published' \| 'due' \| 'missing' \| 'notRequired' \| 'notEnded' \| 'outside'` | `'published'` | Fill / border / text per status (Figma). Width 96 (no token). |
| hasDraft | boolean | `hasDraft` | `boolean` | `false` | 8 dot `bg.info` in the top end corner, inset `space.2xs`. |
| hasCount, count / countAr | boolean + text | `hasCount`, `count` | `boolean`, `string` | `false`, — | Pill `bg.info`, `font.label.xs text.inverse`, in the top end corner. |

Accessibility: the draft dot is `role="img"` "Draft" ("مسودة", our translation). Colour isn't the only signal: the status is also in the parent (CoverageGrid legend).

## Batch 4 (12 Dec)

Sources: Figma bindings read 12 Dec (every LTR variant with hidden layers; NotificationItem info / error; PaginationItem start / middle) and handoff §5 Tabs (11 + 15 Nov), Breadcrumb (11 Nov), Pagination (12 Nov), Stepper (Extras 12 Nov), TopBar · CountBadge and Notifications (12 Nov), Toast (Alert page), Analysis parts (StatusTrendDot, MatrixCell), Tooltip (TooltipListItem, 7–8 Dec), §19.4. Arabic text is never below 14px (handoff §3).

### StatusTrendDot (1507:83, page Analysis parts) — batch 4
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| tone | variant | `tone` | `'success' \| 'warning' \| 'error' \| 'accent' \| 'neutral' \| 'info' \| 'empty'` | `'success'` | 8 dot (no token): `bg.progressSuccess` / `Warning` / `Error`, `bg.accent`, `bg.neutral`, `bg.info`; empty = 1px `border.default` ring. |

Accessibility: decorative (`aria-hidden`); StatusTrend (batch 7) gives the text.

### MatrixCell (1507:203, page Analysis parts) — batch 4
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| label / labelAr | text | `label` | `ReactNode` | — | `font.bodyStrong.xs`; empty shows "—". |
| caption / captionAr | text | `caption` | `ReactNode` | — | `font.body.xs`; hidden when empty. |
| tone | variant | `tone` | `'success' \| 'warning' \| 'error' \| 'accent' \| 'neutral' \| 'info' \| 'empty'` | `'success'` | `bg.<tone>Subtle` + `text.<tone>` (neutral `text.secondary`); empty no fill. |
| state | variant | `state` | `'default' \| 'faded' \| 'selected'` | `'default'` | faded = 50% opacity (no token); selected = 2px `border.info`. Kept as a prop: these are data states set by the grid, not interaction states. |

Width 160 (no token). Accessibility: a cell of CoverageGrid (batch 9 pattern); the grid adds the interaction (`aria-selected` in a grid).

### Toast (1502:776, page Alert) — batch 4
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| message / messageAr | text | `message` | `ReactNode` | — | `font.body.md text.inverse` on `bg.inverse`. |
| hasAction, action / actionAr | boolean + text | `hasAction`, `action` | `boolean`, `{ label, onClick }` | `false`, — | Underlined `font.bodyStrong.md` button (handoff `action={{ label, onClick }}`). |
| hasDismiss | boolean | `hasDismiss` | `boolean` | `false` | 20 `x` button; `onDismiss` (handoff). Name "Dismiss" / "إغلاق" (our translation). |
| tone | variant | `tone` | `'neutral' \| 'progress' \| 'error'` | `'neutral'` | §19.4 (`default` → `neutral`). progress: spinning `loader-circle`; error: `circle-alert`; icons 20 (no token). |

Padding `space.sm` / `space.lg`, gap `space.sm`, `radius.md`, `elevation/3` (shadow tokens only proposed: no-token). Placement, auto-dismiss and stacking belong to the toast region in product code (handoff). Accessibility: `role="status"`; error `role="alert"`. Needs Mustafa's OK (reverses "Alert replaces Toast").

### CountBadge (213:7, page Top bar) — batch 4
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| count | text | `count` | `number \| string` | — | Numbers above 9 show "9+"; 0 renders nothing (handoff). |
| type | variant | `type` | `'count' \| 'dot'` | `'count'` | count: min 16 (no token), padding `space.3xs`, `font.label.xs text.onPrimary`; dot 8. `bg.error`, 1.5px `bg.surface` ring (C1-4, no token). |

Accessibility: decorative inside the bell IconButton, whose `aria-label` says the count ("Notifications, 4 unread").

### NotificationItem (219:375, page Top bar) — batch 4
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| title / titleAr | text | `title` | `ReactNode` | — | `font.bodyStrong.xs text.primary`. |
| message / messageAr | text | `message` | `ReactNode` | — | `font.body.xs text.primary`. |
| time / timeAr | text | `time` | `ReactNode` | — | `font.body.xs text.secondary`; in `<time>`. |
| — | — | `dateTime` | `string` | — | Handoff: exact date on the `<time>` (`dateTime` + `title`). |
| icon | instance swap | `icon` | `LucideIcon` | `ClipboardCheck` | 16 in `icon.onPrimary` in a 32 circle (no token) `notificationItem.iconBg.<tone>`. |
| state | variant | `state` | `'unread' \| 'read'` | `'unread'` | Data state (F13 proposes renaming to `status`; follows that decision). unread: `bg.unread`, 4px `border.info` start, 8 dot `notificationItem.unreadDot`, hidden "Unread". |
| tone | variant | `tone` | `'info' \| 'accent' \| 'success' \| 'warning' \| 'error'` | `'info'` | §19.4 (`type` → `tone`). |
| — | — | `href` | `string` | — | Handoff: a link `<li>`. |

### BreadcrumbItem (98:91, page Breadcrumb) — batch 4
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| label / labelAr | text | `children` | `ReactNode` | — | link `font.body.md text.secondary`; current `font.bodyStrong.md text.primary`. |
| type | variant | `type` | `'link' \| 'current' \| 'ellipsis'` | `'link'` | link `<a href>`; current plain text with `aria-current="page"`; ellipsis "…" `<button>` (opens a Menu, handoff) named "More levels" / "مستويات أخرى" (our translation). |
| state | variant | — | — | — | hover (`text.primary` + underline, handoff; Figma has no underline: F81) and focus (`bg.surface` + ring, `radius.xs`) are CSS. |
| — | — | `href` | `string` | — | Link target. |

Separator "›" belongs to Breadcrumb (batch 8).

### Tab (94:94, page Tabs) — batch 4
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| label / labelAr | text | `label` | `ReactNode` | — | handoff `label`. |
| hasLeadingIcon / leadingIcon | boolean + swap | `hasLeadingIcon`, `leadingIcon` | `boolean`, `LucideIcon` | `false`, — | `tab.iconSize` (16), gap `space.2xs`. |
| hasCount, count / countAr | boolean + text | `hasCount`, `count` | `boolean`, `ReactNode` | `false`, — | 18 pill `tab.countSize`, `bg.primarySubtle`, `font.label.xs text.link` (Arabic 14/20); in the accessible name ("Missions, 3 items"). |
| variant | variant | `variant` | `'segmented' \| 'underline'` | from Tabs, else `'segmented'` | segmented: 36 high, padding `space.sm`, selected `bg.surface` + `border.subtle` + `elevation/1`. underline: padding `space.md` / `space.sm`, `text.secondary`; selected `font.title.xs text.link` + 2px `border.info` indicator. |
| state | variant | — | — | — | selected from Tabs context (`value`, batch 8); focus is CSS (`focus/ring`). |
| — | — | `value` | `string` | — | Handoff `<Tab value>`. |

Accessibility: `role="tab"`, `aria-selected`, roving `tabIndex` (Tabs owns the tablist and arrow keys, batch 8).

### PaginationItem (147:63, page Pagination) — batch 4
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| label / labelAr | text | `children` | `ReactNode` | — | `font.body.md`. Page numbers as content (Figma RTL uses Arabic-Indic). |
| position | variant | — | — | — | From `:first-child` / `:last-child` in Pagination (shared borders, `radius.md` outer corners), like ButtonGroupItem. |
| state | variant | — and `isSelected`, `disabled` | `boolean` | `false` | selected = current page: `bg.brand` + `text.onPrimary`, `aria-current="page"`; disabled native; hover `bg.surfaceSunken`, focus `bg.surface` + ring are CSS. |

Accessibility: a `<button>` (Pagination, batch 8, wraps them in `<nav aria-label="Pagination">`). Figma radius is `radius.md`; the handoff says `radius.sm` (Figma wins, noted).

### StepItem (152:31, page Stepper) — batch 4
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| label / labelAr | text | `label` | `ReactNode` | — | `font.body.md`; current `font.bodyStrong.md`; upcoming `text.secondary`. |
| number / numberAr | text | `number` | `ReactNode` | — | In the 32 indicator (`stepper.indicatorSize`), `font.bodyStrong.md`. |
| description / descriptionAr, hasDescription | text + boolean | `description`, `hasDescription` | `ReactNode`, `boolean` | —, `true` | `font.body.xs text.secondary` (Arabic 14/20). |
| layout | variant | `layout` | `'stacked' \| 'inline'` | `'stacked'` | stacked: column, gap `space.xs`; inline: row, gap `space.sm`, text padding-top `space.2xsPlus`, gap `space.3xs`. |
| state | variant | `state` | `'complete' \| 'current' \| 'upcoming'` | `'upcoming'` | complete `bg.primary` + `check` (`stepper.iconSize`) `icon.onPrimary`; current `bg.surface` + 2px `border.info`, number `text.link`; upcoming 1px `border.default`, `text.secondary`. Data state (handoff `state`). |

Accessibility: an `<li>` in Stepper's `<ol>`; current has `aria-current="step"`; complete adds hidden "Completed" ("مكتمل", our translation) because the check replaces the number.

### TooltipListItem (1686:1327, page Tooltip) — batch 4
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| label / labelAr | text | `children` | `ReactNode` | — | `font.body.md text.inverse`. |
| tone | variant | `tone` | `'severe' \| 'critical' \| 'major' \| 'moderate' \| 'low' \| 'neutral'` | `'neutral'` | 6 dot (no token) `chart.level.1–5`; neutral `text.inverse`. Gap `space.xs`. |

Accessibility: an `<li>` in the Tooltip's list. Dot decorative.

## Batch 5 (12 Dec)

Sources: Figma bindings read 12 Dec (ButtonGroup; Select md all states; MenuItem sm / md key states; ChoiceCard key states; Avatar all initials sizes + md of each type; FileItem, ProgressSummary, BreakdownItem, RatingScale, TagInput) and handoff §5 ButtonGroup, Select / Menu / MenuItem (11 Nov, 22–23 Nov, 29 Nov), Avatar (11 Nov), Extras (FileItem), Progress, take-assessment parts (23 Nov), Result parts (BreakdownItem), §7 TagInput (22 Nov), ChoiceCard compact (7 Dec), §19.4. Arabic text is never below 14px.

### ButtonGroup (103:324, page ButtonGroup) — batch 5
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| — (dir only) | — | `value`, `onChange`, `size`, `children` | `string`, `(v) => void`, `'sm' \| 'md' \| 'lg'`, items | —, —, `'sm'` | Handoff: single choice → `role="radiogroup"` with `value`; actions → `role="group"` (no `value`). Items hug their label (handoff: Button padding); Figma items are a fixed 80 (F88). Arrow keys move the choice in a radiogroup (reversed in RTL). |

### Select (88:364, page Select) — batch 5
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| label / labelAr, hasLabel, isRequired | text + booleans | `label`, `hasLabel`, `isRequired` | | —, `true`, `false` | As TextInput (`font.label.lg`). |
| placeholder / placeholderAr | text | `placeholder` | `string` | — | `text.placeholder`. |
| value / valueAr | text | `value` | `string \| string[]` | — | Option value(s); `options` (handoff) give the labels. |
| helperText / helperTextAr, hasHelperText | text + boolean | `helperText`, `hasHelperText` | | —, `false` | As TextInput. |
| hasLeadingIcon / leadingIcon | boolean + swap | `hasLeadingIcon`, `leadingIcon` | `boolean`, `LucideIcon` | `false`, — | `input.iconSize`. |
| hasMoreChip | boolean | — | — | — | Derived: multi shows the first value as a chip and "+n" when more are selected (handoff 23 Nov). |
| type | variant | `type` | `'default' \| 'multi'` | `'default'` | multi: placeholder stays (the filter name) + read-only Badge subtle info chips; items show checkboxes. |
| size | variant | `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32 / 36 / 40, text 14/20. |
| state | variant | — and `error`, `disabled` | | | focus = open (CSS + `aria-expanded`); filled from `value`. |
| — | — | `options`, `onChange` | `{ value, label, description?, icon?, disabled? }[]`, `(v) => void` | | Handoff. |

Accessibility: button with `role="combobox"`, `aria-haspopup="listbox"`, `aria-expanded`, `aria-controls`; popup `role="listbox"` of MenuItems (`role="option"`, `aria-selected`); ↑ ↓ Enter Esc. The full Menu container (search, actions) is batch 8; the sandbox popup is a plain list.

### MenuItem (89:322, page Select) — batch 5
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| label / labelAr | text | `label` | `ReactNode` | — | sm `font.bodyStrong.xs` (Arabic 14/20), md `font.bodyStrong.lg`. |
| description / descriptionAr, hasDescription | text + boolean | `description`, `hasDescription` | | —, `false` | `font.body.xs text.secondary` (Arabic 14/20). |
| trailingText, hasTrailingText | text + boolean | `trailingText`, `hasTrailingText` | | —, `false` | Shortcut / count, `text.secondary`. |
| leadingIcon, hasLeadingIcon | swap + boolean | `leadingIcon`, `hasLeadingIcon` | `LucideIcon`, `boolean` | —, `true` | `menuItem.iconSize.*`, `icon.subtle`. |
| leadingText / leadingTextAr, hasLeadingText | text + boolean | `leadingText`, `hasLeadingText` | | —, `false` | "EN" (language menu). |
| hasHelpIcon | boolean | `hasHelpIcon`, `helpLabel`, `onHelp` | | `false` | `circle-question-mark` button at the end (handoff 29 Nov); stays enabled on a disabled item. |
| hasBadge | boolean | `hasBadge`, `badge` | `boolean`, `ReactNode` | `false` | Exposed Badge (handoff 7 Dec). |
| size | variant | `size` | `'md' \| 'sm'` | `'md'` | sm min 32 (`menuItem.minHeight.sm`), gap `space.sm`; md min 40, gap `space.xs`. |
| type | variant | `type` | `'default' \| 'dot' \| 'error'` | `'default'` | dot: 8 `menuItem.dotSize` `icon.info` in place of the icon; error: `text.error` / `icon.error` (Figma value; handoff "destructive" renamed by §19.4). |
| isCheckbox | variant | `isCheckbox` | `boolean` | `false` | Checkbox at the start (multi-select). C4-1 / F14 open. |
| state | variant | — and `isSelected`, `disabled` | `boolean` | `false` | hover `bg.surfaceSunken` (CSS); selected `bg.unread` + 2px `border.info` start + `text.onPrimarySubtle`, icon `icon.link`, check at the end (checkbox items: checked box only); disabled `text.disabled` with `aria-disabled` (stays focusable, handoff 29 Nov). |

Accessibility: `role="option"` in a listbox (Select) or `role="menuitem"` / `menuitemcheckbox` in a Menu — set by the parent through `role`.

### ChoiceCard (233:323, page Controls) — batch 5
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| label / labelAr | text | `label` | `ReactNode` | — | `font.body.md` (compact `font.bodyStrong.sm`; tile `font.body.sm`). |
| description / descriptionAr, hasDescription | text + boolean | `description`, `hasDescription` | | —, `false` | `font.body.xs text.secondary` (compact inline `font.body.sm`). |
| icon | instance swap | `icon` | `LucideIcon` | `Layers` | `type="tile"` only, 20, `icon.subtle` / selected `icon.info`. |
| hasBadge | boolean | `hasBadge`, `badge` | `boolean`, `ReactNode` | `false` | Exposed Badge (radio / checkbox, handoff). |
| hasStatus, status / statusAr | boolean + text | `hasStatus`, `status` | | `false`, — | compact only, end side, `font.bodyStrong.xs text.warning`. |
| type | variant | `type` | `'radio' \| 'checkbox' \| 'button' \| 'tile'` | `'radio'` | radio / checkbox: control + text, padding `space.md`, gap `space.md`; button: centred label, selected `bg.primary` + `text.onPrimary`; tile: icon over label, selected `bg.infoSubtle` + `border.info` + `text.infoStrong`. |
| state | variant | — and `checked`, `disabled` | `boolean` | `false` | hover `bg.hover`; focus `border.focus` + ring (CSS); selected (radio / checkbox) `bg.accentSubtle` + `border.accent`; disabled `bg.fieldDisabled` + `border.disabled`. |
| size | variant | `size` | `'md' \| 'compact'` | `'md'` | compact (radio only): padding `space.xs` / `space.sm`, gap `space.sm`, inline description + badge, status at the end. |

Accessibility: a `<label>` around a real radio / checkbox input (radio, checkbox, tile); `type="button"` is a toggle `<button aria-pressed>`. `checked` follows §19.1 (form control).

### RatingScale (735:459, page Controls) — batch 5
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| title / titleAr | text | `title` | `ReactNode` | — | `font.label.lg`; names the radiogroup. |
| hasSummary, summary / summaryAr | boolean + text | `hasSummary`, `summary` | | `true`, — | Bar `bg.unread`, `font.bodyStrong.xs text.onPrimarySubtle` (Arabic 14/20), `radius.sm`, padding `space.sm`. |
| — | — | `value`, `onChange`, `options` | `number \| string`, `(v) => void`, `{ value, label }[]` | | Handoff. |

Box `bg.surface` + `border.subtle`, `radius.md`, padding `space.md`, gap `space.md`; options spread (space-between). Accessibility: `role="radiogroup"` `aria-labelledby` the title; arrow keys move the selection (roving tabindex, reversed in RTL).

### FileItem (154:98, page File upload) — batch 5
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| fileName | text | `fileName` | `string` | — | `font.body.md`; stays as written (LTR isolate). |
| state | variant | `status` | `'uploaded' \| 'uploading' \| 'error'` | `'uploaded'` | Handoff `file.status`. uploaded: `file-text` + size meta + `trash-2`; uploading: meta "Uploading… n%" + ProgressBar md + `x`; error: `border.error`, `circle-alert` `icon.error`, meta `text.error` + `refresh-cw`. Icon `fileItem.iconSize`, action `fileItem.actionSize`. |
| — | — | `meta`, `progress`, `onAction` | `ReactNode`, `number`, `() => void` | | Meta text and progress are content (Figma hard-codes them). Action names: "Remove file" / "Cancel upload" / "Retry upload" (Arabic ours). |

Note: Figma names it `state`; the handoff uses `status` (data state). Code follows the handoff (F89).

### TagInput (237:363, page Badge) — batch 5
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| label / labelAr | text | `label` | `ReactNode` | — | `font.label.lg`. |
| — | — | `value`, `onChange`, `placeholder`, `addLabel` | `string[]`, `(tags) => void`, `string`, `string` | | Handoff: TextInput md (no label) + Button secondary md "Add" (Enter adds) + Tags wrapping below, gap `space.xs`. F34 (states) open. |

### Avatar (63:543, page Avatar) — batch 5
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| initials / initialsAr | text | `initials` | `string` | from `name` | label.xs (3xs, 2xs) · label.md (xs, sm) · label.lg (md, lg) · title.sm (xl) · title.lg (2xl) · heading.lg (3xl). Arabic min 14. |
| hasStatus | boolean | `status` | `'online' \| 'offline'` | — | Handoff `status`; AvatarStatus at the bottom end, `avatar.statusSize.*`. |
| type | variant | `type` | `'initials' \| 'icon' \| 'image'` | `'initials'` | image: `src`, placeholder `bg.neutralSubtle` + `user` `icon.subtle`. |
| variant | variant | `variant` | `'subtle' \| 'solid'` | `'subtle'` | subtle `bg.infoSubtle` + `text.info`; solid `bg.info` + `text.onPrimary` (image ignores it). |
| size | variant | `size` | `'3xs' … '3xl'` | `'md'` | `avatar.size.*` 20–96, icon `avatar.iconSize.*`. |
| — | — | `name`, `src` | `string` | | Handoff: always pass `name` (alt / aria-label). |

### ProgressSummary (244:193, page Progress) — batch 5
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| title / titleAr | text | `title` | `ReactNode` | — | `font.title.lg`. |
| description / descriptionAr, hasDescription | text + boolean | `description`, `hasDescription` | | —, `true` | `font.body.md text.secondary`. |
| value / valueAr | text | `value` | `number` | — | Percent (Latin); drives the ProgressBar. |
| valueLabel / valueLabelAr | text | `valueLabel` | `ReactNode` | — | summary only, `font.body.xs text.secondary` (Arabic 14/20). |
| hasAction | boolean | `hasAction`, `action` | `boolean`, `ReactNode` | `true`, — | Exposed Link (handoff `action={<Link…>}`). |
| layout | variant | `layout` | `'question' \| 'summary'` | `'question'` | question: "Progress:" + value line; summary: big value `font.heading.sm text.link` at the end. Card `bg.surface`, `elevation/card` (no token), padding `space.lg`. |

### BreakdownItem (650:54, page Result parts) — batch 5
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| title / titleAr | text | `title` | `ReactNode` | — | `font.bodyStrong.lg`. |
| subtitle / subtitleAr, hasSubtitle | text + boolean | `subtitle`, `hasSubtitle` | | —, `true` | `font.body.xs text.secondary` (Arabic 14/20). |
| — | — | `score`, `scoreTone`, `progress` | `string`, Badge tone, `number` | —, `'info'`, — | Handoff: score Badge subtle (tone by score), ProgressBar md. |

## Not in Figma yet
| Set | What the handoff asks for | Handoff section | Status |
|---|---|---|---|
| Link | `external` (opens in a new tab, `external-link` icon) | §5 Link | Not built; use `hasTrailingIcon` + `trailingIcon` and native `target`. |
| IconButton | `isLoading` (swap the icon to `loader-circle`) | §5 IconButton | Not built (no Figma property). |
| TextInput | HTML input type (`email`, `password`, `search`…) — the Figma `type` prop (default / iconInside / phone) has the same name | §7 SignIn, Settings | Open for Ahmed and Hani: name for the HTML type. The sandbox renders `text` (`tel` for phone). |
| FileUpload | `label`, `maxFiles`, `maxSize` | Extras (12 Nov) | Not built (no Figma property); native `accept` and `multiple` pass through. |
| SegmentedProgress | `label` ("Progress") | §5 Progress | Not built: Figma's title is fixed copy. |
| NotificationItem | `href`, `dateTime` | Notifications (12 Nov) | Built (handoff). |
| Toast | `onDismiss`, `action.onClick` | Toast (Alert page) | Built (handoff). |
| NumberInput | Arabic `aria-label`s for − / + | §5 NumberInput | Done 12 Dec: "تقليل" / "زيادة" when the field is RTL (our translation, flag for the content owner). |
