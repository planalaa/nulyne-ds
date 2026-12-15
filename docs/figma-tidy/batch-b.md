# Figma tidy-up, batch (b): items 4–8 — old → new

**Status: done 15 Dec** (approved by Alaa, with the 2 frame deletions and the 3 scan findings).
- **Saved version:** "Before docs tidy-up (b)" (`2433136778033043953`).
- **Done:** every row below.
  - AuthLayout sections: Overview 2137:2, Properties 2137:3, AuthHero · covered here 2137:4. I set the sections and their texts to fill the container width after the first screenshot showed them narrow.
  - Tooltip preview frame: 2137:8.
  - Both Update frames were empty before deletion.
- **Changelog:** line under v0.6 › Changed (2137:9).

**Drift scan after:**
- 100 containers; no nested docs frames, no Update frames, and none without sections.
- No stale terms: danger, digits, date format, "no border", elevation/md.
- The only "shadow" mention left is Drawer elevation/2, an overlay, which is correct.
- 8 named extra sections remain, all agreed (TextInput date field, RACI table, 2 × Tabs, 2 × FilterBar, NodeEditor content, ScalePreview palette).
- Note: Tooltip's visible headings still read "Overview and rules" and "Properties (Figma ↔ code)". Only the frame names changed, as approved; the generator uses the frame names.

Read on 15 Dec, read-only. This batch moves and renames frames more than it changes wording. Text is moved as it is, never rewritten, except where a row below says so.

**When approved:**
1. Save a Figma version, "Before docs tidy-up (b)".
2. Make the changes.
3. Take before / after screenshots of AuthLayout, Tooltip, Select and Card docs.
4. Add a Changelog line under v0.6.
5. Re-run the drift scan.

**Deletions:** only the 2 Update frames in item 8, after their content has been moved out. They'd be empty by then, but deleting still needs your OK.

## Item 4 — AuthLayout docs (719:878): add sections
Today the container is a title (719:879) and three loose paragraphs with no section frames.

| Change | Old | New |
|---|---|---|
| New frame **"Overview"**, containing 719:880 and 719:882 (moved, text unchanged) | loose texts | "Overview" › "AuthLayout = page shell for sign-in and password pages…" · "Code: <AuthLayout hero={<AuthHero …" |
| New frame **"Properties"** (new text, from the Figma properties and the registry) | — | "AuthLayout · form (slot) → children, rendered in <main> · dir → follows the page dir (Figma only) · AuthHero (exposed) → hero"⏎"AuthHero · tone → tone (brand · secondary) · headline / headlineAr → headline · description / descriptionAr + hasDescription → description (optional) · visual (slot) → visual · dir → follows the page dir" |
| New frame **"AuthHero · covered here"**, containing 719:881 (moved, text unchanged) | loose text | "AuthHero · covered here" › "AuthHero = brand panel. tone brand: …" |

- **Item 9's AuthHero draft becomes unnecessary,** because 719:881 already covers it. I'll drop draft #5.
- **No "Changes from the reference" and no Do / Don't** in this container; the generator renders it without them. Adding them would need new content, so that's for later.

## Item 5 — TextInput nested frame
| Node | Old | New |
|---|---|---|
| 72:128 (frame inside TextInput › Overview 75:483) | name "TextInput · docs" | name "TextInput · rules" |

Only the name changes. Its texts stay; the frame is no longer counted as a second container.

## Item 6 — Tooltip docs (1092:2): standard section names
| Node | Old | New |
|---|---|---|
| 1092:4 | frame "Overview and rules" | "Overview" |
| 1092:39 | frame "Properties (Figma ↔ code)" | "Properties" |
| 1092:67 + 1092:68 | loose text "Preview" + frame "previews" | wrapped in a new frame **"Preview · Light / Dark / RTL"** (vertical, same order). Nothing inside changes |

The loose "table" frames (1092:11 after Changes, 1092:41 after Properties) stay where they are. The generator attaches a "table" frame to the section before it, as it must anyway for the 31 Light and 13 P3 containers.

## Item 7 — Progress docs (137:3)
| Node | Old | New |
|---|---|---|
| 244:1251 | frame "ProgressSummary" | "ProgressSummary · covered here" |

## Item 8 — fold the 2 Update frames into the main sections
Text moves as it is. Each moved paragraph keeps its date: "29 Nov" is in the first words, or gets a "29 Nov:" prefix where it had none.

**Select docs (90:155)**, Update frame 1093:1768 "Update 29 Nov · MenuItem hasHelpIcon, Menu hasSearch":

| Node | Moves to | Text change |
|---|---|---|
| 1093:1770 "MenuItem: new boolean hasHelpIcon (off by default) — …" | end of "MenuItem · covered here" (2017:403) | prefix "29 Nov: " |
| 1093:1771 "Code: the disabled item uses aria-disabled …" | after 1093:1770 | none |
| 1093:1772 "Menu: hasSearch now shows / hides the search row. … (fixed 29 Nov)." | end of "Menu · covered here" (2017:410) | none (already dated) |
| 1093:1779 frame "preview" | end of "Preview · Light / Dark / RTL" (90:862) | none |
| 1093:1769 title "Update 29 Nov · MenuItem hasHelpIcon · Menu hasSearch fix" | **deleted**, with the empty frame 1093:1768 | — |

**Card docs (194:198)**, Update frame 1093:824 "Update 29 Nov · state=selected":

| Node | Moves to | Text change |
|---|---|---|
| 1093:826 "New variant state=selected (LTR + RTL): bg.unread + 1px border.info, no shadow — …" | end of "Overview" | "New variant state=selected" → "29 Nov: new variant state=selected" |
| 1093:827 "Code: aria-current=\"true\" …" | after 1093:826 | none |
| 1093:828 "Do: one selected card per list. Don't: …" | end of "Do / Don't" | none |
| 1093:829 frame "preview" | end of "Preview · Light / Dark / RTL" | none |
| 1093:825 title "Update 29 Nov · state=selected" | **deleted**, with the empty frame 1093:824 | — |

## Found by the batch (a) drift scan — proposed for this batch (your call)
| Node | Container › where | Old | New |
|---|---|---|---|
| 858:53137 | Page header & footer › Changes | "Delete = Button dangerOutline (new)" | "Delete = Button errorOutline (new)" |
| 1403:883 | ListCard › Cases table | "bg.{tone}Subtle (default: bg.surfaceSunken) · no border" | "bg.{tone}Subtle (default: bg.surfaceSunken) · 1px border.{tone}Subtle (default: border.subtle; 14 Dec)" |
| 1606:216 | Toast › Overview | "shadow elevation/md" | "shadow elevation/3" (the effect style Toast uses; there's no elevation/md) |
