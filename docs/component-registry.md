# Component registry

Figma property → code prop, for every component set on the "— Components —" pages. Filled **batch by batch** (see `docs/component-build-plan.md`), never all at once. A component is built only from its section here.

Sources: the Figma snapshot `docs/figma/component-sets.txt` (property names and values) and the front-end handoff `docs/source/frontend-handoff.md` (agreed APIs and accessibility). **The handoff is not in this folder yet; no section is filled until it is.**

> **Charts are reference SVG; swap for the chosen library.** (Batch 10: BarChart, BarChartColumn, LineChart, PieChart, RadarChart, StatusBar, ComparisonBarChart, PillarWheel are plain SVG / CSS drawn from data props. Front-end hasn't chosen a chart library; keep the props, data tables and tokens when swapping.)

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
| helperText / helperTextAr, hasHelperText | text + boolean | `helperText`, `hasHelperText` | `string`, `boolean` | —, `false` | Linked with `aria-describedby`. In `state=error` it is the error message (Figma 20 Dec): `error={true}` shows `helperText` in `text.error`, even when `hasHelperText` is false. Same in Select and Textarea. |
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
| value | text | `value` | `string \| number` | — | Before the label on one line (`font.bodyStrong.md`); identifies the option. Scores stay Latin. |
| label / labelAr | text | `label` | `ReactNode` | — | `font.body.md text.secondary` (Arabic `font.ar.body.md`); selected `text.onPrimary`. |
| state | variant | — | — | — | `selected` comes from RatingScale (`value`, batch 5) through context; hover / focus are CSS. |

Accessibility: `role="radio"` + `aria-checked` inside RatingScale's `role="radiogroup"` (handoff §7); arrow keys belong to RatingScale. Segment of RatingScale (16 Dec): 48 high (no token), 1px `border.default` divider on the start side, default `bg.surface`, hover `bg.hover`, selected `bg.primary` + `text.onPrimary`, focus ring.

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

Accessibility: the letter is decorative; the tag's accessible name is "{type name} {label}" ("Pillar P3"; Arabic type names are our translation). Letter boxes 20 / 32 have no token (sm was 16 until 16 Dec).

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
| variant | variant | `variant` | `'solid' \| 'dashed'` | `'solid'` | §19.4 (`style` → `variant`). 1px `border.divider` (20 Dec; was `border.subtle`); Figma dash 4/4, CSS `dashed`. |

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
| date / dateAr | text | `date` | `ReactNode` | — | `font.body.2xs`. Dates in Latin digits in RTL too (Mustafa #23, 13 Dec). |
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
| type | variant | `type` | `'count' \| 'dot'` | `'count'` | count: 20 high, min 20 wide (no token, 16 Dec), padding `space.2xs`, `font.label.xs text.onPrimary`; dot 8. `bg.error`, 1.5px `bg.surface` ring (C1-4, no token). |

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
| hasCount, count / countAr | boolean + text | `hasCount`, `count` | `boolean`, `ReactNode` | `false`, — | 20 pill `tab.countSize`, `bg.primarySubtle`, `font.label.xs text.link` (Arabic 14/20); in the accessible name ("Missions, 3 items"). |
| variant | variant | `variant` | `'segmented' \| 'underline'` | from Tabs, else `'segmented'` | segmented: 36 high, padding `space.sm`, selected `bg.surface` + `border.subtle` + `elevation/1`. underline: padding `space.md` / `space.sm`, `text.secondary`; selected `font.title.xs text.link` + 2px `border.info` indicator. |
| state | variant | — | — | — | selected from Tabs context (`value`, batch 8); focus is CSS (`focus/ring`). |
| — | — | `value` | `string` | — | Handoff `<Tab value>`. |

Accessibility: `role="tab"`, `aria-selected`, roving `tabIndex` (Tabs owns the tablist and arrow keys, batch 8).

### PaginationItem (147:63, page Pagination) — batch 4
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| label / labelAr | text | `children` | `ReactNode` | — | `font.body.md`. Page numbers as content, Latin digits (Mustafa #23; Figma RTL changed 13 Dec). |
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
| state | variant | `state` | `'complete' \| 'current' \| 'upcoming'` | `'upcoming'` | complete `bg.primary` + `check` (`stepper.iconSize`) `icon.onPrimary`; current `bg.primary` + 2px `bg.primary` ring, number `text.onPrimary` (16 Dec); upcoming 1px `border.default`, `text.secondary`. Data state (handoff `state`). |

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
| icon | instance swap | `icon` | `LucideIcon` | `Layers` (tile) | `type="tile"`: 20, `icon.subtle` / selected `icon.info`. `type="button"`: shown only when given. |
| hasIcon | boolean | `icon` (given) | | `false` | 20 Dec: `type="button"` leading icon 16 (no token), `currentColor` = the label colour (`text.primary`, `text.onPrimary` selected, `text.disabled`); icon + label centred, gap `space.xs`. |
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

Box `bg.surface` + `border.subtle`, `radius.md`, padding `space.md`, gap `space.md`; options = one joined row (1px `border.default`, `radius.sm` outer corners, equal segments; 16 Dec). Accessibility: `role="radiogroup"` `aria-labelledby` the title; arrow keys move the selection (roving tabindex, reversed in RTL).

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

## Batch 6 (12 Dec)

Sources: Figma bindings read 12 Dec (every LTR variant of the 10 sets except SortableItem, read for 9 of 11; RTL text styles) and handoff Result parts (22 Nov), §9 Disclosure neutral (29 Nov), Disclosure section / GapCard compact (1 Dec), Table (12 Nov), Card (23 Nov, 7 Dec: `badgePosition`), SettingsLinkCard (23 Nov, 7 Dec: `hasAction=false`), SortableItem (19 Nov). Slots (`content`, `sections`, `bullets`) are `children`.

### Disclosure (652:38, page Result parts) — batch 6
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| title / titleAr | text | `title` | `ReactNode` | — | accent / neutral `font.title.xs`; section `font.title.md`. |
| content (slot) | slot | `children` | `ReactNode` | — | Panel `bg.surface`, padding `space.md`, gap `space.xs`. |
| hasCount | boolean | `hasCount`, `count` | `boolean`, `ReactNode` | `false` | section: Badge subtle neutral. |
| hasAction | boolean | `hasAction`, `action` | `boolean`, `ReactNode` | `false` | section: exposed Button secondary md on the end. |
| tone | variant | `tone` | `'accent' \| 'neutral' \| 'section'` | `'accent'` | accent `bg.accentSubtle` + `border.accentSubtle`, `text.accent`, chevron end; neutral `bg.surface` + `border.subtle`; section: chevron at the start (right / down), collapsed `bg.surfaceSunken`, expanded `bg.surface` + `border.default` + `borderWidth.accent` start, padding `space.md`. |
| isExpanded | variant | `isExpanded` (+ `defaultExpanded`, `onExpandedChange`) | `boolean` | `false` | Kept name (§ 23 Nov). |

Accessibility: the header is a `<button aria-expanded aria-controls>`; the action sits outside that button.

### GapCard (652:209, page Result parts) — batch 6
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| title / titleAr | text | `title` | `ReactNode` | — | default `font.title.sm`; compact `font.overline` in `text.error` / `text.success` (Arabic `font.ar.overline` 14/20). |
| hasPriority | boolean | `priority` | `ReactNode` | — | Handoff `priority`: Badge subtle info above the title (default layout). |
| sections (slot) | slot | `children` | `ReactNode` | — | default: section boxes (`bg.surfaceSunken`, `border.subtle`, padding `space.md`); compact: BulletItem sm list. |
| layout | variant | `layout` | `'default' \| 'compact'` | `'default'` | default padding `space.lg`, gap `space.md`; compact padding `space.md`, gap `space.xs`. |
| tone | variant | `tone` | `'neutral' \| 'error' \| 'success'` | `'neutral'` | Compact heading colour (§19.4 base `neutral`). |
| — | — | `tags`, `scores` | `ReactNode` | — | Handoff: footer Badge rows (tags neutral; scores Current info / Target success / Gap error). |

### RecommendationCard (652:282, page Result parts) — batch 6
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| title / titleAr | text | `title` | `ReactNode` | — | `font.title.xs`. |
| hasTags | boolean | `tags` | `ReactNode[]` | — | Handoff `tags`: Badges subtle neutral joined by "-" (`text.secondary`). |
| bullets (slot) | slot | `children` | `ReactNode` | — | BulletItem md list, gap `space.xs`. |

### TableHeaderCell (170:247, page Table) — batch 6
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| label / labelAr | text | `children` | `ReactNode` | — | `font.title.xs`. |
| type | variant | `type` | `'text' \| 'checkbox'` | `'text'` | checkbox: `table.checkboxColumnWidth`, centred, end border; `checked`, `onCheckedChange`, `checkboxLabel` ("Select all"). |
| sort | variant | `sort` | `'none' \| 'unsorted' \| 'ascending' \| 'descending'` | `'none'` | Sortable headers are buttons; `aria-sort` on the `<th>`; icons `chevrons-up-down` `icon.subtle` / `arrow-up` / `arrow-down` `icon.default`, 16; `onSort`. |
| align | variant | `align` | `'start' \| 'end' \| 'center'` | `'start'` | |

A `<th scope="col">`: height `table.headerHeight`, `bg.surfaceSunken`, bottom `border.default`, padding `space.md`, gap `space.xs`.

### CardHeader (193:458, page Card) — batch 6
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| title / titleAr | text | `title` | `ReactNode` | — | md `font.bodyStrong.lg`, lg `font.bodyStrong.xl`. |
| hasBadge | boolean | `badge` | `ReactNode` | — | Exposed Badge. |
| hasMenu | boolean | `hasMenu`, `menuLabel`, `onMenu` | | `false` | IconButton ghost sm `ellipsis-vertical`, name "More actions" (Arabic ours). |
| badgePosition | variant | `badgePosition` | `'below' \| 'end'` | `'below'` | end: in the title row before the menu. |
| size | variant | `size` | `'md' \| 'lg'` | `'md'` | Padding `space.md` top / inline, `space.xs` bottom; gap `space.sm`. |

### CardMeta (193:541, page Card) — batch 6
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| item1–3, hasThirdItem | instances + boolean | `children` | CardMetaItems | — | Any number (Figma shows 2–3). |
| layout | variant | `layout` | `'row' \| 'stacked'` | `'row'` | row gap `space.sm`; stacked gap `space.xs`; padding `space.xs` / `space.md`. |

### CardProgress (193:558, page Card) — batch 6
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| label / labelAr | text | `label` | `ReactNode` | — | `font.bodyStrong.xs text.secondary` (Arabic 14/20). |
| value / valueAr | text | `valueText` | `ReactNode` | — | `font.bodyStrong.xs text.info` at the end ("2/5 Submitted"). |
| — | — | `value`, `tone` | `number`, ProgressBar tone | —, `'neutral'` | Bar value (handoff: `success` at 100%). |

### CardActions (193:630, page Card) — batch 6
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| actions | variant | `children` | 1–2 Buttons | — | one: lg, fills; two: md, both fill, gap `space.md`. Padding `space.md` (one: top `space.xs`). |

### SettingsLinkCard (714:2471, page Card) — batch 6
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| title / titleAr | text | `title` | `ReactNode` | — | `font.bodyStrong.md text.onPrimarySubtle`. |
| description / descriptionAr, hasDescription | text + boolean | `description`, `hasDescription` | | —, `true` | `font.body.xs text.secondary` (Arabic 14/20). |
| icon | instance swap | `icon` | `LucideIcon` | `Users` | 32 (no token) `icon.info`. |
| hasAction | boolean | `hasAction`, `action`, `href` | `boolean`, `ReactNode`, `string` | `true` | Off: the whole card is one `<a href>` with hover `bg.hover` and focus ring (handoff 7 Dec). |

`bg.unread`, `border.infoSubtle`, `radius.md`, padding and gap `space.md`.

### SortableItem (235:228, page Sortable list) — batch 6
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| title / titleAr | text | `title` | `ReactNode` | — | nav / item `font.bodyStrong.md text.secondary` (nav selected `font.title.xs text.primary`). |
| question / questionAr | text | `title` (row) | | | row: `font.body.sm text.primary`. |
| description / descriptionAr, hasDescription | text + boolean | `description`, `hasDescription` | | —, `true` | nav: `font.body.xs text.secondary` (Arabic 14/20). |
| hasBadges | boolean | `badges` | `ReactNode` | — | row: exposed Badges. |
| hasDragHandle | boolean | `hasDragHandle` | `boolean` | `true` | `grip-vertical` 16 `icon.subtle`; a button "Reorder {title}" (Arabic ours). |
| hasEditAction / hasDeleteAction | booleans | `onEdit`, `onDelete` (+ `hasEditAction`, `hasDeleteAction`) | | `true` | IconButton ghost sm pencil (`icon.subtle`) / trash-2 (`icon.error`). |
| — | — | `nodeIcon` | TreeNodeIcon type | — | item variant (handoff: exposed `nodeIcon`). |
| variant | variant | `variant` | `'nav' \| 'row' \| 'item'` | `'nav'` | nav: `bg.surfaceSunken`, padding `space.sm` / `space.md`; row: handle + card (`bg.surface`, `border.default`, padding `space.sm`); item: `bg.surfaceSunken`, padding `space.lg` / `space.sm`, gap `space.xs`. |
| state | variant | `isSelected`, `isDragging` | `boolean` | `false` | hover is CSS (nav / item `bg.hover`, row card `border.strong`); selected nav = `bg.unread` + 3px `border.selected` start (F5, no token), item = `bg.unread` + 2px `border.info` start; dragging = `bg.surface` + `elevation/2` (no token). Row has no selected variant. |

Drag-and-drop logic belongs to the list (product code); the handle is keyboard-reachable.

## Batch 7 (12 Dec)

Sources: Figma bindings read 12 Dec (key variants of every set; TreeItem outline / builder × levels × states sampled; RTL text styles) and handoff TreeItem (19 Nov), Sidebar (11 Nov), Activity & RACI (12 Nov), MetricCard (1 Dec, 7 Dec), BarListItem (7 Dec), Analysis parts (StatusTrend, AnalysisListItem), Alert (Extras 12 Nov, 22 Nov actions), EmptyState (Extras), FeaturedIcon (helper, built 12 Dec). Arabic text is never below 14px.

### TreeItem (466:771, page Tree) — batch 7
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| title / titleAr | text | `title` | `ReactNode` | — | `font.body.md text.primary`. |
| description / descriptionAr, hasDescription | text + boolean | `description`, `hasDescription` | | —, `true` | `font.body.xs text.secondary` (Arabic 14/20). |
| hasChildren | boolean | `hasChildren` | `boolean` | `true` | Chevron 16 `icon.subtle`; the 16 toggle space stays without children. |
| hasLeadingIcon | boolean | `icon` | TreeNodeIcon type | — | Handoff `icon={<TreeNodeIcon…/>}`. The node's type, never its level (decision 20 Dec); StructureTree passes `node.type`. |
| hasDragHandle | boolean | `hasDragHandle` | `boolean` | `false` | builder level 1. |
| hasCount | boolean | `count` | `ReactNode` | — | Badge subtle info on the end. |
| variant | variant | `variant` | `'outline' \| 'builder'` | `'outline'` | outline: chevron at the start (right / down), indent 0 / 16 / 32 / 48; builder: chevron at the end (down / up), level 1 boxed `bg.surfaceSunken` padding `space.sm`, indent 0 / 32 / 48 / 64. |
| level | variant | `level` | `1 \| 2 \| 3 \| 4` | `1` | `aria-level`. |
| isExpanded | variant | `isExpanded` | `boolean` | `false` | `aria-expanded` (when it has children). |
| state | variant | `isSelected` | `boolean` | `false` | hover `bg.hover`, focus `focus/ring` (CSS); selected `bg.unread` + 2px `border.info` start. |

Accessibility: `role="treeitem"` in a `role="tree"` (StructureTree, batch 9 pattern); `aria-selected`; the tree owns the arrow keys.

### ActivityItem (251:33, page Activity & RACI) — batch 7
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| meta / metaAr | text | `meta` | `ReactNode` | — | comment `font.bodyStrong.md text.link`; update / change `font.body.md text.secondary` after the type Badge. |
| text / textAr | text | `children` | `ReactNode` | — | `font.body.md`. |
| changes (slot) | slot | `changes` | `ReactNode` | — | ChangeLines (type change). |
| type | variant | `type` | `'comment' \| 'update' \| 'change'` | `'comment'` | update / change show a Badge subtle info; label `badge` (handoff `badge`). |
| — | — | `dateTime` | `string` | — | Handoff: the date in `<time datetime>`. |

An `<li>` (in an `<ol>`, newest first): `bg.surface`, `border.subtle`, `radius.md`, padding `space.sm` / `space.md`, gap `space.2xs`.

### MetricCard (251:74, page Activity & RACI) — batch 7
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| label / labelAr | text | `label` | `ReactNode` | — | `font.bodyStrong.md text.secondary`. |
| value / valueAr | text | `value` | `ReactNode` | — | card / outline `font.title.lg`; tinted `font.heading.md`; colour by tone. |
| detail / detailAr, hasDetail | text + boolean | `detail`, `hasDetail` | | —, `false` | `font.body.md text.secondary`. |
| hasHelp | boolean | `hasHelp`, `helpLabel`, `onHelp` | | `false` | `circle-question-mark` 16 button before the label (opens a Tooltip). |
| hasProgress | boolean | `progress` | `number` | — | Handoff `hasProgress progress={52}`: ProgressBar sm under the value. |
| tone | variant | `tone` | `'neutral' \| 'success' \| 'warning' \| 'error' \| 'info' \| 'brand' \| 'accent'` | `'neutral'` | card: value `text.<tone>` (neutral `text.primary`); tinted: `bg.<tone>Subtle`, value `text.infoStrong` / `text.brand` / `text.accent` / `text.success`. |
| surface | variant | `surface` | `'card' \| 'tinted' \| 'outline'` | `'card'` | card: `elevation/card` (no token), padding `space.md`, gap `space.2xs`; tinted: horizontal, padding `space.md` / `space.lg`, gap `space.sm`, `radius.lg`; outline: `bg.surface` + `border.info`. |

### BarListItem (251:100, page Activity & RACI) — batch 7
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| label / labelAr | text | `label` | `ReactNode` | — | `font.bodyStrong.md`. |
| value / valueAr | text | `value` | `ReactNode` | — | `font.title.xs` on the end. |
| — | — | `progress` | `number` | — | Bar value 0–100. |
| hasPlanMarker | boolean | `plan` | `number` | — | Handoff: plan marker at that %, 3 wide (no token, F6 kind) in `chart.series.1`, 4 above and below the bar. |
| hasMeta, caption / captionAr | boolean + text | `caption` | `ReactNode` | — | Meta row: caption `font.body.md text.secondary`. |
| hasDelta | boolean | `delta` | `ReactNode` | — | Badge subtle in the bar tone at the end of the meta row. |
| tone | variant | `tone` | `'neutral' \| 'success' \| 'warning' \| 'error'` | `'neutral'` | ProgressBar tone (§19.4 base `neutral`). |
| size | variant | `size` | `'md' \| 'sm'` | `'md'` | ProgressBar md / sm. |

### RaciRow (251:169, page Activity & RACI) — batch 7
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| variant | variant | `variant` | `'header' \| 'row' \| 'note'` | `'row'` | A `<tr>`: header `bg.surfaceSunken` with R / A / C / I `font.title.xs text.link` in `<abbr title>`; row: action `font.bodyStrong.md` + 4 RaciCells; note: one text across the 4 cells (`font.bodyStrong.md text.link`). |
| action / actionAr, columnLabel | text | `children` | `ReactNode` | — | First cell (header: column label `font.title.xs`). |
| — | — | `cells` | `RaciCell state[4]` | — | Row values in R, A, C, I order. |
| note / noteAr | text | `note` | `ReactNode` | — | variant note. |

Row: `border.subtle`, `radius.sm`, padding `space.sm`, cells 48 wide (handoff). Arabic abbreviation titles are our translation.

### StatusTrend (1507:94, page Analysis parts) — batch 7
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| dots (slot) | slot | `statuses` | StatusTrendDot tone[] | — | Row of dots, gap `space.2xs`. |
| — | — | `label` | `string` | — | Text for screen readers (the dots are decorative), e.g. "Last 3 periods: on track, delayed, on track". |

### AnalysisListItem (1507:447, page Analysis parts) — batch 7
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| code / codeAr | text | `code` | `string` | — | `font.label.sm text.secondary`, Latin (F4 rule; Arabic starts with U+200F). |
| title / titleAr | text | `title` | `ReactNode` | — | `font.bodyStrong.md`. |
| hasLinks, links / linksAr | boolean + text | `links` | `ReactNode` | — | `font.label.md text.secondary`. |
| hasSecondaryStatus, hasPerformance | booleans | `status`, `secondaryStatus`, `performance` | `ReactNode` | — | Exposed Badges (handoff `status performance`). |
| — | — | `source` | `ReactNode` | — | CardMetaItem status (handoff `source`). |
| state | variant | `isSelected` | `boolean` | `false` | selected `bg.unread` + 1px `border.info`. |
| isClosing | variant | `isClosing` | `boolean` | `false` | 3px `border.warning` start (F5 kind, no token). F15 open. |

Accessibility: an option in a listbox or a link row (the list decides); `aria-current` / `aria-selected` from the list.

### Alert (150:120, page Alert) — batch 7
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| title / titleAr, hasTitle | text + boolean | `title` | `ReactNode` | — | `font.bodyStrong.md`. |
| description / descriptionAr | text | `description` | `ReactNode` | — | `font.body.md text.primary`. |
| hasAction | boolean | `action` | `ReactNode` | — | Button sm: info `secondary`, success `successSubtle`, warning `warningSubtle`, error `errorSubtle` (Figma; handoff 22 Nov). |
| isDismissible | boolean | `isDismissible`, `onDismiss` | | `false` | `x` `alert.dismissSize`, name "Dismiss" / "إغلاق" (ours). |
| tone | variant | `tone` | `'info' \| 'success' \| 'warning' \| 'error'` | `'info'` | `bg.<tone>Subtle` + 1px `border.<tone>`, icon (`info` · `circle-check` · `triangle-alert` · `circle-alert`) `alert.iconSize` `icon.<tone>`. |

`role="status"` (info, success) / `role="alert"` (warning, error). Padding `space.sm` / `space.md`, gap `space.sm`, `radius.md`.

### EmptyState (156:792, page Empty state) — batch 7
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| title / titleAr | text | `title` | `ReactNode` | — | `font.title.sm`. |
| description / descriptionAr | text | `description` | `ReactNode` | — | `font.body.md text.secondary`. |
| hasAction | boolean | `action` | `ReactNode` | — | Button primary md. |
| surface | variant | `surface` | `'plain' \| 'bordered'` | `'plain'` | bordered: `bg.surface`, 2px dashed `border.subtle` (Figma 6 / 4; CSS `dashed`), `radius.md`. |
| — | — | `icon` | `LucideIcon` | — | FeaturedIcon brand (handoff). |

Padding `space.2xl` / `space.lg`, gap `space.md`, centred.

### SidebarItem (107:948, page Sidebar) — batch 7
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| label / labelAr | text | `label` | `ReactNode` | — | `font.body.md text.inverse`; selected `font.bodyStrong.md`; one line, truncates. |
| icon | instance swap | `icon` | `LucideIcon` | — | `sidebarItem.iconSize` `icon.inverse` (required, handoff). |
| hasBadge | boolean | `badge` | `ReactNode` | — | Badge subtle neutral. |
| hasChevron, chevron | boolean + swap | `isExpanded` (+ children) | `boolean` | — | Parent: chevron `sidebarItem.chevronSize`, down closed / up open, `aria-expanded`. |
| level | variant | `level` | `1 \| 2` | `1` | 2: start padding `sidebarItem.paddingInlineStart.nested`. |
| state | variant | `isSelected` | `boolean` | `false` | hover `bg.inverseHover`, focus `focus/ringInverse` (CSS); selected `bg.inverseSelected` + Medium + `aria-current="page"`. |
| isCollapsed | variant | `isCollapsed` | `boolean` | `false` | Icon only (44 wide, label in a Tooltip; the name stays as `aria-label`). §19.4 name. |
| — | — | `href` | `string` | — | A link (handoff). |

36 high (`control.height.md`), `radius.md`, padding `space.sm`, gap `space.sm`; on `bg.inverse`.

## Batch 8 (12 Dec)

Sources: Figma bindings read 12 Dec (every variant's structure; inner parts of the overlays) and handoff §5 Tabs, Breadcrumb, Pagination, Stepper (Extras, 23 / 26 Nov), Modal · ConfirmDialog · Drawer (12 Nov, 29 / 30 Nov), Menu (11 / 22 / 29 Nov), FormFooter (19 / 23 Nov), Tooltip (29 Nov). Overlay behaviour (focus in, trap, return, Esc, backdrop) is tested by keyboard in LTR and RTL.

### FormFooter (239:122, page Page header & footer) — batch 8
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| hasCancelAction / hasSecondaryAction / hasPrimaryAction | booleans | `cancelAction`, `secondaryAction`, `primaryAction` | `ReactNode` | — | Exposed Buttons lg (handoff 19 Nov), gap `space.md`, on the end. |
| hasMessage, message / messageAr | boolean + text | `message` | `ReactNode` | — | `font.body.md`, fills the start. |
| hasMeta, meta (slot) | boolean + slot | `meta` | `ReactNode` | — | Start, gap `space.xl`. |
| layout | variant | `layout` | `'bar' \| 'inline'` | `'bar'` | bar: `bg.page`, top `border.subtle`, padding `space.md` / `topBar.paddingInlineEnd`, sticky bottom; inline: no padding, background or border. |

### Breadcrumb (98:110, page Breadcrumb) — batch 8
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| (dir only) | — | `items`, `maxItems` | `{ label, href? }[]`, `number` | —, `4` | Handoff: `<nav aria-label="Breadcrumb"><ol>`; separator "›" `text.secondary` `aria-hidden`, gap `space.xs` (U+203A mirrors in RTL); last item current; more than `maxItems`: first + "…" (Menu of the hidden levels) + last two. |

### Tabs (94:133, page Tabs) — batch 8
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| count | variant | — | — | — | The tabs you pass (handoff 15 Nov). |
| variant | variant | `variant` | `'segmented' \| 'underline'` | `'segmented'` | segmented track `bg.surfaceSunken`, `radius.sm`, padding `space.2xs` / `space.xs`; underline: gap `space.2xs`, bottom `border.subtle`. |
| — | — | `value`, `onChange`, `aria-label`, `children` | | | Handoff. `role="tablist"`, roving tabindex, ← → (reversed in RTL), Home / End. Panels belong to the page (`role="tabpanel"`). |

### Pagination (147:94, page Pagination) — batch 8
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| (dir only) | — | `page`, `pageCount`, `onPageChange` | `number` | — | Handoff: `<nav aria-label="Pagination">`, Previous · pages · Next (PaginationItems), `aria-current="page"`; more than 7 pages: 1 … p−1 p p+1 … last; the ellipsis isn't clickable; Previous / Next disabled at the ends. Page numbers in Latin digits in both languages (Mustafa #23, 14 Dec). |

### Stepper (152:68, page Stepper) — batch 8
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| steps (slot) | slot | `steps` | `{ label, description? }[]` | — | Handoff `steps`; StepItems built from it. |
| orientation | variant | `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | horizontal: stacked StepItems with 2px connectors (no token) `bg.primary` (done) / `border.default`, centred on `stepper.indicatorSize`, gap `space.sm`; vertical: inline StepItems, gap `space.md`. |
| count | variant | — | — | — | The steps you pass. |
| — | — | `activeStep` | `number` | `0` | Handoff; earlier steps complete, later upcoming. |

An `<ol>` with `aria-label`; the current step has `aria-current="step"`.

### Modal (199:326, page Modal) — batch 8
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| title / titleAr | text | `title` | `ReactNode` | — | `font.title.lg`; `aria-labelledby`. |
| hasOverline, overline | boolean + text | `overline` | `ReactNode` | — | `font.overline text.secondary` above the title. |
| hasIcon | boolean | `icon` | `ReactNode` | — | Exposed EntityTag lg before the title. |
| hasBadge | boolean | `badge` | `ReactNode` | — | Exposed Badge before the close button. |
| body (slot) | slot | `children` | `ReactNode` | — | Padding `space.xl`, gap `space.md`, top `border.subtle`. |
| hasFooter, hasSecondaryAction | booleans | `footer` / `secondaryAction`, `primaryAction` | `ReactNode` | — | Footer: top `border.subtle`, padding `space.md` / `space.xl`, actions on the end, gap `space.md` (Cancel ghost + primary md). `footer={null}` for split modals. |
| size | variant | `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'sm'` | 560 / 784 / 960 / 1440 (no tokens; F71 kind). |
| — | — | `open`, `onClose`, `initialFocus` | `boolean`, `() => void`, ref | | Handoff behaviour: `role="dialog"`, `aria-modal`; focus to the first field on open, trapped, back to the trigger; Esc, ✕ and backdrop close. Centred in the viewport. |

`bg.surface`, `radius.lg`, `elevation/card`; header padding `space.lg` / `space.xl` / `space.md`, gap `space.sm`; close IconButton ghost sm "Close" / "إغلاق" (ours). Backdrop `bg.backdrop`.

### ConfirmDialog (199:433, page Modal) — batch 8
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| title / titleAr | text | `title` | `ReactNode` | — | `font.title.lg`. |
| message / messageAr | text | `message` | `ReactNode` | — | `font.body.sm text.secondary` (Arabic 14); `aria-describedby`. |
| tone | variant | `tone` | `'success' \| 'warning' \| 'neutral' \| 'error'` | `'neutral'` | FeaturedIcon in the tone (neutral → warning, as Figma; Alaa 21 Dec, F209); confirm Button `error` for error (§19.4), else `primary`. |
| — | — | `confirmLabel`, `cancelLabel`, `onConfirm`, `onCancel`, `open`, `icon` | | | Cancel `neutral` md + confirm, both fill, gap `space.lg`. `icon` is chosen per use; default per tone as the Figma variants: neutral circle-alert, success check, warning save, error user-x. |

448 (no token), padding `space.lg`, gap `space.md`, centred, `radius.lg`, no shadow. `role="alertdialog"`; focus on Cancel for `tone=error` only (destructive; F211, 21 Dec), else on confirm; Esc closes; backdrop does not.

### Drawer (199:510, page Modal) — batch 8
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| title / titleAr | text | `title` | `ReactNode` | — | `font.title.lg`. |
| body (slot) | slot | `children` | `ReactNode` | — | Padding `space.md`, gap `space.md`. |
| — | — | `secondaryAction`, `primaryAction`, `open`, `onClose` | | | Footer: two full-width Buttons md (neutral + primary), padding `space.md`, gap `space.xs`. |

440 wide (no token), full height, from the inline end (left in RTL), `border.subtle` on the inner edge, `elevation/2`. Header padding `space.sm` / `space.md`, bottom border, close IconButton. Behaviour as Modal.

### Tooltip (1091:37, page Tooltip) — batch 8
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| text / textAr, hasText | text + boolean | `content` | `ReactNode` | — | `font.body.md text.inverse`. Text only (handoff). |
| title / titleAr, hasTitle | text + boolean | `title` | `ReactNode` | — | `font.title.xs`. F17 decides whether these stay booleans. |
| hasList, list (8 slots) | boolean + slots | `list` | `ReactNode` | — | TooltipListItems (F16). |
| placement | variant | `placement` | `'top' \| 'bottom' \| 'start' \| 'end'` | `'top'` | start / end follow `dir`. Beak 12 × 6 (no token) on the side facing the trigger. |
| — | — | `children` | `ReactElement` | — | The trigger (must be focusable); gets `aria-describedby`. |

`bg.inverse`, `radius.md`, padding `space.sm` / `space.md`, gap `space.2xs`, max width `tooltip.maxWidth`. Opens on hover after 300 ms (no token) and on focus; closes on leave, blur and Esc. `role="tooltip"`.

### Menu (89:399, page Select) — batch 8
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| hasTitle, title / titleAr | boolean + text | `title` | `ReactNode` | — | `font.bodyStrong.xs text.secondary`, padding `space.sm` / `space.md`, bottom `border.subtle`. |
| hasSearch | boolean | `searchable`, `searchPlaceholder` | `boolean`, `string` | `false` | TextInput lg in a padded header (`space.sm`). |
| hasActions | boolean | `selectAllLabel`, `clearLabel` | `string` | — | multi only: Button secondary sm "Select all" + neutral sm "Clear", both fill, padding `space.xs`. |
| selection | variant | `selection` | `'single' \| 'multi'` | `'single'` | multi: MenuItems with checkboxes (`menuitemcheckbox`). |
| — | — | `items`, `value`, `onSelect`, `aria-label` | | | Items `{ value, label, … MenuItem props }`. |

`bg.surface`, `border.subtle`, `radius.md`, `elevation/1`; list padding `space.2xs`; rows full width (MenuItem sm). `role="menu"`: ↑ ↓ (wrap), Home / End, Enter / Space select, Esc closes, type-ahead on the first letters.

## Batch 9 (12 Dec)

Sources: Figma bindings read 12 Dec (every type of TableCell; Sidebar per product; inner parts) and handoff §5 Table, Sidebar (+ strategyWorkspace, 29 Nov), TopBar and notification panel, §7 PageHeader (22–26 Nov, 7 Dec), Card (12 Nov), FormulaBuilder (25 Nov), ProjectPerformanceCard (9 Dec). Logo / LogoMark are SVG assets exported from Figma, not components.

### FormulaBuilder (907:105, page Formula builder) — batch 9
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| expression (slot) | slot | `value` | `{ kind: 'parameter' \| 'operator' \| 'number'; label }[]` | — | A list (`ul`, `dir="ltr"` in RTL pages). Parameter = Badge info, operator = Badge warning, number = text. |
| mode | variant | `mode` | `'edit' \| 'readOnly'` | `'edit'` | readOnly: no toolbar, sunken box. |
| formula | text | `formula` | `string` | — | Preview line, LTR. |
| hasPreview, previewLabel / previewLabelAr | boolean + text | `hasPreview`, `previewLabel` | `boolean`, `ReactNode` | `true`, "Preview formula" / "معاينة المعادلة" | |
| hasValidation | boolean | `hasValidation`, `validationMessage` | `boolean`, `ReactNode` | `true` | Alert success in `aria-live="polite"`. |
| — (handoff) | — | `onRemoveToken`, `onAddParameter`, `onAddOperator`, `onAddFunction`, `onValidate`, `onPreview` | functions | — | Backspace / Delete on a focused token removes it (handoff a11y suggestion, to agree with Ahmed / Hani). |

### TableCell (171:265, page Table) — batch 9
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| type | variant | `type` | 19 values | `'text'` | text, avatar, badge, actions, menu, progress, checkbox, score, twoLine, select, icon, input, entity, link, progressDetail, scoreLevel, button, trend, labeledText. |
| align | variant | `align` | `'start' \| 'end'` | `'start'` | |
| state | variant | `isSelected` (+ CSS :hover) | `boolean` | `false` | |
| captionTone | variant | `captionTone` | `'secondary' \| 'error' \| 'warning'` | `'secondary'` | |
| text / textAr, title / titleAr, subtitle / subtitleAr | text | `text`, `title`, `subtitle` | | — | `hasTitle` (entity) = whether `title` is given. |
| score / scoreAr, scoreMax / scoreMaxAr, level / levelAr | text | `score`, `scoreMax`, `level` | `string`, `string`, `ReactNode` | — | Scores Latin in both directions (digits rule). |
| hasBadge, hasSecondaryBadge, hasCaption + caption / captionAr, hasLink | booleans | `badge`, `secondaryBadge`, `caption`, `link` | `ReactNode` | — | Exposed instances. |
| hasDeleteAction | boolean | `onDelete` | function | — | Also the delete action of `actions`. |
| — (in Figma the other buttons are removed from the cell) | — | `actions`, `deleteLabel` | `('view' \| 'delete' \| 'print')[]`, `string` | all three, "Delete" | TableField rows: only `delete`, named "Remove {row name}" (Figma docs 890:94; F191). |
| icon | instance swap | `icon`, `iconLabel` | `LucideIcon`, `string` | — | |
| hasSuffix, suffix / suffixAr | boolean + text | `suffix` | `ReactNode` | — | input type. |
| tags (slot) | slot | `tags` | `ReactNode` | — | EntityTags. |
| — (handoff) | — | `progress`, `checked`, `onCheckedChange`, `value`, `options`, `onValueChange`, `fieldLabel`, `onView`, `onPrint`, `onMenu`, `children` | | — | `fieldLabel` names the select, input or progress bar. link / button / trend take the exposed instance as `children`. |

### Card (193:703, page Card) — batch 9
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| content (slot) | slot | `children` | `ReactNode` | — | An `article`. |
| state | variant | `isSelected`, `isDisabled` (+ CSS :hover, :focus-within) | `boolean` | `false` | selected sets `aria-current="true"`. |
| surface | variant | `surface` | `'default' \| 'tinted'` | `'default'` | |

### Sidebar (108:214, page Sidebar) — batch 9
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| product | variant | `product` | `'insights' \| 'strategy' \| 'strategyWorkspace'` | `'insights'` | strategyWorkspace is an open question (handoff 29 Nov). |
| isCollapsed | variant | `isCollapsed`, `onCollapsedChange` | `boolean`, function | `false` | SidebarItems follow it through context. |
| hasConfiguration | boolean | `children` | `ReactNode` | — | Navigation content: SidebarItems and `SidebarSection`s; the Configuration section is a child. |
| — (handoff) | — | `user`, `workspace`, `license`, `helpHref`, `onUserMenu` | | — | Footer and workspace switcher (strategyWorkspace). |

### TopBar (213:67, page Top bar) — batch 9
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| title / titleAr, hasSubtitle + subtitle / subtitleAr | text | `title`, `subtitle` | `ReactNode` | — | |
| userName / userNameAr, userRole / userRoleAr | text | `user` | `{ name, role?, initials? }` | — | |
| hasUnread | boolean | `hasUnread`, `unreadCount` | `boolean`, `number` | `true`, `4` | |
| hasThemeToggle, hasLanguageSwitch | booleans | `hasThemeToggle`, `hasLanguageSwitch` | `boolean` | `true` | + `onNotifications`, `onThemeToggle`, `onLanguageSwitch`. |

### NotificationPanel (220:357, page Top bar) — batch 9
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| title / titleAr | text | `title` | `ReactNode` | "Notifications" / "الإشعارات" | h2. |
| list (slot) | slot | `children` | NotificationItems | — | |
| content | variant | `content` | `'list' \| 'empty'` | `'list'` | + `onMarkAllRead`, `viewAllHref`. |

### PageHeader (239:55, page Page header & footer) — batch 9
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| type | variant | `type` | `'default' \| 'detail'` | `'default'` | Handoff writes `variant`; code keeps the Figma name (rule 3). |
| title / titleAr, hasDescription + description / descriptionAr | text | `title`, `description` | `ReactNode` | — | h1. |
| hasBadge, hasStatusRow + statusRow, hasMeta + meta | booleans + slots | `badge`, `statusRow`, `meta` | `ReactNode`, `ReactNode`, `string[]` | — | meta joined by "·" ("،" in RTL). |
| hasViewToggle | boolean | `viewToggle` | `{ value, onChange }` | — | Radiogroup, icon-only items named. |
| hasControl, hasTertiaryAction, hasSecondaryAction, hasPrimaryAction | booleans | `control`, `tertiaryAction`, `secondaryAction`, `primaryAction` | `ReactNode` | — | |
| hasBackLink, hasBreadcrumb, hasAlert | booleans | `backLink`, `breadcrumb`, `alert` | `{ label, href }`, `ReactNode`, `ReactNode` | — | detail only. |

### ProjectPerformanceCard (1687:1271, page Card) — batch 9
| Figma property | Kind | Code prop | Type | Default | Notes |
|---|---|---|---|---|---|
| achievementTone | variant | `achievementTone` | `'success' \| 'warning' \| 'error'` | `'success'` | |
| — (handoff) | — | `title`, `status`, `parent`, `planned`, `actual`, `achievement` | | — | Labels fixed copy; Arabic achievement label from the handoff. |

## Batch 10a · Data display parts and cards (13 Dec)

Sources: Figma bindings read 13 Dec; handoff §5 / §7 (StatCard 19 Nov, ScoreCard 22 / 29 Nov), G12 / G13 (DateRange, RatingDisplay), §17 (StatusLegendItem, HeatmapCell, RadarLabel), §18 (MaturityStateCard, PillarWheelPoint).

| Set | Figma property → code prop |
|---|---|
| StatCard (142:135) | title / titleAr → `title` · value → `value` · hasSuffix + suffix → `suffix` · hasIcon → `hasIcon` (+ `icon`; info: icon.info, default chevron, 17 Dec) · hasBadge → `badge` · tone → `tone` · hasTrend + trend + trendLabel / trendValue → `trend: { direction, label, value }` (handoff shape) |
| ScoreCard (142:237) | title → `title` · hasMeta → `meta: { icon, label }[]` · tone → `tone` · state=selected → `isSelected` · (handoff) `score`, `progress`, `level` (Badge) |
| RatingDisplay (1386:1859) | value → `value` · showValue → `showValue` · (handoff) `max`, `label` (name "Priority 4 out of 5") |
| DateRange (1387:701) | startLabel / start, endLabel / end → same names · hasDuration → `duration` · (code) `startDateTime`, `endDateTime` |
| MaturityStateCard (1739:1954) | side → `side` · label, level → same · (handoff) `levelIndex`, `levelCount` |
| ChartLegendItem (144:167) | label → `label` · series → `series` (1–6) |
| StatusLegendItem (1673:984) | label → `label` · hasValue + value → `value` · hasPercent + percent → `percent` · tone → `tone` (14) · layout → `layout` |
| HeatmapCell (1686:1082) | count → `count` · isSelected → `isSelected` · severity → `severity` · intensity → `intensity` · name it with `aria-label` |
| RadarLabel (1682:917) | label → `label` · hasValue + value → `value` · tone → `tone` |
| PillarWheelPoint (1740:1266) | label, value → same · tone → `tone` · side → `side` (logical: start = label before the dot in reading order) |

## Batch 10b · Data display charts (13 Dec)

Charts are reference SVG; swap for the chosen library. Each chart is a `figure` named by `label`; the drawing is `aria-hidden` and a visually hidden table (`shared/ChartFigure`) carries the data (D1 A). Geometry is computed from the data (handoff §17); RTL mirrors as §17 / §18 say.

| Set | Figma property → code prop |
|---|---|
| BarChartColumn (1681:800) | value / valueAr → `valueLabel` (+ `value` 0–100 for the height) · label → `label` · hasValue → whether `valueLabel` is given · tone → `tone` · state=muted → `isMuted` · label (string): max 2 lines, then an ellipsis; a cut label is a tab stop with the full name in a Tooltip (16 Dec; same in BarChart `status`) |
| BarChart (1682:892) | palette → `palette` · hasThreshold + thresholdLabel → `threshold: { value, label }` · (data) `data: { label, values[], tone?, isMuted? }[]`, `series`, `max`, `step`, `format`, `label` |
| LineChart (690:742) | points → `data.length` (5 or 7) · hasValueLabels → `hasValueLabels` · (data) `data: { label, value }[]`, `min`, `max`, `label`, `valueLabel` |
| PieChart (144:130) | type → `type` · palette → `palette` · (data) `data: { label, value, tone? }[]`, `label` |
| RadarChart (1682:969) | axes → `data.length` (5 or 8) · (data) `data: { label, value, tone? }[]`, `showValues`, `rings`, `showScale`, `label` |
| StatusBarSegment (1673:996) | tone → `tone` · (data) `value` (its share) |
| StatusBar (1673:1011) | segments (slot) → `segments: { tone, value, label, text? }[]` (data, so the table can list them) · `label` |
| ComparisonBarRow (1685:936) | title, caption → same · hasActual → `hasActual` · variance → `variance` · varianceTone → `varianceTone` · (data) `target`, `actual`, `status` (Badge). A `tr`. |
| ComparisonBarChart (1685:1213) | rows (slot) → `children` (ComparisonBarRows) · (code) `label` (caption), `headers`, `ticks`. A real `table`. |
| PillarWheel (1740:1365) | value, label → same · hasLegend → `hasLegend` · (handoff §18) `pillars: { label, value, tone }[]` (4–8; position from the index), `statusLabels` |
| ChartCard (144:256) | chart (swap) → `children` · hasLegend → `legend: string[]` · hasCount → `count` · hasCaption + caption → `caption` · hasFilter → `filter` (Select) · (code) `title`. A `section` named by its title. |

## Patterns P1 · Layout and content blocks (13 Dec; registry backfilled 13 Dec)

Sources: Figma bindings read 13 Dec (cx-team connector); handoff §7 layout rules (AppShell, Panel, DetailSection). Patterns live in `sandbox/src/patterns/`.

| Set | Figma property → code prop |
|---|---|
| AppShell (370:253) | content slot → `children` (inside `<main id="main">`) · (code) `sidebar`, `topBar`, `skipLabel` (skip link "Skip to content") |
| SplitLayout (449:1153) | split → `split` · start / end slots → `start`, `end` |
| AuthHero (719:19) | headline → `headline` · hasDescription + description → `description` · visual slot → `visual` · tone → `tone` |
| AuthLayout (719:52) | form slot → `children` (in `<main>`) · (code) `hero` |
| Panel (367:20) | hasHeader + title → `title` (h2) · hasDescription + description → `description` · hasActions + actions → `actions` · hasNumber → `number` (Badge) · hasIcon → `icon` + `tone` (FeaturedIcon, default info, 20 Dec) · density → `density` · content slot → `children` |
| DetailItem (876:52) | label → `label` · value → `children` · valueType → `valueType` · score / scoreMax → same · hasLevel → `level` · hasNote + note → `note` · hasDivider → `hasDivider` · layout → `layout` · (code) `badge`, `surface` |
| DetailSection (877:466) | columns → `columns` · items → `children` (DetailItems in one `dl`) |
| FeedbackNote (1158:35) | title, message → same · hasMeta + meta → `meta` · hasStatus → `status` · hasResponse + responseTitle / responseText → `response: { title, text }` |
| TipCard (1265:418) | title, description → same · icon swap → `icon` |
| ListCard (1386:1102) | hasTitle + title → `title` · items slot → `children` · tone → `tone` · surface → `surface` |
| KpiCard (1623:52136) | hasOverline + overline → `overline` · title, meta, value, valueLabel → same · isExpanded → `isExpanded` + `onExpandedChange` · body slot → `children` |

## Patterns P2 · Lists, filters and summaries (13 Dec; registry backfilled 13 Dec)

Sources: Figma bindings read 13 Dec; handoff §7 (ListTemplate, Library, Result).

| Set | Figma property → code prop |
|---|---|
| QuestionItem (978:123) | number → `number` (Latin code "Q1") · text → `text` · hasBadge → `badge` · hasEditAction / hasDeleteAction → `onEdit`, `onDelete` (each shows its IconButton) |
| GroupedListGroup (943:41) | title → `title` (h3 with the disclosure button) · hasCount → `count` · isExpanded → `isExpanded` + `onExpandedChange` · items slot → `children` |
| GroupedList (978:267) | groups slot → `children` |
| FilterBar (369:44) | layout → `layout` · hasSearch → `search: { label, placeholder, value, onChange }` · filters slot → `children` · hasReset → `onReset` · (code) `label` names the search landmark |
| DataPanel (399:2764) | content=[table,empty] → `content` + `empty` · (code) `filterBar`, `pagination`, `resultCount` (announced, aria-live) |
| CardGrid (399:2027) | columns → `columns` · cards slot → `children` · hasPagination → `pagination` · (code) `label` |
| LevelItem (528:38) | label → `label` · level → `level` (1–5) |
| LibraryCard (818:6363) | kind → `kind` (`pillar`, `model`, `scoreScale`, `levelScale`, `template` 17 Dec) · (Figma fixed copy, code props) `title`, `badges`, `description`, `tags`, `meta`, `createdBy` (label + name), `updated`, `action`, `image` (template), `onMenu` · separators are 1px section borders in `border.divider` (17 Dec) |
| SummaryPanel (1690:243) | title → `title` · hasDescription + description → `description` · hasBadge → `badge` · value → `value` · visual → `visual` · footer slot → `footer` |
| StatRow (398:2002) | count → number of `children` (3–6 StatCards) |

## Patterns P3 · Data blocks (13 Dec)

Sources: Figma bindings read 13 Dec (cx-team connector); handoff §7 (ResultSummary 22 Nov), §17 (RoadmapChart geometry), §18 (Strategy House, VisionRoof, GoalColumn). Patterns live in `sandbox/src/patterns/`.

| Set | Figma property → code prop |
|---|---|
| ResultSummary (641:45) | title → `title` (h2) · hasStatus → `status` (Badge) · hasDescription + description → `description` · hasMeta + metaAuthor / metaDate → `meta: { author, date }` |
| StrategySummary (1353:128) | title, visionLabel, vision → same · currentLabel / currentValue → `current: { label, value }` · futureLabel / futureValue → `future` · pillarsLabel / pillarsCount + pillarChips slot → `pillars: { label, count, chips }` |
| VisionRoof (1739:1973) | hasOverline + overline → `overline` · vision → `vision` · hasMeta + period / counts → `period`, `counts` |
| GoalCell (1741:7) | text → `children` |
| GoalColumn (1741:32) | goals slot → `children` (GoalCells) · (code) `label` names the list |
| LevelLabel (1741:46) | label → `label` · icon swap → `icon` |
| StrategyHouse (1756:703) | tiers as data: `vision`, `missions`, `pillars: { label, goals }[]`, `initiatives: { title, icon, items }[]`, `enablers`, `values`, `levels` (tier names) |
| RoadmapGroup (1354:7) | label → `label` (heading level 3) |
| RoadmapChart (1354:328) | title, description → same · scale → number of `periods` (4 = year, 6 = quarter) · period1–6 → `periods` · rows slot → `groups: { label, rows: RoadmapBar[][] }[]` (bar `start`, `end` in periods, `progress` 0–100) · (code) `label`, `headers` for the data table |
| ProgressTreeItem (1355:209) | level → `level` · isExpanded → `isExpanded` + `onExpandedChange` · title → `title` · hasCodes → `codes` · hasMeta + meta → `meta` · hasDescription + description → `description` · hasStatus → `status` · value → `progress` (0–100) · children slot → `children` |

## Patterns P4 · Activity and analysis (13 Dec)

Sources: Figma bindings and text read 13 Dec (cx-team connector); handoff §7 (analysis editions).

| Set | Figma property → code prop |
|---|---|
| TimelineItem (1356:29) | time, title, actor → same · hasDescription + description → `description` · hasLineBefore / hasLineAfter → same |
| DayGroup (1356:52) | hasDay + day → `day` · date → `date` · count Badge → `count` |
| AlertItem (1441:1903) | tone → `tone` · title → `title` · hasDescription + description → `description` · hasDivider → `hasDivider` · (code) `toneLabel`, spoken before the title (the tone is only a colour bar) |
| AIInsightsPanel (1443:35) | layout → `layout` · title → `title` · hasMeta + meta → `meta` · hasRegenerate → `regenerateLabel` + `onRegenerate` · hasSummary + summaryLabel / summary → `summary: { label, content }` · hasInsights + insightsLabel + insights slot → `insights` · hasRecommendations + … → `recommendations` |
| CoverageGrid (1512:421) | rows slot → `rows: { year, chips: PeriodChipProps[] }[]` · (code, Figma has fixed copy) `scope`, `range`, `counts`, `hideLabel`, `legend`, `label` |
| AnalysisDetail (1513:383) | mode → `mode` · code, title → same · meta / source slots → `meta`, `source` · summary + heading, gapsHeading + gapsList, recommendationsHeading + recommendationsList → `summary`, `gaps`, `recommendations: { heading, content }` · isClosing → `isClosing` · hasFootnote + footnote → `footnote` · hasRelatedProjects + heading + list → `relatedProjects` · (code) `actions`, `endActions` |
| AnalysisCard (1514:489) | title → `title` (+ `type` Badge) · counts → `counts` · summary → `summary` (+ `summaryMore`) · gapsList, recommendationsList → `gaps`, `recommendations: { heading, list, more }` · hasRelated + relatedProjects → `related: { heading, action, content }` · (code) `statuses` |
| EditionTimelineEntry (1516:135) | type → `type` · periodLabel, periodDate, editionType, title, meta, summary → same · content slot → `children` · hasRailTop / hasRailBottom → same · (code) `actions`, `toggle`, `isExpanded` |
| EditionTimeline (1516:390) | entries slot → `children` · (code, Figma has fixed copy) `label`, `jumpLabel`, `year`, `jumps`, `legend`, `yearBadge` |
| FilterGroup (1520:23) | title, summary → same · icon swap → `icon` · fields slot → `children` |
| FilterPanel (1520:678) | isExpanded → `isExpanded` + `onExpandedChange` · groups slot → `groups` · chips slot → `chips` · (code) `label`, `search`, `toggleLabels`, `showingLabel`, `clearLabel`, `onClear` |

## Patterns P5 · Planning and libraries (13 Dec)

Sources: Figma bindings and text read 13 Dec (cx-team connector); handoff §7 Builders (StructureTree, NodeEditor, QuestionFields, ScalePreview, LibraryPicker), §17 (GanttChart geometry). Patterns live in `sandbox/src/patterns/`.

| Set | Figma property → code prop |
|---|---|
| GanttRow (1691:786) | barStyle, rowType, status → same · isExpanded → `isExpanded` + `onToggle` · title, caption → same · hasMeta + meta → `meta` · progress → `progress` (0–100) · (code) `start`, `end` (0–1 on the track) |
| LaneHeader (1754:595) | title → `title` (h3) · hasMeta + meta → `meta` · hasLink → `href` + `linkLabel` · (code) `icon` |
| GanttChart (1517:237) | layout → `layout` · lanes slot → editions: `lanes: EditionLane[]` (segments, cut-off dots, planned end) + `cutoffs`, `ticks`, `currentPeriod`, `today`, `strategyEnd`, `headers`; roadmap: GanttRows as `children` + `years`, `today` · (code) `label`, `legend` (`GanttLegend`) |
| StructureTree (469:337) | title → `title` · hasCount → `count` · items slot → `nodes` (data; node `type` picks the TreeNodeIcon, 20 Dec) · content=empty → `empty` · hasAddAction → `addLabel` + `onAdd` · (code) `treeLabel`, `selectedId`, `onSelect`, `defaultExpanded` |
| QuestionFields (475:117) | (fields as nodes) `question`, `helpText` (hasHelpText), `answerType` · hasEvidence + evidenceLabel → `evidenceLabel` + `evidence` (`EvidenceRow`s) |
| NodeEditor (476:481) | title, hasDescription + description → same · hasDeleteAction → `deleteLabel` + `onDelete` · fields slot → `fields` · hasChildren + childrenTitle → `childrenTitle` · hasAddChildAction → `addChildLabel` · childItems slot / emptyText (content) → `childItems` / `emptyText` |
| ScalePreview (528:83) | type → `type` · title, typeLine, rangeLine → same · levels slot → `levels` |
| LibraryItem (580:282) | layout → `layout` · state=selected → `isSelected` + `onSelectedChange` (hover, focus are CSS) · title → `title` · hasBadges + tags → `tags` · hasDescription + description → `description` · hasMeta + metaLabel → `meta` · hasPreviewAction → `previewLabel` + `onPreview` |
| LibraryPicker (581:820) | state → composition: results (`children`), noResults (`isEmpty` + `emptyTitle`), grouped (`filters` + `LibraryGroup`s), checklist (compact LibraryItems) · (code) `title`, `description`, `search`, `status`, `cancelLabel`, `addLabel`, `addDisabled` |

## Patterns P6 · Forms and dialogs (13 Dec)

Sources: Figma bindings and text read 13 Dec (cx-team connector); handoff §7 Forms and Scale editors, §9 Change Package (29 Nov), §10 Create New Strategy (30 Nov). ModalForm and ChangeElementDialog are one shell each, every Figma variant in a config file (step 09 D1 A).

| Set | Figma property → code prop |
|---|---|
| FormSection (638:253) | columns → `columns` · (Panel) `title`, `number`, `description` · fields → `children` (a field can span both columns with `nl-form-section__wide`) |
| FormPage (639:436) | pageHeader → `header` · sections slot → `children` · hasFooter → `footer` (a `form` element) |
| TableField (888:44) | title → `title` · hasCount → `count` · hasAddAction → `addLabel` + `onAdd` · table slot → `columns` (header cells) + `children` (rows) · state=empty → no children + `emptyText` · (code) `columnCount` |
| ToggleSection (888:287) | checked → `checked` + `onCheckedChange` · state=disabled → `disabled` · title, hasDescription + description → same · hasStatus → `status` · hasAction → `action` · content slot → `children` (shown when on) |
| ValueEntryRow (1623:52028) | mode → `mode` · label, hasHint + hint → same · value → `value` + `onValueChange` · (code) `currency` (the input addon) · hasPrevious + previous → `previous` |
| Composer (1623:52085) | hasLabel + label → `label` · hasNote + note → `note` · (code) `placeholder`, `value`, `onValueChange`, `submitLabel`, `onPost` (a form; Enter posts) |
| ModalForm (523:2068) | form → one configuration per form in `ModalForm.config.tsx` (size, title, body, submit); shell props `open`, `onClose`, `inline`, `size`, `title`, `secondaryAction`, `primaryAction`, `footer`; helpers `ModalFormColumns`, `StrategySplit`, `FormGroup` |
| ChangeElementDialog (1138:38968) | element + form → fields from `elementFields()` in `ChangeElementDialog.config.tsx` · mode → `mode` (add / edit: reason; revise: `request` + response; published: banner, read-only, Close) · (code) `labels`, `published`, `size` |

**Change types (16 Dec, for the ChangePackage template):** values `add | edit | delete`; labels Added · Edited · Deleted (AR مُضاف · مُعدَّل · محذوف) in badges, filter tabs and counters. The dialog titles and buttons keep the verb ("Add", "Edit change"): they are actions, not types.

## Not in Figma yet

- **Menu `selection="none"`** (13 Dec, code only): an action menu — plain `menuitem`s, no checked state. Used by table row menus and Breadcrumb's hidden levels.
- **Date field = TextInput pattern** (13 Dec; handoff §5, 12 Nov: not a new component): TextInput `iconInside` without a leading icon + Figma `hasTrailingIcon` + `trailingIcon` (calendar) made a button: `onTrailingIconClick` + `trailingIconLabel` "Choose date" (IconButton ghost sm, inline end; not rendered in read-only forms). Format "dd / mm / yyyy" (as the Strategy reference), shown in Latin digits in both languages (Mustafa #23, 14 Dec; replaces F148); typing accepts either digit set; impossible dates show an error on blur. Behaviour: `useDateField()` in `components/shared/dateField.ts`; helpers in `digits.ts`; preview sample `patterns/FormSection/dateFieldSample.tsx`. "Choose date" focuses and selects the field. **Calendar popover: not built** (front-end meeting list).
- **TextInput `onTrailingIconClick`, `trailingIconLabel`, `ref`** (13 Dec, code only; renamed from `trailingAction` to Figma's `trailingIcon` names): Figma's `trailingIcon` (default `icon/x`, an icon swap) becomes an IconButton when a click handler is given; `ref` reaches the input.
- **Read-only forms** (13 Dec, code only, `components/shared/readOnly.ts`): inside `ReadOnlyContext` (published ChangeElementDialog) TableCell `actions` / `menu`, TableField Add, TextInput trailing buttons, selectable chips and score Tabs render as values only; controls get `aria-readonly`, not `aria-disabled`.
- **Panel `number`** (13 Dec): Latin digits in both languages (Mustafa #23, 14 Dec; replaces F155).
- **TextInput add-on box** (13 Dec, fix): the `default` type draws its add-on only when it has an icon or text (it drew an empty box before).
- **StatCard `iconTone`** (13 Dec): the tone of the exposed FeaturedIcon (an instance override in Figma).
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
