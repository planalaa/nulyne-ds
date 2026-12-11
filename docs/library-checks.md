# The 8 library checks

The same 8 checks as the Agentic Design System guide. Run them on the variables and the component pages; templates are checked through their slots. Write each run to `docs/audit-YYYY-MM-DD.md`: where, what, which check, how sure.

| # | Check | Passes when | In code |
|---|---|---|---|
| T1 | One naming pattern | Every token follows `docs/naming.md`; code syntax `var(--nl-…)` on every variable; no duplicate CSS names | token and CSS names |
| T2 | Usage description | Every Semantic and Component token says when to use it | `$description` in the JSON |
| T3 | Light and Dark | One name, two values; component colour tokens alias Semantic | `semantic.light.json` / `semantic.dark.json` |
| C1 | No raw values | Colour, space, radius, border width and text all bound to variables / styles | no typed values in code |
| C2 | No primitives inside | Components bind Semantic or Component tokens only | themes that just work |
| C3 | One property pattern | Same property names and values everywhere; default value first | props the developer expects |
| C4 | Variant or Boolean | Show / hide is a boolean (`has…`); variants only for exclusive choices | component props |
| C5 | Described | Every component set (and icon) has a description | component docs |

Latest run: docs/audit-2026-12-11.md (run 7)

From the next run (run 8), each run also checks contrast on every component set, in Light and Dark: text 4.5:1, UI parts 3:1 (CLAUDE.md rule 10).

## Status — run 6 (9 Dec 2026)
- ✅ T2, T3, C2, C5.
- ⚠️ T1: component-token padding in 4 forms; colour tokens that don't name the property (`entityTag/*`, `statCard/*`, `cardText/subtitle`, `treeNodeIcon/dimension`); 3-part semantic groups (`chart/series/N`, `chart/level/N`, `bg/category/N`).
- ⚠️ C1: only art, data geometry and values with no token (3px strokes, 1.5px CountBadge ring, DateRange radius 6, GanttChart 18 / 3, BarChart gap −2, StrategyHouse 144).
- ⚠️ C3: 10 groups open — default not first, value order, Link `brand`, surface, empty content, severity / status scale, entity kind, RatingDisplay `showValue`, duplicate slot names (CardGrid, Tooltip), others.
- ⚠️ C4: Tooltip `hasTitle/hasText/hasList`, MenuItem `isCheckbox`, HeatmapCell `isSelected`, AnalysisDetail `isClosing`.
- Templates: all patterns used except AlertList; repeated hand-built parts (`rangeField`, `selectedItem`, `goalRow`) are pattern candidates.
