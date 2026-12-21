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
- Digits (Mustafa #23, 13 Dec): **Latin 0–9 for every number in Arabic and English UI** — dates, times, counts, durations, ordinals and section numbers, numbered lists, quarters ("ر3 2026"), percentages ("60%"), money, scores, versions, file sizes, page and step numbers. Decimal point "." and thousands "," (not "٫" / "٬"). Keep RTL, keep "،" for "·" in Arabic, and start code-led labels with U+200F ("‏L 4", "‏G1", "‏P-01"). Inputs still accept typed Arabic-Indic digits and convert them. Replaces the earlier Arabic-Indic rule (counts, dates, times, ordinals) and its decisions F139, F148, F155.
- Latin-only text (scores, codes, code letters like EntityTag and RACI) keeps the English text style in RTL. Everything else in an RTL variant uses `font/ar/*`.
- Arabic copy is our translation unless the reference has an AR frame; flag it for the content owner.

## Accessibility
- WCAG 2.1 AA: text 4.5:1, UI 3:1. Never colour alone.
- Decided by Mustafa 13 Dec (#1–3, applied in Figma and code): `border/input` → gray/400 Light (3.95:1), primary/400 Dark (3.72:1) · `text/subtle` → primary/500 Light (7.84:1), Dark unchanged · StatCard `tone=info` label `text/secondary`, value `text/info` (5.54 / 7.56:1 Light); since 17 Dec (Alaa, Insights cyan) the label is `text/info` too (7.56:1) and the icon `icon/info`. No open token exceptions from #1–3.
- C1 / C2 exceptions (raw values allowed, recorded 13 Dec, Batch 3): radius 1 on BarListItem `planMarker` and ComparisonBarRow `target` / `actual` (data geometry, no radius token of 1; F6) · BarChart line stroke 1.5 (chart art; F7) · Logo, LogoMark and Flag art (fixed brand colours; F109, F22).
- Button borders don't need 3:1 when the label identifies the button (WCAG 1.4.11).
- Focus: `focus/ring` (2px gap + 2px `border.focus`); fields use `focus/ringInput`; dark surfaces `focus/ringInverse`.

## Icons
- Lucide, names `icon/<lucide-name>` = lucide-react. Sizes 12–32. Strokes bound to `icon/default`; re-set the colour after an instance swap.
