# Figma batch (c): F174 border-width binding + F176 descriptions

**Status: done 15 Dec** (approved by Alaa with the full scope, plus the Tooltip headings).
- **Saved version:** "Before batch (c)" (`2433135880376419089`).
- **Widths:** 82 / 82 bound to borderWidth/default; still 1, so nothing looks different.
- **Descriptions:** 5 / 5 fixes read back exactly as written, with no escape codes.
- **Tooltip headings** 1092:5 / 1092:40 now read "Overview" and "Properties".
- **Changelog:** line under v0.6 (2142:245258).

**Checks after:**
- **Raw widths:** a re-scan finds 0 left in the 19 sets (124 strokes, all bound).
- **Variant counts:** unchanged in Figma; the code variant check passes (169).
- **Docs drift scan:** 100 containers, 0 stale terms, 0 Update frames; Tooltip's headings match its frame names.
- **New finding (not fixed):** Sortable list docs 236:81 say the selected bar is "3px"; since F5 it's borderWidth/accent (4).

Read on 15 Dec (read-only).

**When approved:**
1. Save a Figma version, "Before batch (c)".
2. Bind the widths and fix the descriptions.
3. Take before / after screenshots of one set per group (Card, MetricCard, ListCard, FeedbackNote).
4. Add a Changelog line under v0.6.
5. Re-run the reviewer on the four F174 sets.

## F174 — bind the 1px card border width to `borderWidth/default`
Every frame below has a visible 1px stroke whose weight is a typed number, not bound to a variable. The change binds the stroke weight, on all four sides, to **`borderWidth/default`** (VariableID:51:4, value 1), so **nothing looks different**. Colour, alignment (INSIDE) and dash patterns stay as they are.

**Scope grew:** F174 listed 30 nodes in 4 sets (the reviewer checked only those). Scanning every set the 14 Dec card rule touched finds **82 nodes in 19 sets**: it's the same gap in every card set. All 82 are listed here. The ones the reviewer already confirmed are also bound; it's only the raw ones that need work.

| Set (id) | Nodes with a raw 1px width (LTR · RTL) | Count |
|---|---|---|
| Card (193:703) | tinted: 1622:47157 · 1622:47169 | 2 |
| StatCard (142:135) | neutral increase: 142:117 · 142:126; neutral decrease: 447:152 · 447:162 (the info variants are bound) | 4 |
| ChartCard (144:256) | 144:168 · 144:212 | 2 |
| Panel (367:20) | compact: 367:2 · 373:382; comfortable: 367:11 · 373:391 | 4 |
| StructureTree (469:337) | filled: 469:4 · 469:171; empty: 469:108 · 469:275 | 4 |
| NodeEditor (476:481) | root, filled: 476:3 · 476:243; root, empty: 476:150 · 476:389 (headerCard and bodyCard are bound) | 4 |
| SummaryPanel (1690:243) | segmented: 1690:3 · 1690:123; status: 1690:60 · 1690:180; progress: 1690:96 · 1690:216 | 6 |
| ResultSummary (641:45) | 641:3 · 641:24 | 2 |
| MetricCard (251:74) | card neutral 251:34 · 251:38, success 251:42 · 251:46, warning 251:50 · 251:54, error 251:58 · 251:62, info 251:66 · 251:70; tinted info 1352:1080 · 1352:1084, brand 1352:1088 · 1352:1092, accent 1352:1096 · 1352:1100, success 1352:1104 · 1352:1108 (outline is bound) | 18 |
| FilterBar (369:44) | labelled: 1232:4782 · 1232:4827 | 2 |
| PageHeader (239:55) | detail card: 858:1397 · 858:1494 | 2 |
| ProgressSummary (244:193) | summary: 244:169 · 244:181; question: 733:7493 · 733:7517 | 4 |
| ListCard (1386:1102) | tinted neutral 1386:892 · 1386:907, success 1386:952 · 1386:967, error 1386:1012 · 1386:1027, accent 1386:1072 · 1386:1087 (card variants are bound) | 8 |
| FeedbackNote (1158:35) | root 1158:3 · 1158:19; response 1158:16 · 1158:32 | 4 |
| MaturityStateCard (1739:1954) | current 1739:1902 · 1739:1915; target 1739:1928 · 1739:1941 | 4 |
| FactCard (251:83) | warning 1157:3661 · 1157:3665; success 1157:3669 · 1157:3673 (neutral is bound) | 4 |
| StrategySummary (1353:128) | current 1353:10 · 1353:136; future 1353:49 · 1353:148; pillars (dashed) 1353:13 · 1353:139 | 6 |
| EmptyState (156:792) | bordered (dashed): 156:762 · 156:777 | 2 |
| **Total** | | **82** |

- **Not in this batch:** the dash pattern 6 / 4 on StrategySummary pillars and EmptyState has no token. It stays raw, the same as FileUpload's dashed border, which is on the front-end meeting list.
- **Also checked:** SettingsLinkCard has no raw widths.

## F176 — three descriptions (plain `description`, no angle brackets)
These descriptions were restored on 14 Dec into the plain `description` field (`descriptionMarkdown` is empty), so they're written back to the same plain field. The new text has no `<` or `>`, so nothing gets escaped twice. Each row replaces only the quoted fragment; the rest of the description is unchanged.

| Set | Old | New | Why |
|---|---|---|---|
| FeedbackNote (1158:35) | "Header = title (bodyStrong.md text.warning)" | "Header = title (title.xs text.warning)" | the title layer uses font/title/xs (1158:5) |
| FeedbackNote | "meta body.xs text.secondary" | "meta body.md text.secondary" | meta uses font/body/md (1158:15) |
| FeedbackNote | "title bodyStrong.md text.success" | "title title.xs text.success" | the response title uses font/title/xs (1158:17) |
| ListCard (1386:1102) | "default · success · error · accent" | "neutral · success · error · accent" | the `tone` value is `neutral` |
| Card (193:703) | "focus focus.ring (clickable cards only);" | "focus focus.ring (clickable cards only); state=selected bg.unread + 1px border.info, for the current item in a list-detail layout (29 Nov);" | the selected state was missing; uses "list-detail", with no "\|" or angle brackets |

**After writing,** I'll re-read each description to confirm the plain text saved as written, with no `&quot;` / `&lt;` added. F174 and F176 then get ✅ in the audit.
