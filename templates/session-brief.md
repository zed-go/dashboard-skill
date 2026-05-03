# Session Brief Template

**Fill this in at the start of every dashboard build session.**
Do not generate data or write code until this is complete.

---

## Client Context

```
Company name:
Industry:
Company size (SMB / Mid-Market / Enterprise):
Geography / primary market:
Current business situation (one sentence):
The "problem" this demo is solving:
```

---

## Persona

```
Primary persona for this dashboard:
(load the relevant file from personas/)

Secondary persona (if multi-page dashboard):
```

---

## Narrative Tension

Define what is good and what is concerning. Both must exist.

```
What is going well (2–3 things):
1.
2.
3.

What is concerning / needs action (2–3 things):
1.
2.
3.

The story in one sentence:
(e.g. "Pipeline is healthy overall but EMEA is at risk and two key reps need coaching")
```

---

## Visual Story Shapes

For each chart, define the intended shape BEFORE data is generated.

```
Chart 1 — [name/type]:
  Intended shape: (e.g. "funnel drops sharply at Qualification")
  Story it tells: (e.g. "lead quality problem at first conversion")

Chart 2 — [name/type]:
  Intended shape:
  Story it tells:

Chart 3 — [name/type]:
  Intended shape:
  Story it tells:

[repeat for all planned charts]
```

---

## 75/25 Visual Decision

For each planned visual, confirm native or custom (reference visual-inventory.md):

```
[Visual name] → Native ✅ / Custom ECharts ✅
[Visual name] → Native ✅ / Custom ECharts ✅
[Visual name] → Native ✅ / Custom ECharts ✅
```

---

## Click-Through Map

For every interactive element, define the destination before building:

```
[KPI tile / chart / row] → [destination page / record / report]
[KPI tile / chart / row] → [destination]
[KPI tile / chart / row] → [destination]
```

Mark any visual with no click target as: INFORMATIONAL ONLY

---

## Data Requirements

```
Industry:
Deal size range (SMB / Mid-Market / Enterprise):
Named reps (5–8 names):
Number of accounts to generate:
Number of opportunities to generate:
Time range for historical data:
Any custom fields to populate:
```

---

## Validation Checklist (Run After Data Generation, Before Dashboard Build)

- [ ] No placeholder strings anywhere (Demo, Test, Sample, etc.)
- [ ] All required fields populated
- [ ] Stage distribution matches intended funnel shape
- [ ] Amounts in realistic range for industry
- [ ] Dates form coherent timeline
- [ ] Rep performance matches defined story (top, mid, low performers)
- [ ] Related records connect correctly (Account → Contact → Opportunity)
- [ ] Minimum data points for each chart type met
- [ ] Company/person names are industry-appropriate
