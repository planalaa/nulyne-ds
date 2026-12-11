# Tokens

## Collections (Figma)
| Collection | Modes | Count (9 Dec) | Notes |
|---|---|---|---|
| Primitives | Value | 192 | Raw values; no scopes (hidden from pickers); never bound in components |
| Semantic | Light, Dark | 152 | Every value aliases a primitive; every token has a usage description |
| Component | single | 119 | Only where Semantic can't do the job; aliases Semantic or Primitive; all described |

Scopes: `bg` = fills, `text` = text fill, `icon` and `border` = strokes, spacing = gap / padding, radius = corner radius. Never ALL_SCOPES.

## Rules
- Components use Semantic colour tokens directly. A component colour token only when the component needs its own value or must be restyled on its own.
- Shared sizes go in a shared group: `control.height.sm/md/lg` = 32 / 36 / 40 (Button, IconButton, TextInput, Select).
- Component-only sizes use the component name: `button.padding.inlineStart.*`, `button.iconSize.*`.
- Dark is designed now (browsers can force dark on light-only pages); code ships Light first.
- Effect styles (`elevation/1–4`, `elevation/card`, `elevation/header`, `focus/ring*`) aren't bound to variables: a variable would drop the shadow alpha.

## Typography
- English: Poppins. Arabic: IBM Plex Sans Arabic. 24 styles each (`font/*`, `font/ar/*`) + `font/overline`.
- Line heights fixed px on a 4px grid. Arabic = English below 24px, +4px from 24px up. Minimum 10px (Arabic 14px).
- Single-line components have fixed heights in both languages; Arabic text is larger inside the same height.

## Export (agreed, not built yet)
- Format: W3C DTCG JSON (`$value`, `$type`, `$description`; aliases as `{bg.primary}`).
- Files: `primitives.json`, `semantic.light.json`, `semantic.dark.json`, `components.json`.
- Alaa exports from Figma; Mohammed Bash builds plain CSS variables (`--nl-*`). The CSS is generated, never edited by hand.
- Keep the links between tokens in the JSON and in the CSS (`--nl-bg-primary: var(--nl-color-secondary-800)`), not copies of values.
