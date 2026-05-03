# Persona: COO / Operations Leader

## Primary Question
Are operations efficient, scalable, and delivering on service commitments?

## What They Care About
Automation rates, SLA compliance, cross-department performance, headcount
vs automation balance, process bottlenecks, Agentforce / AI deflection rates.

## Dashboard KPIs

| KPI | Visual Type | Native/Custom | Story Purpose |
|---|---|---|---|
| Agentforce deflection rate (%) | Gauge | Native | How much is AI handling? |
| SLA compliance rate | Gauge | Native | Are we meeting commitments? |
| Case resolution time trend | Line chart | Native | Is service getting faster? |
| Headcount vs output ratio | Multi-series line | Custom ECharts | Efficiency trend over time |
| Automation rate by process | Bar chart | Native | Where is automation working? |
| Cross-department scorecard | Scorecard tiles | Native | Unified ops view |
| Process SLA breaches | Flagged list | Native | What needs fixing now? |
| Cost per resolved case | KPI tile + trend | Native | Service cost efficiency |

## Narrative Tension Template

> Agentforce deflection at 34% — above target. SLA compliance 96%.
> Case resolution time up 12% this month — spike in complex cases.
> Headcount flat but output growing — efficiency story is strong.
> Two process SLA breaches in EMEA requiring management review.

## Click-Through Map

| Element | Destination |
|---|---|
| SLA breach row | Case record or case list filtered |
| Resolution time data point | Cases report for that period |
| Deflection gauge | Agentforce analytics page |
| Automation bar | Process / flow analytics report |

## Data Shape Guidelines

- Deflection rate: 28–38% (realistic Agentforce range)
- SLA compliance: 94–97% — not perfect (creates discussion)
- Resolution time: trending up slightly this period (tension)
- 1–3 SLA breaches in the flagged list

## Visual Arrangement (Suggested)

```
Row 1: [Deflection Rate] [SLA Compliance] [Avg Resolution Time] [Cost/Case]  ← gauges + tiles
Row 2: [Resolution Time Trend]  [Headcount vs Output - dual line]              ← 2 charts
Row 3: [Automation by Process - bar - wide]                                    ← wide chart
Row 4: [SLA Breach List]  [Department Scorecard]                               ← 2 detail
```
