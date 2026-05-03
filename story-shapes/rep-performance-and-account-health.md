# Story Shape: Rep Performance (Leaderboard)

Fill this in before generating rep-level data.
Every chart that shows rep comparison will reflect this distribution.

---

## Define Your Team Story

```
[ ] Healthy team — most reps on track, one or two standouts
[ ] Coaching moment — one clear underperformer needing attention
[ ] Talent gap — top 20% doing 80% of the work
[ ] New team — most reps below target, pipeline building
[ ] Strong close — team above target overall
```

---

## Rep Roster (define before generating any records)

| Rep Name | Target $ | Attainment % | Activity Level | Performance Tier |
|---|---|---|---|---|
| | | | | Top |
| | | | | Top |
| | | | | Mid |
| | | | | Mid |
| | | | | Below |
| | | | | Underperformer |

**Performance tier definitions:**
- Top: 108–125% attainment, high activity (calls/emails logged daily)
- Mid: 82–100% attainment, consistent activity
- Below: 60–78% attainment, moderate activity, thin pipeline
- Underperformer: 25–45% attainment, low activity, stale deals

---

## Default 6-Rep Distribution

```
Rep 1 (Top):          118% attainment — 45 activities this month
Rep 2 (Top):          112% attainment — 38 activities this month
Rep 3 (Mid):           94% attainment — 28 activities this month
Rep 4 (Mid):           86% attainment — 24 activities this month
Rep 5 (Below):         68% attainment — 14 activities this month
Rep 6 (Underperformer): 31% attainment —  6 activities this month
```

## Activity Rules by Tier
- Top reps: activity logged on 90%+ of working days
- Mid reps: activity logged on 65–80% of working days
- Below: activity logged on 40–55% of working days
- Underperformer: activity gaps of 5–10 consecutive days visible

## Pipeline Rules by Tier
- Top reps: 3.5–4.5x quota in pipeline, stages spread across cycle
- Mid reps: 2.5–3.2x quota, mostly mid-stages
- Below: 1.8–2.2x quota, heavy in early stages
- Underperformer: below 1.5x quota, multiple stale deals

---

# Story Shape: Account Health

Fill this in before generating account or CSM data.

---

## Define Your Account Health Story

```
[ ] Mostly healthy — 1-2 accounts need attention
[ ] Mixed portfolio — clear split between healthy and at-risk
[ ] Churn risk — multiple accounts showing warning signals
[ ] Renewal pressure — several large accounts up for renewal
[ ] Post-implementation — new accounts in onboarding, health scores low
```

---

## Account Distribution

| Health Score | % of Accounts | Renewal Status | Story |
|---|---|---|---|
| Green (80–100) | | | Healthy, engaged |
| Yellow (50–79) | | | Monitor, some gaps |
| Red (0–49) | | | At-risk, needs action |

**Default distribution for "mostly healthy" story:**
```
Green:  65% of accounts
Yellow: 25% of accounts
Red:    10% of accounts (2–3 accounts if portfolio is 20–30 accounts)
```

**Default distribution for "mixed portfolio" story:**
```
Green:  45% of accounts
Yellow: 35% of accounts
Red:    20% of accounts
```

## At-Risk Account Rules
- At least one at-risk account should be a high-value / large account
- At-risk signals: no login in 30+ days, support tickets open, NPS detractor
- Renewal date: 1–2 at-risk accounts should have renewals within 90 days
- Each at-risk account needs a named CSM owner assigned

## Validation Before Building
- [ ] Rep names defined before any opportunity records are created
- [ ] Each rep's records sum to the intended attainment %
- [ ] Activity records are attached to each rep's opportunities
- [ ] Account health scores assigned before building health scorecard
- [ ] At-risk accounts have real risk signals visible in the data
