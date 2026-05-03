# Persona: CEO / C-Suite Executive

## Primary Question
Is the business healthy and on track strategically?

## What They Care About
Company-level health, revenue trajectory, risk, long-term KPIs, board-ready visibility.
They do not want to dig. They want the answer immediately with the ability to drill if needed.

## Dashboard KPIs

| KPI | Visual Type | Native/Custom | Story Purpose |
|---|---|---|---|
| Revenue attainment vs target | Combo bar + line | Native | Are we hitting the number? |
| Pipeline coverage ratio vs quota | Gauge | Native | Do we have enough in the funnel? |
| Win rate trend (rolling 12m) | Multi-series line | Custom ECharts | Is our conversion improving or declining? |
| Forecast vs actual variance | Waterfall | Custom ECharts | How accurate is our prediction? |
| Territory / geo performance | Heat map | Custom ECharts | Which regions are over/underperforming? |
| Customer health scores | Scorecard tiles | Native | Are key accounts at risk? |
| Net Revenue Retention | Animated KPI tile | Custom ECharts | Are we growing within existing base? |
| Churn risk accounts | Flagged list | Native | What needs executive attention? |
| Quote velocity / deal cycle time | KPI tile + trend | Native | Is the machine speeding up or slowing? |
| Product mix by revenue | Stacked bar | Native | What is actually driving revenue? |

## Narrative Tension Template

**Strong overall story:**
> Revenue 94% of target YTD. Pipeline coverage at 3.2x — healthy.
> Win rate declining slightly over 3 quarters — worth a conversation.
> EMEA territory underperforming vs plan by 18%.
> Two large renewal accounts flagged as at-risk.

This gives the CEO something to look at (healthy numbers) and something to act on (EMEA + churn risk).

## Click-Through Map

| Element | Destination | Filter Passed |
|---|---|---|
| Revenue attainment tile | Revenue report filtered current period | — |
| Pipeline gauge | Pipeline by stage list | Current quarter |
| Win rate chart | Won/lost opportunities report | Rolling 12 months |
| Territory heat map | Accounts by region list view | Selected region |
| Churn risk row | Account record page | — |
| Customer health tile | Customer health dashboard | — |

## Data Shape Guidelines

- Revenue should be 88–96% of target (not 100% — too perfect, not 70% — too alarming)
- Pipeline coverage: 2.8x–3.5x quota
- Win rate trend: slight downward slope or flat — creates conversation
- 1–2 territories underperforming (not all, not none)
- 2–3 at-risk accounts visible in churn list
- Amounts in realistic ranges for the client industry

## Visual Arrangement (Suggested)

```
Row 1: [Revenue vs Target] [Pipeline Coverage] [Win Rate] [NRR]  ← 4 KPI tiles
Row 2: [Revenue Attainment Trend - large]  [Forecast Variance]    ← 2 medium charts
Row 3: [Territory Heat Map - wide]                                 ← 1 wide visual
Row 4: [Churn Risk Accounts] [Customer Health Scores]             ← 2 lists
```
