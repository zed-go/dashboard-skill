# Persona: Sales Rep / Account Executive (IC)

## Primary Question
What do I need to do today to hit my number?

## What They Care About
Personal quota attainment, my open pipeline, next best actions,
win probability signals, activities due today, what is at risk in my book.
Everything is scoped to me — not the team.

## Dashboard KPIs

| KPI | Visual Type | Native/Custom | Story Purpose |
|---|---|---|---|
| Personal quota attainment % | Gauge + KPI tile | Native | Am I on track? |
| Open pipeline value | KPI tile | Native | What do I have to work with? |
| Pipe gen vs target | Bar + trend | Native | Am I building enough? |
| My open opportunities by stage | Funnel / list | Native | What's in my pipeline right now? |
| Activities due / overdue | Task list | Native | What needs doing today? |
| Win probability by deal | Scored list | Native | Where should I focus? |
| Next Best Action tiles | AI tile | Native | What should I do next? |
| Days until quarter end vs pipeline | KPI tile | Native | Urgency signal |

## Narrative Tension Template

> At 72% quota attainment with 6 weeks left in quarter.
> Pipeline coverage 2.1x — thin. Three high-probability deals stalled
> for over 3 weeks with no activity. Four overdue tasks.
> One large account showing signals the deal may slip.

## Click-Through Map

| Element | Destination |
|---|---|
| Quota gauge | My opportunities list view |
| Overdue activity row | Task / activity record |
| Deal row in pipeline list | Opportunity record page |
| At-risk account | Account record page |
| Next Best Action tile | Recommended record or action |

## Data Shape Guidelines

- Quota attainment: 65–80% with weeks remaining (creates urgency)
- Pipeline: 2.0–2.4x coverage (thin — not comfortable)
- 3–4 overdue tasks visible
- 2–3 deals stalled with no recent activity
- Win probability: spread across deals — not all high
- One deal with a recent risk signal (email sentiment, no response)

## Visual Arrangement (Suggested)

```
Row 1: [Quota Attainment - gauge]  [Open Pipeline]  [Days to QE]  [Overdue Tasks] ← tiles
Row 2: [My Pipeline by Stage - funnel]  [Win Probability List]                     ← 2 main
Row 3: [Next Best Actions - tile list - wide]                                       ← AI actions
Row 4: [Overdue Activities]  [Deals at Risk]                                        ← 2 detail
```
