# History rewrite (13 Dec)

Before the first push to GitHub, the local history was rewritten with `git filter-repo --replace-text` to remove real-looking email addresses from every commit (Alaa, step 10, option A). Author and committer stay Alaa. A full backup of the old history is the bundle `../nulyne-ds-backup-2026-12-13.bundle` (outside the repo, verified).

**Replaced in all commits:** `ahmed.khalil@`, `sarah.binsaud@`, `yusuf.alhamdan@` (a real ministry domain) → `@example.com`; `Ahmed.Hassan@` (the NOMA product domain) → `ahmed.hassan@example.com`; `hana@`, `omar@`, `lina@`, `sami@` (a `.gov` domain named after the product) → `@example.com`; the handoff placeholder `name@` (a `.gov` domain) → `name@example.com`; the audit phrase naming the ministry domain → "emails at a real government domain".

**Commit IDs that changed** (old → new; 8 earlier commits had none of the text and kept their IDs). The docs quote no commit IDs; this table is for IDs quoted in earlier chat reports.

| Date | Old | New | Commit |
|---|---|---|---|
| 2026-12-12 | `04c6186` | `019bfd6` | Digits rule: file sizes Latin; F72 to group (b); keyboard fixes |
| 2026-12-12 | `0d69602` | `34d7d0d` | Components: batch 7 (TreeItem, ActivityItem, MetricCard, BarListItem, RaciRow, StatusTrend, AnalysisListItem, Alert, EmptyState, SidebarItem) |
| 2026-12-12 | `1ee6104` | `c236d55` | Components: batch 3 (CircularProgress, BulletItem, CardText, CardMetaItem, CardDivider, TreeNodeIcon, FactCard, RaciCell, ChangeLine, PeriodChip) |
| 2026-12-12 | `6334f9c` | `4c3629e` | Components: batch 4 (StatusTrendDot, MatrixCell, Toast, CountBadge, NotificationItem, BreadcrumbItem, Tab, PaginationItem, StepItem, TooltipListItem) |
| 2026-12-12 | `6fd33d2` | `7bef074` | Components: batch 2 (RatingOption, ColorSwatch, FileUpload, Badge, Tag, EntityTag, AvatarStatus, Divider, ProgressBar, SegmentedProgress) |
| 2026-12-12 | `7644832` | `75ef5fb` | Components: batch 6 (Disclosure, GapCard, RecommendationCard, TableHeaderCell, CardHeader, CardMeta, CardProgress, CardActions, SettingsLinkCard, SortableItem) + FeaturedIcon helper |
| 2026-12-12 | `774422b` | `6477fc6` | Components: all 88 sets built |
| 2026-12-12 | `8b2214c` | `160565a` | Components batch 8: navigation and overlays (10 sets) |
| 2026-12-12 | `b380d39` | `37013a2` | Components: batch 1 (Button, IconButton, ButtonGroupItem, Link, TextInput, Textarea, NumberInput, Checkbox, Radio, Toggle) |
| 2026-12-12 | `cf59cd1` | `44281c7` | Components: batch 1 decisions |
| 2026-12-12 | `d5a6cb1` | `b63f175` | Components: Arabic text never below 14px; batch 3 findings in the audit |
| 2026-12-12 | `e3c4f60` | `50de9de` | Components: batch 5 (ButtonGroup, Select, MenuItem, ChoiceCard, RatingScale, FileItem, TagInput, Avatar, ProgressSummary, BreakdownItem) |
| 2026-12-12 | `ec09860` | `fac05e4` | Components: batch 2 decisions |
| 2026-12-12 | `f3dea81` | `cc8828d` | Components batch 9: shell, table, card and formula (8 sets) — 88 of 88 |
| 2026-12-13 | `037fc12` | `170f4e7` | Close step 09: contrast pack, front-end meeting list, README |
| 2026-12-13 | `04966bb` | `453fcab` | Patterns P6: forms and dialogs (8 sets) — all 59 patterns built |
| 2026-12-13 | `09ca6b2` | `35a5b5a` | Components batch 10b: Data display charts (11 sets) |
| 2026-12-13 | `0b79669` | `1f501a6` | Copy follow-ups: reference check, KPI shape, Aligned Goals, date field question |
| 2026-12-13 | `264ddfa` | `34b5091` | Date field as TextInput pattern; published read-only; handoff copy |
| 2026-12-13 | `283ee4f` | `f7cfe06` | Plan: mark P2 rows committed |
| 2026-12-13 | `3cd02ad` | `e7c62f7` | Stat values Latin in RTL; F131 to (b), F132 Menu action mode to (c) |
| 2026-12-13 | `4068075` | `cf85ea9` | Components batch 10a: Data display parts and cards (10 sets) |
| 2026-12-13 | `58cdc66` | `1f17637` | Decisions: times of day Arabic-Indic; F133/F141 Figma fixes; F138/F139 to (b); P1/P2 registry |
| 2026-12-13 | `5e61aa6` | `2a693a6` | Patterns P1: layout and containers (11 sets) + docs/patterns.md |
| 2026-12-13 | `6274056` | `83f1ede` | Audit: finish the batch 10b Figma review (6 chart sets) |
| 2026-12-13 | `6c218d1` | `9020efd` | Patterns P2: lists, filters, grids, summaries (10 sets) |
| 2026-12-13 | `81e377f` | `76cdb2e` | Patterns P5: planning and libraries (9 sets) |
| 2026-12-13 | `8450a86` | `cedf2e3` | Audit: MaturityStateCard target text to group (a) |
| 2026-12-13 | `cf35c86` | `85ef4db` | Date inputs and section numbers Arabic-Indic; example.com emails; copy check |
| 2026-12-13 | `e34d780` | `e34c61b` | Patterns P3 + P4: data blocks, activity and analysis (21 sets) |
| 2026-12-13 | `f439d69` | `b681814` | Screen: Assessment History (ListTemplate history) from our parts |
