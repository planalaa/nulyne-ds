# Open questions

## Mustafa (review page "Review · v0.6", FigJam section 9)
- **A · Accessibility exceptions:** #1 `border/input` #D9D9D9 (Light 1.41:1); also #435369 in Dark, 2.0:1 on `bg/surface` (TagInput review, 11 Dec) · #2 `text/subtle` #6C7B90 (also 4.12:1 on `bg.page`: CardText subtitle, batch 3; 4.3:1 on `bg.surface`: LibraryItem compact meta, P5) · #3 StatCard `tone=info` Light colours.
- **B · Changes from the references:** #4 field labels Medium 14 · #5 Button secondary label #005974 · #6 soft Alert buttons · #7 selected card `bg.unread` · #8 Modal sm 560 · #9 Create New Strategy as a split modal · #10 FilterPanel · #11 Toast (reverses "Alert replaces Toast").
- **C · Sets to approve:** #12 Change Package · #13 Strategy Elements (EntityTag "PR") · #14 Strategy Details, Dashboard, Analysis · #25 library check fixes.
- **D · Open:** #16 naming convention · #17 phase plan (durations, deliverables, acceptance, milestones) · #23 Arabic digits (A keep our rule / B all Arabic-Indic). Visible case (Alaa, 12 Dec): CountBadge keeps Latin digits in RTL (a 16px badge can't hold a 14px Arabic digit); the Arabic-Indic count is in the button's accessible name (TopBar bell).

## Front-end (Ahmed, Hani, Mohammed Bash)
- Grid breakpoints; lucide-react version, stroke scaling, RTL icon flip; forced dark opt-out; chart library; date input approach.
- Names: `control.*` group, `space.2xsPlus` / `xsPlus`, `bg/category/N`, split-modal component tokens.
- Token build: where the JSON lives, Style Dictionary setup, CSS output.
- Typography as CSS classes (`.nl-font-body-md`, keeps letter spacing) instead of `font:` shorthand variables (proposed 12 Dec, `docs/tokens.md`).
- Shadow tokens: `elevation/*` and `focus/*` as DTCG `shadow` tokens → `--nl-elevation-*`, `--nl-focus-ring*`; elevation colours stay raw alpha (proposed 12 Dec).
- FileUpload border (note, 12 Dec): the sandbox keeps CSS `dashed` at 2px; Figma's dash is 6 / 4, which `dashed` can't set. If the exact dash matters, use an SVG or `background` border in product code.
- For Mohammed Bash: the token export files — `tokens/*.json` (DTCG), `build/css/` and `npm run tokens` as a reference for the real build. Where they should live and how to hand them over.

## Alaa
- Link `variant`: name for the brand link (`brand`?).
- `rangeField`, `selectedItem`, `goalRow` as patterns; AlertList (use or remove).
- EntityTag project letter "PR".
- "Data display" page (142:85): move it from "— Patterns —" to "— Components —"?

## Product owners
- Status thresholds (green / amber / red), heatmap bands, budget measure options, Strategy House initiative categories, Arabic copy review.
