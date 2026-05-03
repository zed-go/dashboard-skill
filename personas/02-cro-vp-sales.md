# Persona: CRO / VP of Sales / Revenue Leader

## Primary Question
Is revenue growth predictable, and is the pipeline healthy enough to sustain it?

## What They Care About
Cross-channel revenue analytics, forecast accuracy, pipeline health, deal velocity,
rep productivity at team level. They own the number and need to see risk before it's too late.

## Dashboard KPIs

| KPI | Visual Type | Native/Custom | Story Purpose |
|---|---|---|---|
| Pipeline by stage | Funnel chart | Native | Where are deals in the cycle? |
| Open pipeline vs quota | KPI tile + trend | Native | Do we have enough to hit the number? |
| Forecast categories (Commit / Best Case / Pipeline) | Stacked bar | Native | How reliable is the forecast? |
| Win/loss analysis | Donut chart | Native | What are we winning and losing? |
| Historical win/loss patterns | Multi-series line | Custom ECharts | Is win rate trending up or down? |
| Pipeline progression velocity | Multi-series line | Custom ECharts | Are deals moving or stalling? |
| At-risk deals | Flagged heatmap / list | Custom ECharts | What needs immediate attention? |
| Deal velocity (avg days per stage) | Bar chart | Native | Where is the bottleneck? |
| Pipeline by product/segment | Stacked bar | Native | Which products/segments drive pipeline? |
| Quota attainment by rep (aggregate) | Ranked bar | Native | Team performance overview |
| Revenue by channel | Stacked bar | Native | Direct vs partner vs online |

## Narrative Tension Template

**Strong story for CRO:**
> Total pipeline at 3.1x quota — adequate but not comfortable.
> Commit category reliable; Best Case 40% likely to slip to next quarter.
> Win rate steady at 24% overall but declining in Enterprise segment.
> Three deals over $500k stalled at Negotiation for 30+ days.
> Two reps at 110%+ attainment; three reps below 60%.

## Click-Through Map

| Element | Destination | Filter Passed |
|---|---|---|
| Pipeline funnel stage | Opportunities list filtered by stage | Current quarter |
| At-risk deal row | Opportunity record page | — |
| Win rate trend data point | Won/lost report for that period | Month/quarter selected |
| Rep attainment bar | Rep's opportunity list | Owner = rep selected |
| Forecast category bar | Opportunities by forecast category | Category selected |

## Data Shape Guidelines

- Pipeline: 2.8x–3.5x quota with natural stage drop-off (Prospecting highest, Closed Won lowest)
- Stage distribution: Prospecting 35%, Qualification 25%, Proposal 18%, Negotiation 12%, Closed Won 10%
- Win rate: 20–28% overall, with one segment 8–12% lower (creates story)
- At-risk deals: 3–5 flagged, at least one over $300k
- 2 reps significantly above quota, 2–3 below, 1 clear underperformer

## Visual Arrangement (Suggested)

```
Row 1: [Open Pipeline vs Quota] [Forecast Commit] [Win Rate] [Avg Deal Velocity]  ← KPI tiles
Row 2: [Pipeline by Stage - Funnel]  [Forecast Categories - Stacked Bar]           ← 2 main charts
Row 3: [Win/Loss Trend - multi-series line wide]                                    ← trend visual
Row 4: [At-Risk Deals - list]  [Pipeline by Segment - stacked bar]                ← 2 supporting
```
