# Persona: CMO / VP Marketing

## Primary Question
Is marketing generating quality pipeline efficiently and attributing revenue correctly?

## What They Care About
Demand generation, pipeline contribution, campaign ROI, attribution modelling,
content performance, MQL to SQL conversion, budget efficiency.

## Dashboard KPIs

| KPI | Visual Type | Native/Custom | Story Purpose |
|---|---|---|---|
| Leads by source | Donut / pie | Native | Where is demand coming from? |
| MQL → SQL conversion funnel | Funnel | Native | Where do we lose leads? |
| Campaign ROI | Bar chart | Native | What is working? |
| Email engagement trend | Multi-series line | Custom ECharts | Campaign effectiveness |
| Marketing-attributed pipeline | Waterfall | Custom ECharts | Marketing revenue contribution |
| Cost per MQL by channel | Grouped bar | Native | Efficiency by channel |
| Segment mix | Nightingale Rose | Custom ECharts | Audience breakdown at-a-glance |

## Narrative Tension Template
> MQL volume up 22% YoY. SQL conversion rate down 8% — lead quality concern.
> Paid search ROI declining. Content and organic improving.
> Marketing pipeline contribution at 43% of total — above target.

## Click-Through Map
| Element | Destination |
|---|---|
| Lead source segment | Leads list filtered by source |
| Campaign ROI bar | Campaign record |
| MQL funnel stage | Leads report filtered by status |

## Visual Arrangement (Suggested)
```
Row 1: [MQL Volume] [MQL→SQL %] [Marketing Pipeline $] [Campaign ROI]  ← KPI tiles
Row 2: [Lead Source - donut]  [MQL→SQL Funnel]                           ← 2 charts
Row 3: [Marketing Pipeline - waterfall - wide]                            ← wide chart
Row 4: [Email Engagement Trend]  [Segment Mix - Nightingale]             ← 2 detail
```
