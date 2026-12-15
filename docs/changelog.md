# Changelog (repo)

The design system's own version history is the Figma **Changelog** page (semantic versions; current v0.6). This file records what changed in this repo (tokens, code, docs), newest first. Each entry names its PR.

## 14 Dec 2026 — S1: sync of the 14 Dec Figma decisions (branch `sync/figma-2026-12-14`)
- **Tokens:** 4 new Semantic tokens from Figma — `border/successSubtle` (green/300 · green/800), `border/errorSubtle` (red/300 · red/800), `border/warningSubtle` (amber/400 · amber/800), `border/brandSubtle` (primary/300 · primary/600). Nothing else changed (467 variables compared). Token check counts 192 / 156 / 156 / 119.
- **Card rule (card decision 2B):** all cards have no shadow and a 1px inside border; tinted cards get the border that matches their fill. StrategySummary pillars and EmptyState `bordered` 2px → 1px (dashed). Overlays and drag state keep their shadows. Details: `docs/handoff-corrections.md` rows 14–17.
- **CardGrid:** fixed column tracks (can't drop a column); `--_gap` for the Detail workshop override (`space.md`); stories for the Library 3-column and workshop 2-column grids.
- **Docs:** handoff corrections, front-end meeting (new token names, elevation use), token counts.
