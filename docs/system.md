# The system

## NuLyne
Government-sector enterprise management SaaS for ministries (examples use AED). Five connected products; each product's output is the next one's input. AI agents propose; people review and approve.

| Product | Area |
|---|---|
| Insights (= Noma) | Organisational assessment |
| Blueprint (Strategy) | Strategy: workshop, strategy house, KPIs, initiatives, RACI |
| Framework | Operating model |
| Execution (PMO) | Projects, Gantt, status — **no logic until business requirements arrive** |
| Momentum | Change management |

Product UI is English today; Arabic (RTL) is supported from V1.0.

## Team
- **Alaa** — Product Designer, leads the DS, owns the token export.
- **Mustafa** — design manager, approves the DS.
- **Ahmed, Hani** — front-end (Next.js, no Tailwind); co-own token architecture, naming, JSON and pipeline.
- **Mohammed Bash** — sets up the token build (Style Dictionary or similar → plain CSS variables).

## Figma files
| File | Role | Key |
|---|---|---|
| NuLyne Design System v.01 | The library we build | `RngKUPOsHTpz8bVBrAzQ7M` |
| NuLyne Insights | Reference (styling + components) | `JGEq0z1Qk3qG388wawyxFF` |
| NuLyne Strategy | Reference (which parts are needed; final for Strategy-only parts) | `4Rm6r41kta39TcqM43sXgK` |
| Old UI kit | Reference only | `zCHk8MjGt90geeB30ZYqvp` |
| Proposal board (FigJam) | For Mustafa | `ev78pXLCtshiQrUUh6AtIG` |

## DS file structure
Cover · Getting started · Changelog · Review · v0.6 · — Foundations — (Color, Typography, Spacing & layout, Radius & border, Elevation, Iconography, Accessibility) · — Components — (one page per component) · — Patterns — (one page per pattern) · — Templates — (one page per template) · — Working — (Playground).

## Status (11 Dec 2026) — v0.6
- Foundations approved by Mustafa 11 Nov. Components approved 17 Nov.
- Patterns built. Templates built for Insights and every Strategy screen found in the 7 Dec rescan.
- v0.6 is waiting for Mustafa's review (page "Review · v0.6").
- Size: 463 variables (Primitives 188, Semantic 157, Component 118; 4 `border/*Subtle` added 14 Dec, `icon/strokeWidth` 16 Dec, `border/divider` 17 Dec; `font/size/10–13` and `statCard/infoLabel`, `infoValue` removed 21 Dec) · 172 component sets (Components pages 88, with 2,353 variants · Patterns pages 81, 22 of them on "Data display" · Foundations 3: Flag, Logo, LogoMark) + 17 template sets · 1,666 icons · 17 templates (LTR + RTL).
- Desktop only, frame width 1728. No mobile yet.

## Templates
Insights: Builder, Dashboard, Result, Settings, SignIn, TakeAssessment, Library.
Strategy: List, Detail, RecordForm, Wizard, ChangePackage (uses the ChangeElementDialog pattern), StrategyAnalysis, ProjectWorkspace, AnalyticsDashboard (Option E), StrategyCampus, StrategyHouse (no app shell).
