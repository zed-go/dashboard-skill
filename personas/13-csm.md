# Persona: Customer Success Manager (CSM) / Success Architect

## Primary Question
Are my accounts healthy, engaged, and on track to renew?

## What They Care About
Customer coverage, account engagement, renewal health, churn risk signals,
onboarding progress, product adoption, escalation management.

## Dashboard KPIs

| KPI | Visual Type | Native/Custom | Story Purpose |
|---|---|---|---|
| Engaged accounts % | KPI tile | Native | Coverage at a glance |
| Customer health scores | Scorecard tiles | Native | At-risk visibility |
| Renewal timeline | Timeline | Custom ECharts | What is coming up? |
| Engagement trend by cohort | Multi-series line | Custom ECharts | Trajectory over time |
| Churn risk accounts | Flagged list | Native | Urgent intervention needed |
| Onboarding completion rate | Gauge | Native | New customers progressing? |
| Product adoption heatmap | Heatmap | Custom ECharts | Feature usage by account |
| NPS / CSAT trend | Line chart | Native | Satisfaction direction |

## Narrative Tension Template
> 78% customer coverage. 4 accounts flagged at churn risk.
> NPS trending up but 2 enterprise accounts with declining health scores.
> 3 accounts behind onboarding schedule. Low adoption in one feature set.

## Click-Through Map
| Element | Destination |
|---|---|
| Churn risk account row | Account record page |
| Health score tile | Customer health report |
| Renewal timeline bar | Opportunity / contract record |
| Adoption heatmap cell | Account record |

## Visual Arrangement (Suggested)
```
Row 1: [Engaged Accounts %] [At-Risk Count] [Renewals This Quarter] [NPS]  ← KPI tiles
Row 2: [Health Score Scorecard]  [Renewal Timeline]                           ← 2 charts
Row 3: [Product Adoption Heatmap - wide]                                       ← wide visual
Row 4: [Churn Risk List]  [Engagement Trend]                                   ← 2 detail
```
