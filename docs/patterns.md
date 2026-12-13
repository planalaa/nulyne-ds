# Patterns — how a NuLyne screen is made

Patterns are the 59 sets on the Figma "— Patterns —" pages outside Data display (step 09). They sit between components (one control or card) and templates (one whole screen). Build screens from patterns and components only; if a screen needs something that isn't here, say so — don't draw it (rule 6).

Sources: handoff §7 (layout rules and patterns, 18–26 Nov), §8–§18 for later additions. Figma snapshot: `docs/figma/pattern-sets.txt`. Code: `sandbox/src/patterns/`.

## 1. How a screen is made

A product screen is always the same stack:

1. **AppShell** — Sidebar (start side, 256 / 68 collapsed) + TopBar (sticky, the banner) + `<main id="main">`. Only `main` scrolls. A "Skip to content" link comes first in the tab order. Landmarks: `nav` (Sidebar), `header` (TopBar), `main`. Not used on sign-in and password pages (those use **AuthLayout**). Dialogs, drawers and the notification panel render outside `main`.
2. **PageHeader** — the page `<h1>`, description, status, actions. `type="default"` for list and form pages, `"detail"` for one record (in a card, with a back link or Breadcrumb).
3. **Blocks**, stacked with `space.lg` (24): a StatRow, a filter card or FilterBar, a DataPanel, a CardGrid, a SplitLayout, Panels, charts.
4. **FormFooter** at the bottom of form pages (optional).

### Layout rules (all patterns, handoff §7)

- **Content area:** inside the AppShell, padding `appShell.contentPadding` (40). At a 1728 viewport the content is 1392 wide.
- **12-column grid:** `grid-template-columns: repeat(12, 1fr)`, gap `space.lg` (24); a column is 94 at 1392. Spans used: 12 (full) · 6/6 · 4/8 · 7/5 · 3 (4-up) · 4 (3-up). The one exception: a 5-up StatRow uses `repeat(5, 1fr)`.
- **Vertical rhythm:** blocks stack with `space.lg`.
- **Without the AppShell** (auth pages): `grid/desktop`, 32 margin.
- **Direction:** logical properties only (`padding-inline-*`, `inset-inline-*`, `start` / `end`). RTL mirrors with `dir="rtl"` and no extra props. A CSS grid inside `dir="rtl"` puts the first card on the right.
- **Panel vs Card:** a Card is one record in a set (`<article>`, accent border, may be clickable). A Panel is a section of the page (`<section>`, no border, never clickable, never nested).
- **Headings:** one `<h1>` per page (PageHeader); Panel titles are `<h2>`; cards inside a Panel use `<h3>`.
- **Every pattern** exists in LTR and RTL, has a "· docs" container, a Changelog line and a front-end handoff section in Figma (rule 5).

## 2. Patterns

Each entry: what it is · components it uses · when to use it.

### Layout

- **AppShell** — the product frame: Sidebar + TopBar + `main`, with the skip link. · Sidebar, SidebarItem, TopBar, IconButton, CountBadge, Avatar, PageHeader, Panel. · Every product screen except sign-in and password pages.
- **SplitLayout** — two panes on the 12-column grid: `listDetail` 4+8, `equal` 6+6, `mainAside` 7+5. `start` comes first in the DOM; below desktop the panes stack. · Panel. · List–detail screens (ScoreCard list + detail), side-by-side panels, a main column with an aside. Common recipe: `listDetail` with a 3-column CardGrid in `end`.
- **AuthHero** — the decorative half of the sign-in screen: `brand` or `secondary` tone, headline, description, a visual (aria-hidden). · — · Inside AuthLayout only.
- **AuthLayout** — no AppShell: logo top-start, the form column (420 wide, top 200) and the AuthHero on the end; below desktop the hero hides. · AuthHero, Logo. · Sign in, forgot password, reset password.

### Containers

- **Panel** — a page section: `bg.surface`, `radius.md`, `elevation/card`; `compact` (data) or `comfortable` (forms, details); optional header with title (`<h2>`), description, actions, number Badge. · Badge. · Any section of a page that isn't a record.
- **DataPanel** — the list-table block: a compact Panel with FilterBar, a real table and Pagination; `empty` swaps the table for EmptyState and keeps the FilterBar. · Panel, FilterBar, TextInput, Select, TableHeaderCell, TableCell, Checkbox, Avatar, Badge, IconButton, Pagination, EmptyState. · Every list table (history, lists, members, roles, participants). The PageHeader view toggle swaps it with CardGrid.
- **CardGrid** — a `<ul>` grid of one card type, 3 or 2 columns, with Pagination below (end side). · Card and its parts, ProgressBar, CardActions, Button, Pagination. · Libraries and collections of records (models, pillars, strategies).
- **LibraryCard** — one library item as a Card: `pillar`, `model`, `scoreScale`, `levelScale`. · Card parts, IconButton, Badge, Button, LevelItem. · Inside CardGrid on library pages.
- **DetailItem** — one label–value pair: text, Badge, Link, score, rating, text + Badge; stacked or inline; optional note and divider; `highlight` surface. · Badge, Link, Divider, RatingDisplay. · Read-only record fields.
- **DetailSection** — DetailItems in 1, 2 or 3 columns inside a comfortable Panel. · Panel, DetailItem. · The overview section of detail pages.
- **GroupedListGroup** / **QuestionItem** / **GroupedList** — collapsible groups of numbered questions with edit / delete actions. · Badge, IconButton, Divider. · Workshop questions, assessment structure reviews.
- **FeedbackNote** — a reviewer's note with status, meta and an optional response. · Badge. · Change review and approval screens.
- **TipCard** — a short tip with an icon, title and description. · — · Inside forms and modals, to explain a choice.
- **ListCard** — a titled list of BulletItems in `card` or `tinted` surface, toned. · BulletItem. · Strengths / gaps / recommendations lists on result pages.
- **KpiCard** — a collapsible KPI summary: overline, title, meta, value + value label, body slot. · — · KPI lists in Strategy execution.
- **SummaryPanel** — title, description, a big value and one visual (`segmented`, `status`, `progress`), footer slot. · Badge, SegmentedProgress, CardMeta, StatusBar, StatusLegendItem, ProgressBar. · Dashboard summary blocks (health, data freshness, budget).

### Data blocks

- **FilterBar** — search + up to 3 Selects + reset, `inline` or `labelled`; `role="search"`. · TextInput, Select, IconButton. · Above lists and tables. More than 3 filters → one "Filters" Drawer.
- **StatRow** — a `<ul>` of 3–6 StatCards on the grid (5-up is the exception). · StatCard, FeaturedIcon. · Key numbers at the top of a page.
- **ResultSummary** — the result header card: title, status, description, meta. · Badge, CardMetaItem. · Under the PageHeader of result pages.
- **StrategySummary** — the strategy overview card: vision, current / future values, pillar chips. · Badge. · Strategy overview.
- **VisionRoof** / **GoalCell** / **GoalColumn** / **LevelLabel** / **StrategyHouse** — the Strategy House drawing: roof with the vision, goal columns per pillar, level labels on the side. · FeaturedIcon. · Strategy Campus and the Strategy House view.
- **RoadmapGroup** / **RoadmapChart** — a period grid (years or quarters) with grouped bars. · — · Strategy roadmaps.
- **ProgressTreeItem** — a goal / initiative / project row with progress, codes, status, expandable children. · Badge, ProgressBar. · Execution progress trees.
- **TimelineItem** / **DayGroup** — an activity timeline: events grouped by day. · Badge. · History and audit logs (ActivityFeed page).
- **AlertItem** — one alert row (error, warning, info) for an alert list. · — · Alert lists (the AlertList pattern itself is an open question for Alaa: use or remove).
- **AIInsightsPanel** — AI summary, insights and recommendations as paragraphs, with an action. · Button, FeaturedIcon, Divider. · Bottom of dashboards and analysis pages.
- **CoverageGrid** — rows of PeriodChips with a period Select. · Select, Button, PeriodChip. · KPI data coverage by period.
- **AnalysisDetail** / **AnalysisCard** — a gap / recommendation analysis, as a detail view or a card with related projects. · Badge, Divider, BulletItem, Button, TableHeaderCell, TableCell. · Strategy analysis.
- **EditionTimelineEntry** / **EditionTimeline** — published editions on a vertical rail. · Button, Badge, AnalysisCard, BulletItem, table cells. · Strategy edition history.
- **GanttRow** / **LaneHeader** / **GanttChart** — initiative and project bars over quarters, grouped in lanes; `editions` or `roadmap` layout. Geometry from dates (handoff §17). · Badge, FeaturedIcon. · Transformation roadmaps and timelines.
- **FilterGroup** / **FilterPanel** — a collapsible panel of filter groups with chips. · TextInput, Button, ButtonGroupItem, Select, Toggle, Tag. · Kept for the reference screen only; new screens use the labelled FilterBar + a "Filters" Drawer.

### Builders

- **StructureTree** — the model structure as a tree, with count, add and actions; `empty` state. · Badge, Button, TreeItem, TreeNodeIcon, EmptyState. · Assessment and strategy builders (left pane).
- **QuestionFields** — the question form block: help text, evidence, answer settings. · Textarea, Select, Checkbox, Toggle. · Inside NodeEditor and ModalForm (question).
- **NodeEditor** — edit one tree node: fields, child items (sortable), delete. · IconButton, TextInput, Textarea, Button, SortableItem, TreeNodeIcon. · Builders (right pane).
- **LevelItem** / **ScalePreview** — a score or level scale preview. · — · Score / level scale screens and cards.
- **LibraryItem** / **LibraryPicker** — pick items from a library in a Modal: results, no results, grouped, checklist. · Modal, IconButton, TextInput, Checkbox, Badge, Link, Button, Select, EntityTag, Avatar. · "Add from library" flows.

### Forms

- **FormSection** / **FormPage** — form sections (comfortable Panels, 1 or 2 columns) under a PageHeader, with a FormFooter. · PageHeader, Panel, TextInput, Textarea, Button, FormFooter. · Full-page forms (settings, launch an assessment, create a record).
- **TableField** — a titled table inside a form, with count and add action; `empty` state. · Badge, Button, table cells, TextInput, IconButton. · Editable lists inside forms (owners, KPIs, members).
- **ToggleSection** — a section switched on by a Toggle, with description, status and content. · Toggle, Badge, Button, TableField. · Optional parts of a form.
- **ValueEntryRow** — enter one value with hint and previous value; edit or read-only. · TextInput. · KPI data entry.
- **Composer** — a one-line input + send button with label and note. · TextInput, Button. · Comments and replies.
- **ModalForm** — every short form in a Modal (34 forms: item, question, create pillar, change password, create list / contact / scales / strategy…). · Modal and most form components. · Creating or editing something small without leaving the page.
- **ChangeElementDialog** — add / edit / revise a strategy element in a change package (8 elements × 4 modes × 3 forms). · Modal, FormSection, Panel, TableField, ToggleSection, Tabs and form components. · Change Package flows.

## 3. Rules for building patterns in code

- Same skill and rules as components (`.claude/skills/build-react-component/SKILL.md`): tokens only, logical properties, every Figma variant as a story, LTR + RTL, axe, reviewer, audit.
- Patterns compose components; they never restyle them. A pattern's own CSS covers its layout only (grid, gaps, padding, landmarks).
- Slots become `children` or named `ReactNode` props; exposed instances become props that take that component.
- Big form sets (ModalForm, ChangeElementDialog) are one composition each, driven by a config file per Figma variant (D1 A, 13 Dec).
