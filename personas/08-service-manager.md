# Persona: Service Cloud Manager / Contact Centre Manager

## Primary Question
Are customers being served quickly and is my team operating efficiently?

## What They Care About
Case volume by channel, CSAT, resolution time, agent workload, escalation rates,
backlog management, omni-channel performance, individual agent productivity.

## Dashboard KPIs

| KPI | Visual Type | Native/Custom | Story Purpose |
|---|---|---|---|
| Case volume by channel | Bar chart | Native | Where are cases coming from? |
| Average handle time | KPI tile + trend | Native | Are we getting faster? |
| First response time | KPI tile + trend | Native | How quickly do we respond? |
| CSAT trend | Line chart | Native | Is satisfaction improving? |
| Backlog by priority / queue | Stacked bar | Native | What is piling up? |
| Escalation rate | Trend line | Native | Are we escalating too much? |
| Agent utilisation rate | Gauge | Native | Are agents at right capacity? |
| Agent productivity (ranked) | Ranked bar | Native | Who is handling what? |
| Customer sentiment trend | Multi-series line | Custom ECharts | Voice + digital sentiment |

## Narrative Tension Template
> CSAT at 87% — above target. Handle time up 18% this month.
> Email backlog growing — 340 cases over 48hrs unresolved.
> Two agents significantly below average productivity.

## Click-Through Map
| Element | Destination |
|---|---|
| CSAT data point | CSAT survey report for that period |
| Backlog bar | Cases filtered by queue and status |
| Agent productivity row | Agent case list |
| Escalation spike | Escalated cases report |

## Visual Arrangement (Suggested)
```
Row 1: [CSAT] [Avg Handle Time] [First Response] [Escalation Rate]  ← KPI tiles
Row 2: [Case Volume by Channel]  [CSAT Trend - line]                 ← 2 charts
Row 3: [Agent Productivity - ranked bar - wide]                       ← team view
Row 4: [Backlog by Queue]  [Sentiment Trend]                          ← 2 detail
```
