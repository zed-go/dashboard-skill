---
name: sf-dashboard-blueprint
description: >
  Build Salesforce dashboards as modular, interactive, partner-deployable
  experiences. Covers all personas globally, 75/25 native/custom visual
  split, story-first data generation, ECharts widget patterns, FlexiPage
  composition, and demo-ready narrative. Use whenever creating or refactoring
  a Salesforce dashboard — prototype or production.
version: 2.0.0
---

# Salesforce Dashboard Blueprint — Global Skill

## Purpose

Deliver dashboards that are:
- Visually compelling and story-led per persona
- Interactive — every KPI routes to the correct destination
- Modular — widget architecture, not monoliths
- Defensible — 75% native Salesforce, 25% custom where native cannot
- Reusable — same widget library across all future demo builds
- Deployable — partner-grade metadata across orgs

---

## Mandatory Session Workflow

Run every session in this order. Do not skip steps.

### Chapter 1 — Lock the Story (Before Any Code)

1. Read `templates/session-brief.md` and fill with the user
2. Identify persona → load correct file from `personas/`
3. Define the narrative tension (what is good, what is concerning)
4. Define the visual story shape for each chart (see `story-shapes/`)
5. Confirm 75/25 split — check `visual-inventory.md` for every planned visual

**Do not generate data or write code until Chapter 1 is complete.**

### Chapter 2 — Schema Read and Data Generation

1. Run schema describe for every relevant object:
   ```bash
   sf sobject describe --sobject Opportunity --json
   sf sobject describe --sobject Account --json
   sf sobject describe --sobject Lead --json
   sf sobject describe --sobject Contact --json
   # add any custom objects relevant to the client
   ```
2. Map schema to narrative roles (see `data-rules/field-completeness.md`)
3. Generate data backwards from story shapes — not randomly
4. Run validation checklist before touching any dashboard component:
   - No "Demo", "Test", "Sample", "Placeholder" strings anywhere
   - All required fields populated
   - Related records internally consistent
   - Amounts in realistic ranges for the industry
   - Dates form a coherent timeline
   - Enough data points for charts to be meaningful (min 15–20 for trends)

### Chapter 3 — Build and Compose

1. Build Apex service layer first — data contracts before UI
2. Build widgets individually — one at a time, validate each
3. Compose in FlexiPage — container + child widgets
4. Validate every click-through destination
5. Run QA checklist (`templates/qa-checklist.md`) before declaring done

---

## Architecture Standard

### Structure — Always

```
DashboardContainer (parent LWC)
├── Global filters (date range, owner, region, segment)
├── Shared filter state passed as @api properties to children
└── Child widgets (one business purpose each):
    ├── kpiStrip
    ├── pipelineHealthWidget
    ├── trendLineWidget
    ├── leaderboardWidget
    ├── riskAlertsWidget
    ├── activityWidget
    └── [persona-specific widgets]

Apex Service Layer
├── One class per domain (PipelineService, ActivityService, etc.)
├── Cacheable methods where data is read-only
└── DTO/wrapper return types — no raw SObject returns to LWC

Config Layer
├── Custom Metadata for thresholds, labels, sort order
└── Navigation targets centralised in constants file
```

### Filter Wiring Pattern (Set Once, All Widgets Inherit)

In `dashboardContainer.html`:
```html
<c-pipeline-health-widget
  date-range={filterDateRange}
  owner-id={filterOwnerId}
  region={filterRegion}>
</c-pipeline-health-widget>
```

In each child widget JS:
```javascript
@api dateRange;
@api ownerId;
@api region;
```

This is the entire filter wiring. One pattern, set up in the container, inherited by every widget. No duplication.

---

## Visual Decision Rule — 75/25

**Always check `visual-inventory.md` before deciding how to build any visual.**

- 75% target: native Salesforce reports + standard dashboard components
- 25% allowed: ECharts custom LWC where native genuinely cannot deliver

When demoing, the honest client answer is:
> "The data layer is entirely standard Salesforce — Apex querying real objects
> with security best practice. Standard visuals use native report components
> any admin can maintain. The [specific visual] uses a custom chart library
> because Salesforce's native charts don't support [multi-series / heatmap /
> Nightingale Rose]. Any implementation partner would build it the same way."

---

## Interactivity Rules — Non-Negotiable

For every KPI tile, chart, or table row:

1. Define exact navigation target before writing any LWC:
   - Object list view (filtered)
   - Specific record page
   - Report or dashboard page
   - Custom Lightning page
2. Define filter context passed on navigation:
   - Which filters carry through
   - Same tab or new tab
3. Implement using NavigationMixin:
   ```javascript
   import { NavigationMixin } from 'lightning/navigation';
   export default class KpiCard extends NavigationMixin(LightningElement) {
     navigateToTarget() {
       this[NavigationMixin.Navigate]({
         type: 'standard__objectPage',
         attributes: { objectApiName: 'Opportunity', actionName: 'list' },
         state: { filterName: 'MyOpenOpportunities' }
       });
     }
   }
   ```
4. Validate every route manually after deploy

If a visual has no meaningful click target, mark it `informational-only` in
the clickthrough map. Never leave it undefined.

---

## Visual Quality Gates

Before any dashboard is declared complete:

- No unexplained whitespace at any common viewport size
- KPI cards align on consistent spacing scale (SLDS spacing tokens)
- Visual hierarchy: header → value → trend indicator, never flat
- Empty states are designed — not blank space or default text
- Loading states render a skeleton, not a spinner over empty space
- Error states show a message, not a JS error dump
- Charts have axis labels, legends, and tooltips
- No truncated labels on KPI cards
- Colour palette is consistent across all widgets on the page
- Mobile viewport checked — not just desktop

---

## Demo Mode vs Production Mode

**Demo mode** (default for this skill):
- Broad visibility model — single permset, open folder access
- Optimise for story clarity and visual impact
- Keep architecture modular anyway — no monoliths even in demos
- All data realistic, no placeholders, narrative tension built in

**Production/client mode** (flag explicitly to activate):
- Stricter permission sets and visibility segmentation
- KPI thresholds and labels moved to Custom Metadata
- Apex unit tests + LWC behavior tests
- Release hardening and API version pinning
- Preview sandbox test each Salesforce seasonal release

---

## Persona Library

All personas are in `personas/`. Load the relevant file at Chapter 1.

| File | Persona |
|---|---|
| `01-ceo-csuite.md` | CEO / C-Suite Executive |
| `02-cro-vp-sales.md` | CRO / VP of Sales / Revenue Leader |
| `03-cfo.md` | CFO / Finance Leader |
| `04-coo.md` | COO / Operations Leader |
| `05-sales-manager.md` | Sales Manager (Frontline) |
| `06-sales-rep-ae.md` | Sales Rep / Account Executive (IC) |
| `07-specialist-overlay.md` | Specialist / Overlay Sales AE |
| `08-service-manager.md` | Service Cloud Manager / Contact Centre Manager |
| `09-cmo-marketing.md` | CMO / VP Marketing / Chief Analytics Officer |
| `10-revops-sales-ops.md` | RevOps / Sales Operations |
| `11-it-admin.md` | IT Manager / CIO / Salesforce Admin |
| `12-field-service-manager.md` | Field Service Manager (FSL) |
| `13-csm.md` | Customer Success Manager / Success Architect |
| `14-chief-analytics-officer.md` | Chief Analytics Officer / Data Leader |

---

## ECharts Patterns

Custom visual patterns are in `echarts-patterns/`. Load the relevant pattern
when building a 25% custom visual.

| File | Visual |
|---|---|
| `trend-multi-series.js` | Multi-series trend line |
| `dual-axis-combo.js` | Dual axis bar + line |
| `heatmap.js` | Heatmap with drill hierarchy |
| `nightingale-rose.js` | Nightingale Rose / Coxcomb |
| `sparklines.js` | Inline sparklines in table |
| `point-map.js` | Geographic point map |
| `animated-kpi.js` | Animated KPI with delta indicator |
| `gradient-funnel.js` | Gradient colour funnel |
| `parameter-toggle.js` | User-controlled metric switching |

---

## Definition of Done

A dashboard build is complete only when:

1. Every widget has a single, named business purpose
2. Every interactive element routes to the verified correct destination
3. Layout has no unexplained whitespace at desktop and mobile
4. Data tells a coherent story with intentional tension — not flat/random
5. All fields populated, no placeholder strings anywhere
6. Apex service layer is clean and data contracts are stable
7. Filter wiring works across all widgets from the container
8. QA checklist passed in full

---

## Reference Repos

Do not copy — extract patterns only.

- `trailheadapps/lwc-recipes` — component communication, wire, navigation
- `trailheadapps/apex-recipes` — secure service patterns, DTO, tests
- `trailheadapps/dreamhouse-lwc` — end-to-end composition reference
