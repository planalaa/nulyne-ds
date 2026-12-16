# Decisions log (newest wins)

| Date | Decision |
|---|---|
| 16 Dec | **Minimum font size 14px in the product** (management). The 11 English styles below 14px are 14/20, same as the Arabic ones; style names stay. Long BarChartColumn labels: max 2 lines, full name in a tooltip and in the data table. |
| 16 Dec | **After Mohamed's review comments:** all icons draw a 1px stroke at every size (`icon/strokeWidth`) · RatingScale is a joined segmented scale · the current StepItem is filled · TableField header action is Button md · change types read Added · Edited · Deleted (مُضاف · مُعدَّل · محذوف), values stay `add \| edit \| delete`. |
| 16 Dec | **Background option F, Light only** (Dark unchanged, no new primitives): `bg/page` gray/50, `bg/surfaceSunken` gray/75, `bg/hover` gray/75, `border/subtle` gray/150, `border/default` gray/300. A hovered table row has the same colour as the table header, by decision. |
| 13 Dec | **Mustafa v0.6 decisions** (`docs/source/mustafa-decisions-2026-12-13.md`, plan `docs/mustafa-decisions-plan.md`): #1–3 revert to AA-passing tokens (`border/input` gray/400 Light, primary/400 Dark; `text/subtle` primary/500 Light; StatCard info label `text/secondary`, value `text/info`) · #4–11 keep as built · #12, #13 (keep `PR`), #25 approved as sets · #14 / #24 approved with changes: Campus and its Strategy Timeline follow the new reference (compared 13 Dec: matches, sidebar via #15), Strategy House as is · #15 one Insights-style sidebar for every product, Strategy items stay (template swap on hold for the item list) · #16 naming approved · #17 phase plan open (Alaa) · #23 **Latin 0–9 for all numbers in Arabic and English UI** (neither A nor B), RTL kept. Applied in Figma 13 Dec (Batches 1–3) and in code 14 Dec. |
| 11 Dec | Make the DS agentic, following the "Agentic Design System – Guide 2026". Start: this folder, CLAUDE.md and docs/. |
| 9 Dec | v0.6 for Mustafa's review (page "Review · v0.6"). |
| 9 Dec | Sidebar (Mustafa): one design for all products — the Insights sidebar; each product's items are defined with the business; Strategy uses the newer items (workspace switcher, sections) inside it. |
| 9 Dec | Property conventions: `isExpanded`; danger → `error`; colour base `default` → `neutral`; `isCollapsed`; NotificationItem and ConfirmDialog `tone`; CardDivider `variant`. |
| 9 Dec | New semantic `bg/category/1–11` for categorical identity fills. CardGrid uses a `cards` slot. |
| 9 Dec | Strategy House is its own page with no app shell, as the reference. |
| 8 Dec | Strategy Dashboard = Option E (Mustafa). Strategy Campus is a separate page, not the Overview tab. |
| 30 Nov | Build process: options on the Playground → Alaa approves → LTR → RTL. |
| 30 Nov | Strategy dashboard: build only the options in the Strategy file. StrategyDetails and AnalyticsDashboard are two templates; StrategyWorkspace becomes Detail cases; ProjectWorkspace last. |
| 29 Nov | Templates and dialogs from Strategy references use the reference copy word for word. When docs conflict, follow the newer decision. Each pattern has its own page. |
| 23 Nov | My Projects and the project workspace are Strategy screens, not PMO. Workflow Management (Admin) is in scope. Detail-page header = PageHeader options, not a new pattern. |
| 17 Nov | Mustafa approved the V1.0 components (v0.3). Next: patterns (atomic, scalable), desktop 1728 only. |
| 12 Nov | Reference = Insights + old kit; Strategy only for which parts are needed. |
| 11 Nov | Mustafa approved foundations (colours with AA fixes, type scale incl. 11 and 13px). Component token rule. Heights don't change with language. |
| 9 Nov | New, independent DS; old kit is reference only. Naming convention agreed with Ahmed and Hani. One theme for all products; Arabic in V1.0; Dark designed, Light ships first. |

Full detail and API per component: the front-end handoff (see `docs/sources.md`).
