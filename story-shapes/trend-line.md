# Story Shape: Trend Line

Fill this in before generating time-series data.
The chart will reflect the curve you define here.

---

## Define Your Trend Story

What should the trend show? Pick one:

```
[ ] Strong growth — consistent upward trajectory
[ ] Seasonal pattern — dips and peaks at predictable times
[ ] Recent dip — strong history, current quarter softening
[ ] Recovery — dip followed by strong rebound
[ ] Flat with spike — steady then one outstanding period
[ ] Declining — downward trend creating urgency
```

---

## Monthly Shape (12 months)

Define relative values (index: 100 = your baseline target).
These become the actual data distribution.

| Month | Target Index | Actual Index | Story Note |
|---|---|---|---|
| Month 1 | 100 | | |
| Month 2 | 100 | | |
| Month 3 | 100 | | |
| Month 4 | 100 | | |
| Month 5 | 100 | | |
| Month 6 | 100 | | |
| Month 7 | 100 | | |
| Month 8 | 100 | | |
| Month 9 | 100 | | |
| Month 10 | 100 | | |
| Month 11 | 100 | | |
| Month 12 | 100 | | |

---

## Default Shapes by Story Type

**Strong growth:**
```
Actuals: 72, 78, 81, 88, 94, 102, 108, 115, 121, 128, 135, 142
Target:  100 flat across all months
Story:   Started below target, broke through mid-year, accelerating
```

**Seasonal (B2B SaaS typical):**
```
Actuals: 68, 72, 95, 110, 105, 88, 72, 78, 108, 118, 122, 145
Target:  100 flat
Story:   Q1 slow, Q2 strong, summer dip, Q4 year-end push
```

**Recent dip:**
```
Actuals: 98, 102, 108, 112, 115, 118, 120, 116, 108, 96, 88, 84
Target:  100 flat
Story:   12 months of strong growth, last 3 months softening
```

**Recovery:**
```
Actuals: 110, 108, 92, 78, 72, 68, 75, 84, 96, 108, 118, 124
Target:  100 flat
Story:   Strong start, dip mid-year, recovery outpacing target
```

---

## Multi-Series Rules

If showing two lines (e.g. actual vs target, this year vs last year):
- Lines should not be identical — that tells no story
- They should cross at least once — creates visual interest
- The gap between them should vary — not constant distance
- Colour: primary line = SLDS blue, target/benchmark = dashed grey

---

## Validation Before Building

- [ ] At least 12 data points (monthly) for a trend to be readable
- [ ] Values vary enough to show a clear shape (not flat)
- [ ] The shape you defined matches the story you want to tell
- [ ] Amounts sum to a realistic total for the industry and period
- [ ] Data points are generated as closed records with real close dates
