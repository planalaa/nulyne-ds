# Naming

Approved by Ahmed and Hani 9 Nov 2026; Mustafa's sign-off is open (question #16). Names describe **purpose, not appearance**, and match code.

## Tokens
| Tier | Pattern | Examples |
|---|---|---|
| Primitives | category / ramp / step | `color/primary/600`, `space/16`, `radius/full` — never used directly, hidden from pickers |
| Semantic colour | property / roleVariantState (camelCase) | `bg/surfaceRaised`, `text/error`, `border/subtle`, `bg/primaryHover`, `bg/errorSubtle` — **no `color/` prefix** |
| Semantic other | category / step | `space/md`, `radius/sm`, `borderWidth/accent` |
| Typography | `font/*` text styles | `font/body/md`, `font/ar/title/lg` — `text/*` always means text colour |
| Component | component / property(+variant) | `button/padding/inlineStart/md`, `input/padding/inlineStart`, `control/height/md` (shared group) |

- Figma uses slashes; code and JSON use dots: `bg/surfaceRaised` = `bg.surfaceRaised`.
- CSS: `--nl-` prefix, kebab-case: `--nl-bg-surface-raised`. Every variable's WEB code syntax is `var(--nl-…)`.
- Direction: `inlineStart` / `inlineEnd`, never left / right (maps to CSS logical properties).
- Colour property groups: `bg`, `text`, `icon`, `border`. Numbered groups: `chart/series/N`, `chart/level/N`, `bg/category/N`.
- Proposed 11 Dec, to confirm with Ahmed and Hani: `chart` as a colour group for chart parts (`chart/grid`, `chart/axis`, `chart/band`), and 3-part numbered groups as allowed.
- Intentional exception (since run 5): primitive `radius/full` → `--nl-radius-full-primitive`, because Semantic `radius/full` already uses `--nl-radius-full`.

## Components
- Names: PascalCase, same as the Next.js component (`Button`, `TableCell`, `PageHeader`).
- Props: camelCase. Values: lowercase (camelCase when two words).
- Booleans: `is` / `has` + name (`isExpanded`, `hasLeadingIcon`). Form controls keep `checked`.
- Figma-only `dir: ltr | rtl` variant exists to design Arabic; code follows the page `dir` (no prop).
- RTL text properties in Figma: `<name>Ar` (e.g. `labelAr`); code has one prop.

## Property conventions (9 Dec)
- Expand state: `isExpanded`. Collapsed sidebar: `isCollapsed`.
- Danger / destructive values: `error` (`variant="error"`, `errorOutline`, `errorSubtle`; MenuItem `type="error"`; ConfirmDialog `tone="error"`).
- Colour / meaning base value: `neutral` (not `default`).
- Meaning: `tone`. Appearance: `variant`. Never `style` as a prop name.
- Hover, focus, pressed are CSS states, not props.
- `state="default"`, `surface="default"`, `layout="default"` stay (they are not the colour base).

## Still open (library check run 6, C3/C4)
Link brand value (`brand`?), surface naming, empty-content naming, severity / status scales, entity kind, component-token padding and colour forms, default-not-first variant order. See `docs/library-checks.md`.
