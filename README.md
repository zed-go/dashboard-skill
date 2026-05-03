# Salesforce Dashboard Skill for Cursor

A Cursor AI skill for building slick, interactive, story-led Salesforce dashboards
that are defensible to clients and implementation partners — not just impressive in a demo.

---

## The Problem This Solves

Building Salesforce dashboards in Cursor without a structured skill leads to the same
problems every time:

- Cursor generates a single large LWC component that looks like a dashboard but is not
  maintainable, testable, or deployable by a partner
- Data is generated with placeholder names, flat distributions, and no narrative tension
  — the charts render but tell no story
- Visuals are built from scratch each session with no consistency in styling, spacing,
  or Salesforce design language
- There is no clear decision on what should be native Salesforce vs custom code, so
  everything ends up custom and hard to defend in a client conversation
- Click-through navigation is broken or missing — KPIs go nowhere

This skill fixes all of that by giving Cursor a structured workflow, a full persona
library, pre-built chart patterns in Salesforce SLDS styling, strict data generation
rules, and a clear 75/25 native vs custom framework — before a single line of code
is written.

---

## What This Skill Does

When you reference this skill in Cursor, it enforces a three-chapter build process:

**Chapter 1 — Lock the story before touching any code**
Cursor loads the relevant persona file (CEO, CRO, Sales Manager, etc.), defines the
narrative tension for the dashboard (what is going well, what is concerning), maps
every visual to a story purpose, and decides which visuals are native Salesforce and
which require custom ECharts components.

**Chapter 2 — Read the org schema, then generate data backwards from the story**
Cursor reads the actual Salesforce object schema from the org — picklist values, custom
fields, required fields, field types — before generating a single record. Data is then
generated to match the story shape defined in Chapter 1, not randomly. Stage
distributions, rep performance tiers, amounts, dates, and related records are all
deliberate. No placeholder names, no empty fields, no flat distributions.

**Chapter 3 — Build modular widgets and compose the dashboard**
Cursor builds an Apex service layer first, then individual LWC widgets (one per business
purpose), then composes them into a FlexiPage. Every clickable element has a verified
navigation target. Filters pass from the parent container to all child widgets
automatically via a single wiring pattern set up once.

---

## The 75/25 Rule

Every visual decision is governed by a simple rule:

**75% native Salesforce** — standard report-based charts (bar, line, donut, funnel,
gauge, table, scatter). These are fully maintainable by an admin, deployable across
orgs, and immediately defensible in any client conversation: "your admin team can
own and update this without a developer."

**25% custom ECharts** — only for visuals that Salesforce genuinely cannot produce
natively: multi-series trend lines, dual axis combos, heatmaps, Nightingale Rose
charts, animated KPI tiles with delta indicators, waterfall charts, and gradient
funnels. Every custom visual uses SLDS colour tokens, Salesforce Sans typography, and
Lightning card styling so it looks native even though it is not.

When a client or partner asks why something is custom, the answer is always honest
and specific: "Salesforce's native line chart supports a single data series. Showing
pipeline vs target vs attainment on the same axis requires a custom component — any
implementation partner would build it the same way."

---

## SLDS-Consistent Styling

All custom ECharts visuals use a single SLDS base configuration that ensures every
chart looks native to Salesforce Lightning:

- Colours — Salesforce brand palette (#0070D2 blue, semantic success/warning/error tokens)
- Typography — Salesforce Sans at correct sizes (11px axis labels, 13px tooltips)
- Grid lines — #F3F3F3, very faint, matching native report charts exactly
- Tooltips — white card with #DDDBDA border and subtle shadow matching Lightning cards
- Backgrounds — transparent, inheriting the lightning-card white background
- Bar corners — 2px radius matching Lightning's design language
- Legends — horizontal, bottom-aligned, #706E6B grey text

No neon colours, no heavy gradients, no large bold titles, nothing that looks like
it came from a different product. Custom charts sit next to native components and
feel like they belong on the same page.

---

## Personas Covered (14 Total, Global)

Every persona has a dedicated file with pre-mapped KPIs, recommended visual types,
native vs custom decisions, narrative tension templates, click-through maps, data
shape guidelines, and suggested layout arrangements.

01  CEO / C-Suite              — Is the business healthy and on track strategically?
02  CRO / VP of Sales          — Is revenue growth predictable and pipeline healthy?
03  CFO / Finance Leader       — Are we hitting targets with controlled costs?
04  COO / Operations           — Are operations efficient and scalable?
05  Sales Manager (Frontline)  — Is my team performing and is forecast reliable?
06  Sales Rep / AE (IC)        — What do I need to do today to hit my number?
07  Specialist / Overlay AE    — How is my specialist pipeline vs core AEs?
08  Service Cloud Manager      — Are customers being served quickly and well?
09  CMO / VP Marketing         — Is marketing generating quality pipeline efficiently?
10  RevOps / Sales Operations  — Is the revenue engine clean and predictable?
11  IT Manager / CIO / Admin   — Is the platform healthy, adopted, and secure?
12  Field Service Manager      — Are technicians scheduled and compliant?
13  Customer Success Manager   — Are accounts healthy and on track to renew?
14  Chief Analytics Officer    — Is data trusted, governed, and democratised?

---

## What Each File Does

SKILL.md
  Master instruction file. Cursor reads this first every session. Contains the full
  three-chapter build workflow, architecture standards, filter wiring pattern,
  interactivity rules, visual quality gates, and demo vs production mode behaviour.

visual-inventory.md
  The complete 75/25 decision table. Every chart type listed as native or custom,
  with notes on native limitations and justification scripts for client conversations.

personas/00-index.md
  Quick reference across all 14 personas with primary question and narrative tension
  guide by persona type.

personas/01-14-*.md
  One file per persona. Each contains KPIs, visual types, native/custom decision per
  KPI, narrative tension template, click-through map, data shape guidelines, and
  suggested visual layout.

story-shapes/pipeline-funnel.md
  Template for defining funnel stage distribution before data is generated. Includes
  default distributions for healthy, conversion-problem, and deals-stalling stories.

story-shapes/trend-line.md
  Template for defining time-series curve shape before data is generated. Includes
  default index values for growth, seasonal, recent-dip, recovery, and declining stories.

story-shapes/rep-performance-and-account-health.md
  Template for defining rep performance tiers and account health distributions before
  any records are created. Prevents all-green or random rep data.

data-rules/data-generation-rules.md
  10 strict rules covering schema reading, placeholder prevention, stage distributions,
  amount ranges by industry and segment, date logic, rep consistency, related record
  chains, and minimum data point counts per chart type.

templates/session-brief.md
  Filled in at the start of every build session. Locks company context, persona,
  narrative tension, visual story shapes, 75/25 decisions, click-through map, and
  data requirements before any code is written.

templates/qa-checklist.md
  30+ checks across data quality, visual quality, interactivity, architecture, and
  story coherence. Nothing ships without passing this.

templates/DashboardDomainService.cls
  Apex service scaffold with with sharing, WITH USER_MODE, DTO/wrapper return types,
  filter-aware queries, and currency formatting. Copy and rename per dashboard domain.

echarts-patterns/all-patterns.js
  Nine ready-to-use ECharts configurations all pre-styled with SLDS tokens.
  Multi-series trend, dual axis combo, enhanced bar, gradient funnel, heatmap,
  Nightingale Rose, animated KPI tile, waterfall, and sparkline.

---

## How to Use in Cursor

Two options. Both work. Option B is recommended.

---

Option A — Remote (Cursor reads from GitHub each session)

No local setup needed. Cursor fetches the skill files directly from GitHub.

1. Go to Cursor Settings -> Rules for AI
2. Paste this:

  When building Salesforce dashboards always follow the sf-dashboard-blueprint skill.

  Skill location: https://raw.githubusercontent.com/zed-go/dashboard-skill/main/SKILL.md

  Key files to load per task:
  - personas/[01-14]-*.md        load the relevant persona file before building
  - visual-inventory.md          check before every visual decision
  - data-rules/data-generation-rules.md   follow before generating any data
  - story-shapes/                fill in the relevant template before data generation
  - echarts-patterns/all-patterns.js      use for all 25% custom visuals
  - templates/session-brief.md   fill in at the start of every session

Pros: Nothing to install, always reads the latest version from GitHub.
Cons: Requires internet connection, slightly slower to load each session.

---

Option B — Local (clone once, works offline, recommended)

Clone the repo to your machine once. Cursor reads it locally — faster, works
offline, and updating is just one git pull.

Step 1 — Clone to your machine:
  git clone https://github.com/zed-go/dashboard-skill.git ~/.cursor/skills/dashboard-skill

Step 2 — Add to Cursor Settings -> Rules for AI:
  When building Salesforce dashboards always follow the sf-dashboard-blueprint skill.

  Skill location: ~/.cursor/skills/dashboard-skill/SKILL.md

  Key files to load per task:
  - personas/[01-14]-*.md        load the relevant persona file before building
  - visual-inventory.md          check before every visual decision
  - data-rules/data-generation-rules.md   follow before generating any data
  - story-shapes/                fill in the relevant template before data generation
  - echarts-patterns/all-patterns.js      use for all 25% custom visuals
  - templates/session-brief.md   fill in at the start of every session

Step 3 — To update the skill in future:
  cd ~/.cursor/skills/dashboard-skill && git pull

Pros: Fast, works offline, one pull command updates everything everywhere.
Cons: Requires the initial clone step.

---

Starting a session (same for both options):

  Use the sf-dashboard-blueprint skill.
  Client: [company name], [industry]
  Persona: [role]

Cursor loads SKILL.md, pulls the right persona file, runs the three-chapter
workflow, and builds from proven patterns rather than from scratch.

---

## What Changes With This Skill vs Without It

Without this skill                          With this skill
------------------------------------------  ------------------------------------------
One large monolithic LWC component          Container + individual modular widgets
Data generated randomly                     Data generated backwards from story shape
Placeholder names and empty fields          Realistic industry-appropriate data
ECharts default styling                     SLDS tokens — looks native to Lightning
No native vs custom decision                75/25 framework enforced before building
Click-through navigation broken             Every element mapped before code written
Hours correcting data mid-session           Story and data locked in 15 mins upfront
Patterns rebuilt from scratch each time     Proven ECharts configs loaded directly

---

## Reference Repos

Pattern extraction only — do not copy wholesale into your projects.

- https://github.com/trailheadapps/lwc-recipes    component communication, wire, navigation
- https://github.com/trailheadapps/apex-recipes    secure service patterns, DTO, tests
- https://github.com/trailheadapps/dreamhouse-lwc  end-to-end composition reference
