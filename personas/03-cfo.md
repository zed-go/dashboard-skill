# Persona: CFO / Finance Leader

## Primary Question
Are we hitting financial targets with controlled costs and acceptable risk?

## What They Care About
Revenue vs budget, ROI, billing and invoicing status, forecast accuracy,
deal profitability, quote-to-cash cycle time, multi-currency management.
They want board-ready numbers, not operational detail.

## Dashboard KPIs

| KPI | Visual Type | Native/Custom | Story Purpose |
|---|---|---|---|
| Revenue vs budget | Combo bar + line | Native | Are we on plan? |
| Actuals vs forecast variance | Waterfall | Custom ECharts | Where exactly are the gaps? |
| Billing / invoicing status | Summary tiles | Native | Cash flow visibility |
| Quote-to-cash cycle time | KPI tile + trend | Native | Is the process efficient? |
| Cost-to-serve over time | Trend line | Native | Is efficiency improving? |
| Job costing / margin by product | Stacked bar | Native | Where is profitability? |
| Multi-currency pipeline value | KPI tiles | Native | FX exposure at a glance |
| Revenue by territory / segment | Grouped bar | Native | Where is growth coming from? |
| Outstanding invoices (>60 days) | Flagged list | Native | Cash at risk |

## Narrative Tension Template

> Revenue 91% of budget YTD. Cost-to-serve rising in EMEA — up 14% QoQ.
> Quote-to-cash cycle at 38 days — up from 29 days last quarter.
> Three invoices over $200k outstanding beyond 60 days.
> Overall margin healthy but declining in one product line.

## Click-Through Map

| Element | Destination |
|---|---|
| Revenue vs budget bar | Revenue report current period |
| Variance waterfall segment | Closed opportunities for that period |
| Outstanding invoice row | Contract / invoice record |
| Cycle time KPI | Quote-to-cash process report |
| Margin bar | Opportunity report filtered by product |

## Data Shape Guidelines

- Revenue: 88–95% of budget (not perfect — creates CFO conversation)
- One cost metric trending upward (concern signal)
- 2–4 overdue invoices visible in the flagged list
- Quote-to-cash cycle slightly longer than prior period
- Margin: healthy overall, one product line declining

## Visual Arrangement (Suggested)

```
Row 1: [Revenue vs Budget] [Forecast Accuracy] [Cycle Time] [Outstanding AR]  ← KPI tiles
Row 2: [Revenue vs Budget Trend - combo]  [Actuals vs Forecast - waterfall]    ← 2 charts
Row 3: [Margin by Product - stacked bar - wide]                                 ← wide chart
Row 4: [Outstanding Invoices - list]  [Revenue by Segment]                     ← 2 detail
```
