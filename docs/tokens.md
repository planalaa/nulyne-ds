# Tokens

## Collections (Figma)
| Collection | Modes | Count (9 Dec) | Notes |
|---|---|---|---|
| Primitives | Value | 192 | Raw values; no scopes (hidden from pickers); never bound in components |
| Semantic | Light, Dark | 156 | Every value aliases a primitive; every token has a usage description |
| Component | single | 120 | Only where Semantic can't do the job; aliases Semantic or Primitive; all described |

Scopes: `bg` = fills, `text` = text fill, `icon` and `border` = strokes, spacing = gap / padding, radius = corner radius. Never ALL_SCOPES.

## Rules
- Components use Semantic colour tokens directly. A component colour token only when the component needs its own value or must be restyled on its own.
- Shared sizes go in a shared group: `control.height.sm/md/lg` = 32 / 36 / 40 (Button, IconButton, TextInput, Select).
- Component-only sizes use the component name: `button.padding.inlineStart.*`, `button.iconSize.*`.
- Dark is designed now (browsers can force dark on light-only pages); code ships Light first.
- Effect styles: `focus/ring`, `focus/ringInput` and `focus/ringInverse` bind their colours to Semantic tokens. Only the six `elevation/*` styles (`elevation/1–4`, `elevation/card`, `elevation/header`) use raw alpha colours (a known exception).

## Typography
- English: Poppins. Arabic: IBM Plex Sans Arabic. 54 text styles (12 Dec): 24 each (`font/*`, `font/ar/*`) + `font/overline`, plus 5 added since: `font/ar/overline`, `font/title/xs`, `font/ar/title/xs`, `font/bodyStrong/xl`, `font/ar/bodyStrong/xl`.
- Line heights fixed px on a 4px grid. Arabic = English below 24px, +4px from 24px up. Minimum 14px in every language (management, 16 Dec): the 11 styles that were 10–13px (body / bodyStrong sm, xs, 2xs; label md, sm, xs; caption; overline) are 14/20. The primitives `font/size/10`–`13` were removed 21 Dec (T6). `npm run build` fails on any font size below 14px.
- Single-line components have fixed heights in both languages; Arabic text is larger inside the same height.

## Export
Status (12 Dec): **done for variables.** `tokens/` holds the 4 DTCG files (made by `scripts/figma-to-dtcg.mjs` from a read of Figma). `npm run tokens` builds `build/css/tokens.css` (`:root`, 463 variables) and `build/css/tokens.dark.css` (`[data-theme="dark"]`, 152 Semantic variables) with Style Dictionary 4.4.0, then checks them. This is our export and a local proof; Mohammed Bash owns the real build.

- Format: W3C DTCG JSON (`$value`, `$type`, `$description`; aliases as `{bg.primary}`).
- Files: `primitives.json`, `semantic.light.json`, `semantic.dark.json`, `components.json`.
- Alaa exports from Figma; Mohammed Bash builds plain CSS variables (`--nl-*`). The CSS is generated, never edited by hand.
- Keep the links between tokens in the JSON and in the CSS (`--nl-bg-primary: var(--nl-color-secondary-800)`), not copies of values.
- CSS names come from each variable's WEB code syntax. Primitive `radius/full` has the JSON key `radius.fullPrimitive` (it clashes with Semantic `radius/full`); its CSS name is `--nl-radius-full-primitive`.
- Dark: only Semantic tokens are repeated under `[data-theme="dark"]`; components point to Semantic `var()`s, so they follow.

### Proposed 12 Dec, to confirm with Ahmed and Hani
- **Typography (A):** `tokens/typography.json` with DTCG `typography` tokens pointing to the `font/*` primitives. CSS output: one class per text style (`.nl-font-body-md { font-family: var(…); font-size: var(…); font-weight: var(…); line-height: var(…); letter-spacing: … }`), which keeps letter spacing. Needs F37 and F38 fixed first.
- **Shadows (A):** `tokens/effects.json` with DTCG `shadow` tokens (one array of layers each), output as `--nl-elevation-1` … `--nl-elevation-header` and `--nl-focus-ring*` in `tokens.css`. Focus rings keep their `var()` links, so Dark follows. Elevation colours stay raw alpha colours, documented as an exception.
