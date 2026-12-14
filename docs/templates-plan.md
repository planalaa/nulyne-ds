# Templates in code — plan (14 Dec 2026)

Plan only. Nothing is built yet, and nothing in Figma changes. Every figure below was read from the DS file (`RngKUPOsHTpz8bVBrAzQ7M`, cx-team seat, read-only, 14 Dec) and from the code on `main` (`f0aa37c`).

**Status (14 Dec, Alaa's answers on PR #3):** D1–D6 all **A** — see "Decisions" at the end. Order of work: (1) sync batch (14 Dec Figma decisions) and Storybook audit → (2) **Batch A**, placeholder data on the public site → (3) **Batch B**, scripts + CI + Storybook deploy → (4) T1 → T2 → T3. T4 onward waits for Batch 4 (sidebar, still open).

Templates are screens composed from our components and patterns. They live in the sandbox as a **preview**, like everything else there: product screens belong to front-end (Next.js).

---

## 1. Inventory

**17 template sets, 434 variants = 217 cases × 2 directions** (`dir=[ltr,rtl]` on every set). Every template has a Light and Dark preview through the theme switch; Figma has no theme variant.

| Template | Set · page | Cases (count) | Shell · Sidebar `product` | Handoff |
|---|---|---|---|---|
| SignInTemplate | 719:757 · SignIn 719:441 | `case` 2: signIn, forgotPassword | **none** (AuthLayout) | §7 |
| StrategyHouseTemplate | 1759:5591 · StrategyHouse 1759:5446 | `case` 1: default | **none** (PageHeader + StrategyHouse, by design) | §18 |
| DashboardTemplate | 694:4330 · Dashboard 694:2379 | `case` 4: default, createMenuOpen, notificationsOpen, languageMenuOpen | AppShell · `insights` | §7 |
| ResultTemplate | 660:3083 · Result 655:2 | **`tab`** 5: overview, participants, pillarAnalysis, gapAnalysis, aiRecommendations | AppShell · `insights` | §7 |
| SettingsTemplate | 714:5834 · Settings 714:4068 | `case` 5: profile, roles, changePasswordOpen, roleMenuOpen, deleteUserOpen | AppShell · `insights` | §7 |
| TakeAssessmentTemplate | 737:4965 · TakeAssessment 737:1475 | `case` 10: overview, dimensions, submitDialog, progressSavedDialog, questionChoice, questionChoiceAnswered, questionYesNo, questionYesNoAnswered, questionRating, myAssessments | AppShell · `insights` | §7 |
| LibraryTemplate | 780:7359 · Library 779:2 | `case` 13: pillarLibrary, pillarCardMenuOpen, modelsLibrary, modelCardMenuOpen, scoreScales, scoreScaleCardMenuOpen, levelScales, levelScaleCardMenuOpen, pillarPreviewOpen, modelDetail, createScoreScaleRangeOpen, createScoreScaleFixedOpen, createLevelScaleOpen | AppShell · `insights` | §7 |
| BuilderTemplate | 605:3116 · Builder 610:2503 | **`builder` × `case`**: 14 combinations (builder assessment / pillar; 11 case values: libraryPillar, dimension, empty, validationErrors, dimensionWithSubDimensions, subDimension, questionsOnly, createdPillar, question, addQuestionOpen, libraryPickerOpen — not every pair exists) | AppShell · `insights` | §7 "Builders" |
| ListTemplate | 764:7886 · List 760:2 | `case` 33 — **mixed sidebars**: 12 Insights (history, historyRowMenuOpen, lists, listsRowMenuOpen, createListOpen, listMembers, addContactMenuOpen, createContactOpen, importUpload, importUploaded, importMapping, importSelectList) · 20 Strategy (packagesHistory ×3, strategies ×2, workshops ×2, workflows, kpiLibrary, programs ×2, createStrategy… ×9) · 1 workspace (myProjects) | AppShell · `insights` 12 / `strategy` 20 / `strategyWorkspace` 1 | §7, §9, §10, §16 |
| RecordFormTemplate | 917:8067 · RecordForm 916:2 | `case` 8: goal, enabler, project, initiative, pillar, pillarDepartmentsOpen, projectTeamMembersOpen, enablerOwnerOpen | AppShell · `strategy` | §7, §12 |
| DetailTemplate | 915:5747 · Detail 914:2 | `case` 38: workshop ×5, kpi, program, workflow, version, strategyElements ×3, builder ×15, overview ×4, performance, history, preview ×6 | AppShell · `strategy` | §7, §9, §12, §13 |
| WizardTemplate | 1015:4528 · Wizard 1005:2 | `case` 17: configuration ×5 (incl. Department, Aligned, NoStrategy, Errors), questions ×2, participants ×5, review, createWorkflow, createVersion, editDraft, addBinding | AppShell · `strategy` | §8 |
| ChangePackageTemplate | 1099:5754 · ChangePackage 1098:2 | `case` 25: draft ×9, returned ×4, inReview ×2, closed, review ×9 | AppShell · `strategy` | §9 |
| StrategyAnalysisTemplate | 1533:2097 · StrategyAnalysis 1533:2 | `case` 25: editions ×4, createDraft ×3, draft ×5, edition ×3, explore ×6, editAnalysis, publish, regenerate, businessYear | AppShell · `strategy` | §15 |
| StrategyCampusTemplate | 1751:4664 · StrategyCampus 1747:18562 | `case` 1: default | AppShell · `strategy` | §18 |
| AnalyticsDashboardTemplate | 1448:3437 · AnalyticsDashboard 1445:2 | `case` 5: overview, performance, timeline, budget, risks (Option E) | AppShell · `strategyWorkspace` | §14, §17 |
| ProjectWorkspaceTemplate | 1631:7118 · ProjectWorkspace 1623:51973 | `case` 11: statusTab, budgetTab, kpisTab, commentsTab, information, statusDialogOpen, statusKpiMenuOpen, kpiHistoryOpen, commentsOpen, initiativeDetailsOpen, goalDetailsOpen | AppShell · `strategyWorkspace` | §16 |

**What each template uses** (instances placed in the template or its slots, LTR variants; icons left out):

| Template | Patterns and components |
|---|---|
| SignIn | AuthLayout, Button, Checkbox, Link, TextInput |
| StrategyHouse | PageHeader, StrategyHouse, GoalCell |
| Dashboard | AppShell, PageHeader, StatRow, CardGrid + Card parts, ChartCard, DataPanel, TableHeaderCell / TableCell, TextInput, Menu, NotificationPanel / NotificationItem, Button |
| Result | AppShell, PageHeader, Tabs, SplitLayout, Panel, ResultSummary, ScoreCard, CircularProgress, StatRow, ChartCard, DataPanel, FilterBar, Select, Table cells, Pagination, Disclosure, BulletItem, BreakdownItem, GapCard, RecommendationCard, Badge, CardMetaItem, Button |
| Settings | AppShell, PageHeader, FormPage / FormSection, SettingsLinkCard, DataPanel, FilterBar, Table cells, Pagination, Menu, ModalForm, ConfirmDialog, TextInput, Button |
| TakeAssessment | AppShell, PageHeader, Panel, CardGrid + Card parts, FilterBar, Select, ProgressSummary, ChoiceCard, RatingScale, Textarea, FileUpload, FileItem, FormFooter, ConfirmDialog, Badge |
| Library | AppShell, PageHeader, StatRow, StatCard, FilterBar, Select, TextInput, CardGrid, LibraryCard + Card parts, Menu, Modal, ModalForm, Panel, TreeItem, ScalePreview, LevelItem, ColorSwatch, ChoiceCard, Alert, Badge, Link, IconButton |
| Builder | AppShell, PageHeader, SplitLayout, Panel, StructureTree, TreeItem, SortableItem, NodeEditor, QuestionFields, ScalePreview, LevelItem, FormSection, FormFooter, LibraryPicker / LibraryItem, ModalForm, EmptyState, Alert, Select, TextInput, Textarea, TagInput, Checkbox, Badge, Link, Button |
| List | AppShell, PageHeader, StatRow, FilterBar, DataPanel, Table cells, Pagination, Tabs, Menu, ModalForm, Card parts, SettingsLinkCard, Stepper / StepItem, ChoiceCard, TableField, ToggleSection, TipCard, FileUpload, Select, NumberInput, TextInput, Textarea, ProgressBar, EntityTag, Alert, Badge, Link, Button |
| RecordForm | AppShell, FormPage / FormSection, Tabs, TableField, Table cells, ToggleSection, LibraryPicker / LibraryItem, Select, TextInput, Textarea, EntityTag, Badge |
| Detail | AppShell, PageHeader, Tabs, Panel, DetailSection / DetailItem, StrategySummary, CardGrid, ListCard, MetricCard, StatCard, DataPanel, FilterBar, Table cells, Pagination, GroupedList / GroupedListGroup / QuestionItem, ProgressTreeItem, RoadmapChart / RoadmapGroup, DayGroup / TimelineItem, ActivityItem, Disclosure, BulletItem, GapCard, FormulaBuilder, ChangeElementDialog, Modal, Menu, Tooltip, ToggleSection, Toggle, ButtonGroupItem, DateRange, FileItem, ProgressBar, EntityTag, FormFooter, Select, TextInput, Textarea, Divider, Alert, Badge, Link, IconButton, Button |
| Wizard | AppShell, Stepper, SplitLayout, Panel, FormPage / FormSection, DetailSection / DetailItem, GroupedList / GroupedListGroup / QuestionItem, TableField, Table cells, Tabs, ToggleSection, StatCard, FileUpload, FileItem, EmptyState, NumberInput, Select, TextInput, Textarea, Divider, Alert, Badge, IconButton, Button |
| ChangePackage | AppShell, PageHeader, SplitLayout, Panel, Stepper, Tabs, StatRow, Card parts, FactCard, FeedbackNote, ActivityItem, Disclosure, Table cells, EmptyState, Modal, Textarea, Checkbox, FormFooter, Divider, Alert, Badge, Button |
| StrategyAnalysis | AppShell, PageHeader, Breadcrumb, SplitLayout, Stepper, Tabs, FilterPanel / FilterGroup, EditionTimeline / EditionTimelineEntry, PeriodChip, AnalysisListItem, AnalysisCard, AnalysisDetail, CoverageGrid, MatrixCell, StatusTrendDot, GanttChart, Table cells, ChoiceCard, Disclosure, BulletItem, Tag, Toggle, ButtonGroupItem, Modal, EmptyState, FormFooter, Select, TextInput, Textarea, Divider, Alert, Badge, Button |
| StrategyCampus | AppShell, PageHeader, VisionRoof, PillarWheel, MaturityStateCard, StatCard, StatusLegendItem, GanttRow, LaneHeader, Card, Panel, Divider, Alert, Badge, Button |
| AnalyticsDashboard | AppShell, PageHeader, Tabs, Panel, SummaryPanel, ScoreCard, ProjectPerformanceCard, AIInsightsPanel, BarChart, BarListItem, PieChart, RadarChart, ChartLegendItem, ComparisonBarChart / Row, HeatmapCell, StatusBar / Segment / LegendItem, GanttChart / GanttRow, FeaturedIcon, Card parts, Table cells, Pagination, Tooltip / TooltipListItem, ProgressBar, Select, Alert, Badge, Button |
| ProjectWorkspace | AppShell, PageHeader, Tabs, Panel, KpiCard, ValueEntryRow, Composer, ActivityItem, ChangeLine, DetailItem, ListCard, MetricCard, Card, BulletItem, DateRange, Table cells, Menu, Modal, Tooltip, ChoiceCard, TagInput, ProgressBar, EntityTag, FormFooter, Select, TextInput, Textarea, Badge, Button |

**Already in code:** every one of these parts. 88 components, 22 Data display sets and 59 patterns are built. The only Figma part with no code twin is `Backdrop` (199:511), a single component that isn't in a set; in code, Modal and ConfirmDialog draw their own backdrop, so nothing is missing. `screens/AssessmentHistory` (P2, 13 Dec) is `ListTemplate case=history` built by hand. Batch T3 turns it into the template.

**Variant check:** templates are **not** counted. The 169 sets are 88 components + 22 Data display + 59 patterns (`scripts/check-variants.mjs` reads the three `docs/figma/*.txt` files). Proposal: a fourth snapshot, `docs/figma/template-sets.txt` (17 lines, the same format), with check-variants comparing each template's case list. That makes 186 sets.

### BuilderTemplate: the 14 cases vs the handoff's 12
The 22 Nov handoff lists 12. Figma has those 12 plus 2 later additions (node ids 814:…):

| builder | case | LTR node | In the 22 Nov handoff |
|---|---|---|---|
| pillar | dimension | 623:3400 | yes |
| pillar | empty | 623:2503 | yes |
| pillar | validationErrors | 623:3017 | yes |
| pillar | dimensionWithSubDimensions | 623:4102 | yes |
| pillar | subDimension | 623:4700 | yes |
| pillar | questionsOnly | 623:5594 | yes |
| pillar | **addQuestionOpen** | 814:37037 | **no — extra** |
| assessment | libraryPillar | 624:4783 | yes |
| assessment | empty | 624:4374 | yes |
| assessment | createdPillar | 624:5644 | yes |
| assessment | dimension | 624:6364 | yes |
| assessment | subDimension | 624:7188 | yes |
| assessment | question | 624:8179 | yes |
| assessment | **libraryPickerOpen** | 814:37158 | **no — extra** |

Code builds all 14 (Figma is the source); the two extras are noted in T3's PR. Nothing changed.

### Differences from Alaa's list
1. **ChangeElementDialog is a pattern, not a template.** It's on the Patterns page `1105:2` with 68 variants, already built (P6). Template count: 17, not 18.
2. **Counts not in your list:** Builder 14 (`builder × case`, not a plain `case`), Dashboard 4, Result 5 (the prop is **`tab`**), Settings 5, SignIn 2, TakeAssessment 10, Library 13, Detail 38, RecordForm 8, StrategyCampus 1, StrategyHouse 1.
3. **Matches your list:** List 33, Wizard 17, ChangePackage 25, AnalyticsDashboard 5 (Option E), StrategyAnalysis 25, ProjectWorkspace 11, StrategyHouse without an app shell.
4. **ListTemplate mixes three sidebars** (Insights 12 cases, Strategy 20, workspace 1). It can't sit in one batch without either splitting it or waiting for Batch 4.
5. **StrategyCampus has an app shell** with the `strategy` sidebar, so it waits for Batch 4. StrategyHouse doesn't.

---

## 2. Gaps before templates can be built

**Parts:** none missing (see above).

**Open items that touch templates**

| Item | Templates | Effect | Proposal |
|---|---|---|---|
| **Batch 4, sidebar item list** (Campus reference vs `strategyWorkspace`) | List (Strategy cases), RecordForm, Detail, Wizard, ChangePackage, StrategyAnalysis, StrategyCampus (`strategy`); AnalyticsDashboard, ProjectWorkspace, List myProjects (`strategyWorkspace`) | The Sidebar restyle and item swap change every Strategy template's shell | Build these after Batch 4 (T4 onward) |
| **F134** RoadmapChart `scale=quarter` | Detail (overview / performance cases) | Figma has no bar data for quarters | Code draws from data; build the year scale; quarter cases are flagged until the data is defined |
| **F64** 22 layers with no same-value token | Patterns used across templates | Code already uses the nearest token or `no-token.css` | Nothing new; waits for the front-end meeting |
| **F113** MenuItem help button inside a `menuitem` | Detail, Settings, List (menus with help icons) | axe `nested-interactive` | Keep axe's finding as known; waits for the front-end meeting |
| **F144** GanttChart opacity, no token | StrategyAnalysis, AnalyticsDashboard, StrategyCampus | Code writes it once in `no-token.css` | Known, no block |
| **Calendar popover** not built | Wizard, RecordForm, Detail, ChangeElementDialog (date fields) | "Choose date" only focuses the field | Date fields stay TextInput pattern; popover is front-end's |
| **TextInput trailing icon** | Every template with a date field | Code maps Figma's `trailingIcon` to a button (PR #1) | Done in code; listed for the meeting |
| **#26 contrast rows 3–11** | All | Known axe findings in Light | Reported, not fixed, as in the component batches |
| **#27 date error text** | Wizard, RecordForm | Undecided copy | Placeholder text, flagged |
| **#17**, Data Source column | RecordForm enabler KPI table | Handoff shape kept | Follow the handoff |
| **Real-domain emails in Figma template overrides** — **F173** (audit, group a, 14 Dec) | SettingsTemplate, RecordFormTemplate | 84 texts: Settings `profile`, `changePasswordOpen` (4× `Ahmed.Hassan@noma.com`); RecordForm `project` (8), `projectTeamMembersOpen` (40), `enablerOwnerOpen` (32) — 20 different `…@mos.gov.sa` addresses, LTR + RTL. F150 / F165 fixed only the pattern defaults | Code uses example.com. Figma fix later, under its own approval, exact node list first |

**Arabic copy for the content owner**
- **Already listed in the plan file:** our own Arabic in components and patterns (Tag, Pagination, Sidebar labels, chart names and more), plus the PageHeader meta (F108).
- **Expected from templates:** Figma has Arabic for every RTL variant. Where a template case has text only in English, or text inside slots I can't read, I'll write the Arabic and flag it in that batch's PR. The likely places are dialogs opened from menus, toasts and empty states.
- **Product owners** (open-questions.md): status thresholds, heatmap bands, budget measures, Strategy House categories and an Arabic copy review. Templates show these values as given in Figma.

---

## 3. Build order

One batch = one branch + one PR. Every batch starts with its simplest template.

**Not waiting for Batch 4**

| Batch | Templates (simplest first) | Cases | Size | Depends on | Risks |
|---|---|---|---|---|---|
| **T1** · shells | SignIn (2) → StrategyHouse (1) → Dashboard (4) → Result (5 tabs) | 12 | M | — | The first AppShell template: page layout, scrolling, TopBar menus and the "Open" overlay cases are set here for every later batch |
| **T2** · Insights forms and cards | Settings (5) → TakeAssessment (10) → Library (13) | 28 | L | T1 shell | Overlay cases (menus, dialogs) in preview mode; Library's 4 card kinds |
| **T3** · Insights lists and builder | ListTemplate Insights cases (12, replaces `screens/AssessmentHistory`) → Builder (14) | 26 | L | T1, T2 | Builder `builder × case` (not every pair); the import flow's 4 steps |

**Waiting for Batch 4 (the sidebar decision and restyle)**

| Batch | Templates | Cases | Size | Risks |
|---|---|---|---|---|
| **T4** · Strategy lists and forms | RecordForm (8) → ListTemplate Strategy cases (20) | 28 | L | The first `strategy` shell; create-strategy dialog flow (9 cases) |
| **T5** · Strategy detail | Detail (38) | 38 | XL | Largest set; F134 quarter scale; FormulaBuilder; ChangeElementDialog opened from the page |
| **T6** · Wizard and Campus | StrategyCampus (1) → Wizard (17) | 18 | M | PillarWheel and Gantt in one page; Wizard error states |
| **T7** · Change package | ChangePackage (25) | 25 | L | Reviewer cases, approve / reject / cancel dialogs |
| **T8** · Strategy analysis | StrategyAnalysis (25) | 25 | L | Explore views (timeline, Gantt, matrix, table); F144 |
| **T9** · Dashboards | ListTemplate myProjects (1) → AnalyticsDashboard (5) | 6 | M | Charts are reference SVG (no chart library chosen); the 5 tabs are chart-heavy |
| **T10** · Project workspace (last, decision 30 Nov) | ProjectWorkspace (11) | 11 | M | — |

Sizes are a rough guide. **S** means under half a day, **M** a day, **L** two days and **XL** three or more, including checks.

**Decided (D4 A, 14 Dec):** T1–T3 go ahead; T4 onward waits for Batch 4, which is still open on Alaa's side. If Batch 4 is still open when T3 is done, I'll stop and report; I won't start T4.

---

## 4. Template API

**D1 · Template API**
- **A (recommended):** one component per template with Figma's case prop, as the handoff writes it: `<ListTemplate case="history" />`, `<BuilderTemplate builder="pillar" case="question" />`, `<ResultTemplate tab="overview" />`.
  - The case picks a **case file** (`ListTemplate.cases.ts`): sample data, plus which overlay is open.
  - Overlays render in preview mode, in place. That's how Modal and Menu previews work today.
  - The template has no `dir` prop. Direction and theme come from the page (`dir`, `data-theme`), as for every component.
  - It matches Figma one to one, and the variant check can compare case lists.
- **B:** templates take real data and state props (`<ListTemplate rows={…} openMenu="row-3" />`), and the cases are only story fixtures. This is closer to product code, but further from Figma, and the case list lives only in stories.

The case files under A can turn into B's fixtures later, so A doesn't block B.

**Cases, data and direction (with A)**
- **Case file:** each case carries the sample data in English and Arabic, copied word for word from Figma, with test data flagged in comments. Shared sample sets (users, strategies, assessments) live in one `templates/sample-data.ts`, so the same person and strategy look the same on every screen.
- **Folders:** `sandbox/src/templates/<Name>/` holds `<Name>.tsx`, `.css`, `.cases.ts` and `.stories.tsx`.
- **Direction:** the RTL text comes from each case's Arabic sample. Code never switches language by itself.

**D2 · Stories and Figma variants (case × dir)**
- **A (recommended):** one story per case. The Storybook toolbar picks the direction and theme, as now. A small script renders every story in LTR and RTL for the screenshot comparison, so each Figma variant (case × dir) maps to one story in one direction. Stories stay readable: List has 33, not 66.
- **B:** one story per case × dir, with `dir` fixed in the story. It's a one-to-one list with Figma, but doubles the stories (434), and the toolbar's direction switch no longer means anything for templates.

**Sandbox page:** a "Templates" page with the same Light/Dark and LTR/RTL switches. It lists templates grouped like the Figma pages and opens one case at a time at full size.

---

## 5. Checks per batch

**Same as the component batches**
- `npm run build`: tokens, TypeScript, raw-value scan, variant check (plus template case lists once `template-sets.txt` exists) and the Vite build.
- axe (WCAG 2.1 A + AA) on every story, in Light + LTR and Dark + RTL. Known findings are reported, not fixed.
- A keyboard pass with real key presses: skip link, landmarks (one `main`, one `h1`), tab order, menus, dialogs (focus in, focus trapped, returned to the trigger, Esc), tabs, tables and pagination.
- The reviewer agent on the template sets in Figma, with findings going straight into the audit.

**Added for templates**
- **Screenshot comparison per case:** Figma `get_screenshot` per case × dir, next to the story in the same direction at the same width (1440 for AppShell templates). Every visible difference is listed; differences that follow the docs are named as such.
- **Digits** (#23): Latin 0–9 everywhere, with "،" as the Arabic separator and U+200F before codes, checked by a scan of the rendered RTL text.
- **Arabic text at 14px or larger:** checked by the same computed-style scan used for components.
- **Reference copy word for word:** every English and Arabic string is compared with Figma's text layers for that case, and test data is flagged, not fixed (rule 7). Exceptions: placeholder data for the public site (§7) and our own Arabic, both listed in the PR.
- **Shell consistency:** the same TopBar, Sidebar items and user footer in every case of one product.

---

## 6. Batch B — scripts, CI and the Storybook deploy (one PR, before T1; not added yet)

**Decided (D6 A, 14 Dec):** CI goes in its own PR before T1, together with the Storybook build and its Netlify deploy. All three touch the same scripts and deploy settings, and the Storybook audit (the next step) feeds into them.

**Planned changes**
- **npm scripts:**
  - `build-storybook`: `storybook build -c sandbox/.storybook -o sandbox/dist/storybook`, so Storybook ships inside the sandbox deploy at `/storybook`.
  - `test:a11y`: Storybook test-runner + axe, Light/LTR and Dark/RTL, comparing against a known-findings file (the #26 rows), so known items don't fail the PR.
- **`netlify.toml`:**
  - build command `npm run build && npm run build-storybook`; publish stays `sandbox/dist`, and Storybook appears under `/storybook`.
  - `X-Robots-Tag: noindex` header, plus `robots.txt`.
  - **Alternative:** a second Netlify site for Storybook. The free plan allows it, but it's two sites to keep in step.
- **The CI workflow below** goes in `.github/workflows/`.
- **Dev dependencies:** `@storybook/test-runner`, `axe-playwright`, `playwright`, pinned and checked for Storybook 11 support first.
- **Order:** Batch B lands after Batch A, so the Storybook deploy never publishes client data.

### CI workflow (draft)

```yaml
# .github/workflows/pr-checks.yml — draft, not committed
name: PR checks
on:
  pull_request:
    branches: [main]
permissions:
  contents: read
concurrency:
  group: pr-${{ github.event.pull_request.number }}
  cancel-in-progress: true
jobs:
  build:
    runs-on: ubuntu-latest
    timeout-minutes: 20
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 24
          cache: npm
      - run: npm ci
      # tokens → tsc → raw-value scan → variant check → Vite build
      - run: npm run build
  a11y:
    needs: build
    runs-on: ubuntu-latest
    timeout-minutes: 30
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 24
          cache: npm
      - run: npm ci
      - run: npx playwright install --with-deps chromium
      - run: npm run build-storybook -- --quiet
      # axe on every story, Light+LTR and Dark+RTL; fails only on findings not in the known list
      - run: npm run test:a11y
```

**Needs before it can run**
- **New npm scripts:** neither `build-storybook` nor `test:a11y` exists yet (today: `tokens`, `tokens:export`, `dev`, `storybook`, `sandbox:check`, `build`). It would use `@storybook/test-runner` with `axe-playwright`, plus a small known-findings list (the #26 rows), so known contrast items don't fail every PR. Today's axe runs are browser scripts, not an npm script.
- **Secrets:** none. Figma reads (screenshot comparison, reviewer) stay local, because they need the cx-team Figma login; a Figma token in CI would be a secret and needs a seat.
- **Paid plans:** none needed.
  - GitHub Free gives private repos a monthly allowance of Actions minutes (2,000 at the time of writing), which this fits.
  - Netlify already builds deploy previews on the free plan, which has a monthly build-minute limit. Two builds per PR (Actions + Netlify) count against separate allowances.

---

## 7. Public site

The Netlify site (`sandbox/dist`, the free plan) and its deploy previews are **public**: anyone with the link can open them. Template copy in Figma includes the following.

| Content in Figma templates | Examples (counts in LTR variants) | Risk |
|---|---|---|
| Client and organisation names | "Ministry of Sport" (17), "Saudi MoS 2026 Strategy Preview" (8), "Marketing & Media Authority", "PlanA Agency" (35), "Deliver every Ministry service…" | Names a real client and its plans |
| Real-domain emails | 20 `…@mos.gov.sa` addresses (RecordForm), `Ahmed.Hassan@noma.com` (Settings) — F173 | Look like real staff addresses |
| Person names | "Ahmed Hassan" (345), "Sara Ahmed" (79), "Ahmed Saleh", "L. Saeed", "Morhaf Alwassouf", "Dr. K. Al-Faisal", "Emma Dubois", "Mickael Parker" | Some may be real people |
| Strategy content | Vision and goal statements, KPIs, budgets, program names | The client's strategy, possibly not public |
| Product copy | Menus, labels, buttons, empty states | Fine to publish |

The current site already shows a little of this: "Ministry of Sport" and "وزارة" in 3 files, "PlanA" in 4, and "Ahmed Hassan" in 10. None of the email domains are there.

**D3 · Handling it**
- **A (recommended):** placeholder data for everything in the first four rows; product copy word for word.
  - A mapping table in each template's case file (Figma text → placeholder) shows exactly what was replaced, flagged as test data (rule 7).
  - The organisation becomes "Sample Organisation" / "جهة نموذجية", people get neutral sample names, emails use `example.com`, and strategy statements become neutral samples of the same length (so the layout is unchanged).
  - Also: add `noindex` (a meta tag plus a `robots.txt` disallow) to the site, so search engines skip it.
- **B:** keep Figma's text word for word and leave templates out of the public deploy. A build flag would drop the Templates page and stories from `sandbox/dist`; templates would then run only locally (`npm run dev` / Storybook). The copy stays exact, but there's no shareable link for front-end.
- **C:** Netlify password protection. It needs a paid Netlify plan, and keeps exact copy online.

**Decided (14 Dec): D3 A, and stricter.** `noindex` is not protection, so until Mustafa / IT answer (open-questions, Mustafa F), everything on the public site — sandbox, Storybook, deploy previews — is treated as public:
- **No client strategy text:** vision, goals, KPIs, programs, budgets → neutral samples of about the same length.
- **No real-looking organisation or person names:** "Organisation A" / "الجهة أ", people like "Sara Ali" / "سارة علي".
- **No real email domains:** `name@example.com`.
- **Product copy** (labels, buttons, menus, empty states) stays word for word.
- Each template's case file keeps a mapping table (Figma text → placeholder), flagged as test data (rule 7).

The 21 real-domain emails in Figma are **F173** (group a). The Figma fix comes later, under its own approval, with the exact node list first.

### Batch A — placeholder data on what's already public (own branch → PR, before any template batch)
Scan of `sandbox/src` on 14 Dec:
- **Organisation names:** "Ministry of Sport", "وزارة …" and "الرياضة", in `components/Sidebar/Sidebar.preview.tsx` and `patterns/ChangeElementDialog/ChangeElementDialog.config.tsx`. "Sport" also appears in `patterns/ModalForm/ModalForm.config.tsx`, and "هيئة" in ModalForm, Sidebar preview and `components/PageHeader/PageHeader.stories.tsx`.
- **"PlanA" / "Plan A":** LibraryCard, LibraryPicker and LibraryItem previews; BarListItem, MenuItem and Select stories; `components/catalog.tsx`.
- **Person names:** "Emma Dubois" (`components/TableCell/TableCell.preview.tsx`), plus any other full names from Figma samples. These are checked name by name.
- **Emails:** all 8 already use `example.com`.
- **Client strategy text:** vision, goal and KPI statements in the ChangeElementDialog, ModalForm and pattern previews. A full scan is part of Batch A.

Done when a scan for the names list, plus strategy keywords in English and Arabic, finds nothing; the build, axe and the variant check pass; and screenshots show unchanged layouts (placeholders of about the same length).

---

## Decisions (Alaa, 14 Dec, on PR #3)
1. **D1 Template API → A:** a `case` prop as in the handoff, one sample-data file per template.
2. **D2 Stories → A:** one story per case, direction from the toolbar.
3. **D3 Public site → A, for now:** placeholder data + `noindex`. Until Mustafa / IT answer, there's no client strategy text, no real-looking organisation or person names, and no real email domains (§7). That includes what's already public (Batch A).
4. **D4 Batch 4 → A:** T1–T3 now; T4 onward waits for Batch 4.
5. **D5 Variant check → A:** add `docs/figma/template-sets.txt`, so the check covers 186 sets. It's done in T1, with the other templates' lines added as their batches land.
6. **D6 CI → A:** its own PR before T1, planned together with the Storybook build and deploy (Batch B, §6).

## Open questions
- **Batch 4 (Alaa):** which Strategy item list is current (Campus reference 7784:32477 or `strategyWorkspace`)? This blocks T4–T10.
- **Public site (Mustafa / IT):** may reference strategy content be shown publicly? It's on the Mustafa list as F; until then it's replaced.
- ~~Real-domain emails in Figma~~ → recorded as **F173**. The Figma fix comes later, with the node list first.
- ~~Builder cases~~ → 14 in Figma: the handoff's 12, plus `pillar · addQuestionOpen` and `assessment · libraryPickerOpen` (table in §1). Code builds all 14.
