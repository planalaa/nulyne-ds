# Component build plan (step 08)

Source of truth for building the 88 component sets on the "— Components —" pages in code (`sandbox/src/components/`). Every session reads this file first and updates it after every component.

- Figma snapshot: `docs/figma/component-sets.txt` (read 12 Dec 2026: 88 sets, 2,353 variants).
- How to build one set: `.claude/skills/build-react-component/SKILL.md`.
- Props: `docs/component-registry.md` (filled batch by batch).
- Order: a set is built after every set it contains (nested instances). Depth 0 contains no other set from the 88.

## Status
`todo` → `built` (component, CSS, stories, sandbox:check pass) → `checked` (Figma comparison and reviewer done) → `committed` (batch commit).

## Per batch
1. Build each set with the skill, in table order.
2. Compare each set with its Figma screenshot, next to the same states in Storybook; list every visible difference.
3. Run reviewer on the batch; fix FAILs in the new code; report OPEN items with their audit ids.
4. Commit the batch, update this file, then stop and report (built, differences found, open items) and wait for "continue".

## Blockers and open points
- **Handoff file:** `docs/source/frontend-handoff.md` is not in this folder yet. The registry and the accessibility notes need it. Batch 1 does not start without it.
- **Sets outside the 88 that some sets contain (decided 12 Dec):**
  - **Flag** (Iconography) — TextInput `type=phone` shows a placeholder where the flag goes; no Flag component yet.
  - **FeaturedIcon** (Data display) — built as a helper component before batch 7 (EmptyState), also used by ConfirmDialog (batch 8). Row 0a below.
  - **Logo, LogoMark** (Logo page) — SVG assets exported from Figma before batch 9 (Sidebar). Row 0b below.

## Icons (lucide-react 1.90.0)
1,666 Figma `icon/*` names compared with lucide-react 1.90.0 (2,505 icons, 12 Dec): **1,648 match exactly** (the kebab name is the same); 18 don't:
- **Brand logos, not in lucide-react 1.x (16):** chromium, codepen, codesandbox, dribbble, facebook, figma, framer, github, gitlab, instagram, linkedin, slack, trello, twitch, twitter, youtube.
- **No lucide equivalent (2):** `pocket` (closest: `pocket-knife`, a different icon), `rail-symbol` (closest: `train-track`).
Not yet checked: whether any of the 18 is the default icon of a component set. Each batch checks its sets' icons (skill step 2); a set that uses one gets a note in its row.

| Figma icon | lucide-react 1.90.0 | Note |
|---|---|---|
| chromium | — | brand logo, removed from lucide 1.x |
| codepen | — | brand logo |
| codesandbox | — | brand logo |
| dribbble | — | brand logo |
| facebook | — | brand logo |
| figma | — | brand logo |
| framer | — | brand logo |
| github | — | brand logo |
| gitlab | — | brand logo |
| instagram | — | brand logo |
| linkedin | — | brand logo |
| slack | — | brand logo |
| trello | — | brand logo |
| twitch | — | brand logo |
| twitter | — | brand logo |
| youtube | — | brand logo |
| pocket | — | no equivalent (`pocket-knife` is a different icon) |
| rail-symbol | — | no equivalent (closest `train-track`) |

## Setup (12 Dec)
- Storybook 11.0.5 (`npm run storybook`, port 6006) with `@storybook/addon-a11y` 11.0.5 and `storybook-addon-pseudo-states` 11.0.5 (the release for Storybook 11). Toolbar: Theme (Light/Dark → `data-theme`) and Direction (LTR/RTL → `dir`). CSF 4 (`definePreview`, `preview.meta`, `meta.story`). No sample stories; one setup story (`Setup/Toolbar check`) to delete after batch 1.
- TypeScript: `tsc` is TypeScript 7.0.2 (`@typescript/native`); the `typescript` package is 6.0.2 so Storybook can read prop types for Controls.
- `npm run build` = tokens + type check + `scripts/check-sandbox.mjs` (scans all of `sandbox/src`, components included) + `vite build`. Proved with a red test file: 4 raw values → exit code 1; file removed → passes.
- Sandbox Components page: `#components`, groups and sets read from `docs/figma/component-sets.txt`; a set shows once it is in `sandbox/src/components/catalog.tsx`.

## Sets
| # | Set | Page | Node | Variants | Depends on | Depth | Batch | Status | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Button | Button | 51:980 | 390 | — | 0 | 1 | todo | Audit: F28, F29, F30 3 icons |
| 2 | IconButton | Button | 51:1581 | 135 | — | 0 | 1 | todo | 1 icon |
| 3 | ButtonGroupItem | ButtonGroup | 103:291 | 72 | — | 0 | 1 | todo | 1 icon |
| 4 | Link | Link | 69:28 | 12 | — | 0 | 1 | todo | Audit: F11 2 icons |
| 5 | TextInput | TextInput | 71:1644 | 108 | — (Flag@Iconography) | 0 | 1 | todo | type=phone: placeholder where the Flag goes (decided 12 Dec, no Flag component). 3 icons |
| 6 | Textarea | TextInput | 207:585 | 10 | — | 0 | 1 | todo |  |
| 7 | NumberInput | TextInput | 247:1070 | 24 | — | 0 | 1 | todo | Audit: F9 2 icons |
| 8 | Checkbox | Controls | 66:107 | 24 | — | 0 | 1 | todo | 2 icons |
| 9 | Radio | Controls | 66:164 | 16 | — | 0 | 1 | todo |  |
| 10 | Toggle | Controls | 66:229 | 16 | — | 0 | 1 | todo |  |
| 11 | RatingOption | Controls | 735:408 | 8 | — | 0 | 2 | todo |  |
| 12 | ColorSwatch | Controls | 790:565 | 20 | — | 0 | 2 | todo |  |
| 13 | FileUpload | File upload | 154:41 | 6 | — | 0 | 2 | todo | 1 icon |
| 14 | Badge | Badge | 58:260 | 52 | — | 0 | 2 | todo | 2 icons |
| 15 | Tag | Badge | 237:272 | 8 | — | 0 | 2 | todo | Audit: F32 1 icon |
| 16 | EntityTag | Badge | 941:792 | 32 | — | 0 | 2 | todo | Audit: F21, F25 |
| 17 | AvatarStatus | Avatar | 63:38 | 2 | — | 0 | 2 | todo |  |
| 18 | Divider | Divider | 69:32 | 2 | — | 0 | 2 | todo | Audit: F9 |
| 19 | ProgressBar | Progress | 135:333 | 208 | — | 0 | 2 | todo | Audit: F10 |
| 20 | SegmentedProgress | Progress | 135:679 | 46 | — | 0 | 2 | todo | Audit: F10 |
| 21 | CircularProgress | Progress | 135:917 | 60 | — | 0 | 3 | todo | Audit: F10 |
| 22 | BulletItem | Result parts | 650:19 | 20 | — | 0 | 3 | todo |  |
| 23 | CardText | Card | 193:467 | 4 | — | 0 | 3 | todo | Audit: F25 |
| 24 | CardMetaItem | Card | 193:476 | 12 | — | 0 | 3 | todo | 1 icon |
| 25 | CardDivider | Card | 193:561 | 2 | — | 0 | 3 | todo |  |
| 26 | TreeNodeIcon | Tree | 472:243 | 4 | — | 0 | 3 | todo | Audit: F21, F25 4 icons |
| 27 | FactCard | Activity & RACI | 251:83 | 6 | — | 0 | 3 | todo |  |
| 28 | RaciCell | Activity & RACI | 251:108 | 3 | — | 0 | 3 | todo | 2 icons |
| 29 | ChangeLine | Activity & RACI | 1622:724 | 4 | — | 0 | 3 | todo | Audit: F12 |
| 30 | PeriodChip | Analysis parts | 1507:75 | 12 | — | 0 | 3 | todo | Audit: F21 |
| 31 | StatusTrendDot | Analysis parts | 1507:83 | 7 | — | 0 | 4 | todo | Audit: F21 |
| 32 | MatrixCell | Analysis parts | 1507:203 | 38 | — | 0 | 4 | todo | Audit: F21 |
| 33 | Toast | Alert | 1502:776 | 6 | — | 0 | 4 | todo | Audit: F12 3 icons |
| 34 | CountBadge | Top bar | 213:7 | 2 | — | 0 | 4 | todo | Audit: C1-4 (1.5px ring, known) |
| 35 | NotificationItem | Top bar | 219:375 | 20 | — | 0 | 4 | todo | Audit: F13, F25 1 icon |
| 36 | BreadcrumbItem | Breadcrumb | 98:91 | 10 | — | 0 | 4 | todo |  |
| 37 | Tab | Tabs | 94:94 | 12 | — | 0 | 4 | todo | 1 icon |
| 38 | PaginationItem | Pagination | 147:63 | 30 | — | 0 | 4 | todo |  |
| 39 | StepItem | Stepper | 152:31 | 12 | — | 0 | 4 | todo | 1 icon |
| 40 | TooltipListItem | Tooltip | 1686:1327 | 12 | — | 0 | 4 | todo | Audit: F21 |
| 41 | ButtonGroup | ButtonGroup | 103:324 | 2 | ButtonGroupItem | 1 | 5 | todo |  |
| 42 | Select | Select | 88:364 | 60 | Badge | 1 | 5 | todo | 2 icons |
| 43 | MenuItem | Select | 89:322 | 76 | Badge, Checkbox | 1 | 5 | todo | Audit: F2, F8, F14 3 icons |
| 44 | ChoiceCard | Controls | 233:323 | 50 | Radio, Badge, Checkbox | 1 | 5 | todo | 1 icon |
| 45 | RatingScale | Controls | 735:459 | 2 | RatingOption | 1 | 5 | todo |  |
| 46 | FileItem | File upload | 154:98 | 6 | ProgressBar | 1 | 5 | todo | 5 icons |
| 47 | TagInput | Badge | 237:363 | 2 | TextInput, Button, Tag | 1 | 5 | todo | Audit: F1, F33, F34 |
| 48 | Avatar | Avatar | 63:543 | 108 | AvatarStatus | 1 | 5 | todo | 1 icon |
| 49 | ProgressSummary | Progress | 244:193 | 4 | ProgressBar, Link | 1 | 5 | todo | Audit: F8 |
| 50 | BreakdownItem | Result parts | 650:54 | 2 | Badge, ProgressBar | 1 | 5 | todo |  |
| 51 | Disclosure | Result parts | 652:38 | 12 | Badge, Button | 1 | 6 | todo | Audit: F12 4 icons |
| 52 | GapCard | Result parts | 652:209 | 6 | Badge, BulletItem | 1 | 6 | todo |  |
| 53 | RecommendationCard | Result parts | 652:282 | 2 | Badge, BulletItem | 1 | 6 | todo |  |
| 54 | TableHeaderCell | Table | 170:247 | 20 | Checkbox | 1 | 6 | todo | 3 icons |
| 55 | CardHeader | Card | 193:458 | 8 | IconButton, Badge | 1 | 6 | todo |  |
| 56 | CardMeta | Card | 193:541 | 4 | CardMetaItem | 1 | 6 | todo |  |
| 57 | CardProgress | Card | 193:558 | 2 | ProgressBar | 1 | 6 | todo |  |
| 58 | CardActions | Card | 193:630 | 4 | Button | 1 | 6 | todo |  |
| 59 | SettingsLinkCard | Card | 714:2471 | 2 | Button | 1 | 6 | todo | 1 icon |
| 60 | SortableItem | Sortable list | 235:228 | 22 | Badge, IconButton, TreeNodeIcon | 1 | 6 | todo | Audit: F5 1 icon |
| 61 | TreeItem | Tree | 466:771 | 128 | TreeNodeIcon, Badge | 1 | 7 | todo | 5 icons |
| 62 | ActivityItem | Activity & RACI | 251:33 | 6 | Badge, ChangeLine | 1 | 7 | todo |  |
| 63 | MetricCard | Activity & RACI | 251:74 | 20 | ProgressBar | 1 | 7 | todo | Audit: F20 1 icon |
| 64 | BarListItem | Activity & RACI | 251:100 | 16 | ProgressBar, Badge | 1 | 7 | todo | Audit: F6 |
| 65 | RaciRow | Activity & RACI | 251:169 | 6 | RaciCell | 1 | 7 | todo |  |
| 66 | StatusTrend | Analysis parts | 1507:94 | 2 | StatusTrendDot | 1 | 7 | todo |  |
| 67 | AnalysisListItem | Analysis parts | 1507:447 | 8 | Badge, CardMetaItem | 1 | 7 | todo | Audit: F5, F15 |
| 68 | Alert | Alert | 150:120 | 8 | Button | 1 | 7 | todo | 5 icons |
| 69 | EmptyState | Empty state | 156:792 | 4 | Button (FeaturedIcon@Data display) | 1 | 7 | todo | Needs the FeaturedIcon helper (row 0a, before batch 7). Audit: F20 |
| 70 | SidebarItem | Sidebar | 107:948 | 24 | Badge | 1 | 7 | todo | 2 icons |
| 71 | FormFooter | Page header & footer | 239:122 | 4 | Badge, Button | 1 | 8 | todo |  |
| 72 | Breadcrumb | Breadcrumb | 98:110 | 2 | BreadcrumbItem | 1 | 8 | todo |  |
| 73 | Tabs | Tabs | 94:133 | 28 | Tab | 1 | 8 | todo | Audit: F10 |
| 74 | Pagination | Pagination | 147:94 | 2 | PaginationItem | 1 | 8 | todo |  |
| 75 | Stepper | Stepper | 152:68 | 10 | StepItem | 1 | 8 | todo |  |
| 76 | Modal | Modal | 199:326 | 8 | EntityTag, Badge, IconButton, TextInput, Textarea, Button | 1 | 8 | todo |  |
| 77 | ConfirmDialog | Modal | 199:433 | 8 | Button (FeaturedIcon@Data display) | 1 | 8 | todo | Needs the FeaturedIcon helper (row 0a, before batch 7). Audit: F8 |
| 78 | Drawer | Modal | 199:510 | 2 | IconButton, TextInput, Button | 1 | 8 | todo |  |
| 79 | Tooltip | Tooltip | 1091:37 | 8 | TooltipListItem | 1 | 8 | todo | Audit: F16, F17 |
| 80 | Menu | Select | 89:399 | 4 | TextInput, MenuItem, Button | 2 | 8 | todo |  |
| 81 | FormulaBuilder | Formula builder | 907:105 | 4 | Badge, Button, Alert | 2 | 9 | todo | Audit: F3 |
| 82 | TableCell | Table | 171:265 | 150 | Avatar, Badge, Link, IconButton, ProgressBar, Checkbox, Select, TextInput, EntityTag, Button, StatusTrend | 2 | 9 | todo | 1 icon |
| 83 | Card | Card | 193:703 | 12 | CardHeader, CardText | 2 | 9 | todo | Audit: F20 |
| 84 | Sidebar | Sidebar | 108:214 | 12 | SidebarItem, Avatar (Logo@Logo, LogoMark@Logo) | 2 | 9 | todo | Needs the Logo and LogoMark SVG assets (row 0b, before batch 9). 6 icons |
| 85 | TopBar | Top bar | 213:67 | 2 | IconButton, CountBadge, Avatar | 2 | 9 | todo |  |
| 86 | NotificationPanel | Top bar | 220:357 | 4 | NotificationItem, EmptyState | 2 | 9 | todo | Audit: F21 |
| 87 | PageHeader | Page header & footer | 239:55 | 4 | Badge, Select, ButtonGroupItem, Button, Breadcrumb, Link, Alert | 2 | 9 | todo |  |
| 88 | ProjectPerformanceCard | Card | 1687:1271 | 6 | Card | 3 | 9 | todo |  |

### Helpers outside the 88 (decided 12 Dec)
| # | Helper | From | Needed by | Before | Status | Notes |
|---|---|---|---|---|---|---|
| 0a | FeaturedIcon | Data display (142:85) | EmptyState, ConfirmDialog | batch 7 | todo | Build as a helper component with the skill. |
| 0b | Logo, LogoMark | Logo page (120:2) | Sidebar | batch 9 | todo | SVG assets exported from Figma (read-only export), not redrawn. |

## Batches
| Batch | Sets | Variants | Status |
|---|---|---|---|
| 1 | 10 | 807 | todo |
| 2 | 10 | 384 | todo |
| 3 | 10 | 127 | todo |
| 4 | 10 | 149 | todo |
| 5 | 10 | 312 | todo |
| 6 | 10 | 82 | todo |
| 7 | 10 | 222 | todo |
| 8 | 10 | 76 | todo |
| 9 | 8 | 194 | todo |
| **Total** | **88** | **2353** | |
