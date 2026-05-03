# Visual Inventory — 75/25 Decision Reference

Check this file before deciding how to build any visual.
Native = standard Salesforce report component. Custom = ECharts LWC widget.

## Decision Rule

1. Check the table below
2. If Native ✅ — build as a standard Salesforce report + dashboard component
3. If Custom ✅ — build as ECharts LWC, load the relevant pattern from `echarts-patterns/`
4. If both — prefer native unless the client story specifically requires the custom version

---

## Full Visual Inventory

| Visual Type | Native SF | Custom ECharts | Notes |
|---|---|---|---|
| **KPI / Metric tile** | ✅ | — | Single number, no animation |
| **Animated KPI with delta** | — | ✅ | Trend arrow, colour change, count-up |
| **Bar chart (vertical)** | ✅ | — | |
| **Bar chart (horizontal)** | ✅ | — | |
| **Stacked bar chart** | ✅ | — | |
| **Grouped bar chart** | ✅ | — | |
| **Line chart (single series)** | ✅ | — | |
| **Line chart (multi-series)** | — | ✅ | Native supports one series only |
| **Dual axis combo (bar + line)** | ✅ limited | ✅ preferred | Native combo limited to one line series; ECharts for full control |
| **Donut chart** | ✅ | — | |
| **Pie chart** | ✅ | — | |
| **Funnel chart (standard)** | ✅ | — | |
| **Funnel chart (gradient colour)** | — | ✅ | Blue-to-pink or branded gradient |
| **Scatter chart** | ✅ | — | |
| **Gauge chart** | ✅ | — | Limited styling natively |
| **Report table** | ✅ | — | |
| **Rich table (totals + colour coding + actions)** | — | ✅ | Native table cannot do inline colour coding or row-level actions |
| **Sparklines (inline in table)** | — | ✅ | Not available natively |
| **Heatmap** | — | ✅ | |
| **Heatmap with dimensional drill** | — | ✅ | Product family → name → code |
| **Nightingale Rose / Coxcomb** | — | ✅ | Polar area chart, high visual impact |
| **Waterfall chart** | — | ✅ | Native does not support waterfall |
| **Sankey flow diagram** | — | ✅ | Available in Tableau Next natively |
| **Point map / geographic plot** | — | ✅ | Lat/long plotting with labels |
| **Territory heat map** | — | ✅ | Geo distribution by region |
| **Treemap** | — | ✅ | |
| **Radar / spider chart** | — | ✅ | Good for rep capability comparison |
| **Bubble chart** | — | ✅ | Three-variable comparison |
| **Parameter-driven metric toggle** | — | ✅ | Same visual, user-switchable metric |
| **Combination chart (bar + line)** | ✅ | — | One combination only natively |
| **Ranked list / leaderboard** | ✅ | — | Report table sorted descending |
| **Flagged/risk list** | ✅ | — | Report with conditional formatting |

---

## Native Chart Limitations to Know

These are the specific gaps where native falls short and ECharts is justified:

**Multi-series lines** — Salesforce native line charts support a single data series. Any dashboard showing "this year vs last year" or "pipeline vs target vs attainment" on the same trend line needs ECharts.

**Gradient fills** — Native charts have no gradient colour option. Colour-coded funnels (darkest at top, lightest at bottom) require ECharts.

**Waterfall charts** — Not available natively. Revenue variance, forecast vs actual variance stories require ECharts.

**Rich table interactions** — Native report tables cannot colour-code individual cells by value or fire row-level actions (create Task, open record, trigger Flow). If the table needs to be actionable, it needs to be an ECharts/LWC component with NavigationMixin.

**Animated KPI cards** — Native metric tiles are static numbers. If the KPI card should count up on load, show a trend arrow that changes colour, or pulse when a threshold is breached, that's ECharts.

**Geographic point maps** — Native Salesforce maps are basic. If you need plotted store locations, territory heat overlays, or lat/long precision, use ECharts with a mapping layer.

---

## Demo Justification Scripts

Use these when a client or partner asks why something is custom:

**Multi-series trend:**
> "Salesforce's native line chart supports a single data series. Showing pipeline vs target vs attainment on the same axis requires a custom chart component — this is standard practice for any partner building this type of dashboard."

**Animated KPI:**
> "The animation and threshold-based colour change on the KPI cards are a deliberate UX choice to draw attention to what needs action. Native metric tiles are static. The underlying data is entirely Salesforce — the visual layer is the only custom element."

**Nightingale Rose:**
> "This is a polar area chart — a high-impact visual for comparing performance across categories in a way that's immediately readable at a glance. It's built as a standard LWC component using the ECharts library, fully integrated with the Salesforce data model and filter context."

**Rich table with actions:**
> "The ability to create a Task or trigger an action directly from a row in the dashboard is the 'act at the point of insight' pattern. Native Salesforce tables don't support row-level actions. This component is custom but follows Salesforce's own Tableau Next action framework philosophy."
