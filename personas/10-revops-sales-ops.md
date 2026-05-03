# Persona: RevOps / Sales Operations

## Primary Question
Is the revenue engine clean, accurate, and predictable end-to-end?

## What They Care About
Forecast accuracy, CRM data quality, stage conversion rates, pipeline health,
full lifecycle visibility, deal hygiene, open deal analysis.

## Dashboard KPIs

| KPI | Visual Type | Native/Custom | Story Purpose |
|---|---|---|---|
| Pipeline health scorecard | Scorecard tiles | Native | Health at a glance |
| Pipeline health score (AI) | Animated KPI | Custom ECharts | Single overall signal |
| Deal velocity by stage | Bar chart | Native | Where are deals slowing? |
| Win rate over time | Line chart | Native | Conversion trend |
| Data quality score per field | Tiles | Native | CRM hygiene |
| Stage conversion rates | Funnel | Native | Drop-off points |
| Forecast accuracy trend | Multi-series line | Custom ECharts | Prediction vs reality |
| Core vs overlay deal analysis | Grouped bar | Native | Forecast alignment gaps |

## Narrative Tension Template
> Pipeline coverage 2.9x. Data quality score 71% — below 80% target.
> Qualification to Proposal conversion at 44% vs industry avg 58%.
> Forecast accuracy improving but 3 quarters still off by over 15%.
> 12% of opportunities have no Next Step populated.

## Click-Through Map
| Element | Destination |
|---|---|
| Data quality tile | Report showing fields with gaps |
| Stage funnel bar | Opportunities filtered by stage |
| Forecast accuracy data point | Closed opps vs forecast report |
| Deal analysis bar | Deal list with SFR vs core |

## Visual Arrangement (Suggested)
```
Row 1: [Pipeline Coverage] [Data Quality %] [Win Rate] [Forecast Accuracy]  ← KPI tiles
Row 2: [Stage Conversion Funnel]  [Forecast Accuracy Trend]                   ← 2 charts
Row 3: [Deal Velocity by Stage - bar - wide]                                   ← wide chart
Row 4: [Core vs Overlay Analysis]  [Deals with Missing Next Step]             ← 2 detail
```
