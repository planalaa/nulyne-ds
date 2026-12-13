# Design rules

## References
- The styling reference is **Insights + the old kit**. Strategy changed existing styling, so it is used only to see which parts are needed, never for styling.
- Exception: components that exist only in Strategy (NumberInput, ActivityItem, MetricCard, FactCard, BarListItem, RACI…) follow Strategy's shape but use only our tokens.
- Templates and dialogs built from Strategy references copy the reference text word for word.
- Every difference from the reference goes in the component's "Changes from the reference" table.

## Components
- Think atomic: components → patterns (fixed compositions) → templates.
- Variants only for mutually exclusive choices; booleans, text and instance swap for content and options. Default variant first (top-left).
- Every component set has a description. Every component set has one "· docs" container (a page with several sets has one per set): Overview and rules → Changes from the reference → Anatomy → Properties (Figma ↔ code) → Do / Don't (with why) → Preview (Light / Dark / RTL).
- Variant matrices: split when they grow too large; use INSTANCE_SWAP for icons.
- Large on purpose, don't split: Button (390), IconButton (135), ProgressBar (208), TableCell (150). The `dir` variant doubles them.
- Containers hug their content (WCAG 1.4.12), no fixed heights for text.

## Layout
- Desktop 1728. AppShell content padding 40 (`appShell.contentPadding`); content 1392 wide on a 12-column grid, gap `space.lg` (24).
- Blocks stack with `space.lg`. Logical properties only.

## RTL
- Every pattern and template exists in LTR and RTL. Order: options on the Playground → Alaa approves → LTR → RTL.
- Directional icons mirror (108 icons are flagged "Mirrors in RTL"). Logos don't mirror.
- Digits (our rule; question #23 open): counts, dates, durations → Arabic-Indic. Scores, percentages, money, file sizes, versions, codes → Latin (file sizes added 12 Dec, e.g. "428 KB"). Times of day → Arabic-Indic, like dates ("١٠:٣٤ ص", handoff §7 ListTemplate; added 13 Dec). Date inputs → Arabic-Indic display, like every other date (Intl `ar-u-nu-arab`); typing accepts both digit sets (added 13 Dec, F148). Section numbers and other ordinals → Arabic-Indic ("١. ٢.", like numbered BulletItem; added 13 Dec, F155). Question numbers: in a phrase Arabic-Indic ("السؤال ٤ من ٨"), as a code Latin ("Q1") (handoff §7, added 12 Dec). Code-led labels start with U+200F. "·" → "،". Quarters "ر٣ ٢٠٢٦".
- Latin-only text (scores, codes, code letters like EntityTag and RACI) keeps the English text style in RTL. Everything else in an RTL variant uses `font/ar/*`.
- Arabic copy is our translation unless the reference has an AR frame; flag it for the content owner.

## Accessibility
- WCAG 2.1 AA: text 4.5:1, UI 3:1. Never colour alone.
- Known exceptions (waiting for Mustafa): `border/input` #D9D9D9 (1.41:1), `text/subtle` #6C7B90 (4.31:1), StatCard `tone=info` Light.
- C1 / C2 exceptions (raw values allowed, recorded 13 Dec, Batch 3): radius 1 on BarListItem `planMarker` and ComparisonBarRow `target` / `actual` (data geometry, no radius token of 1; F6) · BarChart line stroke 1.5 (chart art; F7) · Logo, LogoMark and Flag art (fixed brand colours; F109, F22).
- Button borders don't need 3:1 when the label identifies the button (WCAG 1.4.11).
- Focus: `focus/ring` (2px gap + 2px `border.focus`); fields use `focus/ringInput`; dark surfaces `focus/ringInverse`.

## Icons
- Lucide, names `icon/<lucide-name>` = lucide-react. Sizes 12–32. Strokes bound to `icon/default`; re-set the colour after an instance swap.
