# Persona: Sales Manager (Frontline)

## Primary Question
Is my team performing, is my forecast reliable, and who needs coaching right now?

## What They Care About
Team quota attainment, pipeline hygiene per rep, rep-level coaching moments,
forecast accuracy, deal health signals, activity tracking, at-risk deals.

## Dashboard KPIs

| KPI | Visual Type | Native/Custom | Story Purpose |
|---|---|---|---|
| Team quota attainment % | KPI tile + gauge | Native | Are we going to hit the number? |
| Forecast commit vs target | KPI tile | Native | How solid is the forecast? |
| Rep leaderboard (quota %) | Ranked horizontal bar | Native | Who is performing? |
| Activity per rep | Stacked bar | Native | Who is putting in the work? |
| Pipeline by owner | Stacked bar | Native | Pipeline hygiene per rep |
| Opportunities at risk | Flagged list | Native | What needs manager intervention? |
| Deal health heatmap | Heatmap | Custom ECharts | Risk visibility across team |
| Stage conversion by rep | Grouped bar | Native | Where does each rep struggle? |
| Forecast trend (rolling) | Line chart | Native | Is forecast improving over time? |

## Narrative Tension Template

> Team at 78% quota attainment collectively. Two reps at 115%+.
> One rep at 31% — clear coaching need, very low activity logged.
> Four deals flagged at risk. Three reps with stale opportunities
> over 45 days with no activity logged.

## Click-Through Map

| Element | Destination |
|---|---|
| Rep leaderboard bar | Rep's open opportunity list |
| At-risk deal row | Opportunity record page |
| Activity bar (rep) | Activity report filtered by owner |
| Pipeline bar (rep) | Pipeline filtered by owner |
| Deal health heatmap cell | Opportunity record |

## Data Shape Guidelines

Define 6 reps before generating data:
- 2 above target (110–120% attainment) — consistent activity
- 2 on track (85–100%) — steady pipeline
- 1 slightly behind (65–75%) — thin pipeline
- 1 underperforming (25–40%) — low activity, stale deals

Activity ratio: top reps have 2–3x logged activity vs underperformer.
At-risk: 3–5 deals flagged, at least one over $200k.
Stale deals: 3–4 opportunities with last activity >45 days.

## Visual Arrangement (Suggested)

```
Row 1: [Team Quota %] [Forecast Commit] [At-Risk Count] [Avg Deal Health]     ← KPI tiles
Row 2: [Rep Leaderboard - ranked bar]  [Activity by Rep - stacked bar]          ← 2 main
Row 3: [Deal Health Heatmap - wide]                                              ← risk visual
Row 4: [At-Risk Deals - list]  [Pipeline by Owner - stacked bar]                ← 2 detail
```
