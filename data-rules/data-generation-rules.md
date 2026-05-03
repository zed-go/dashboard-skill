# Data Generation Rules

**Read this before generating any seed data.**
These rules exist to prevent the most common demo data failures.

---

## Rule 0 — Schema First, Always

Before generating a single record, run:
```bash
sf sobject describe --sobject Opportunity --json > /tmp/opp-schema.json
sf sobject describe --sobject Account --json > /tmp/acc-schema.json
sf sobject describe --sobject Lead --json > /tmp/lead-schema.json
sf sobject describe --sobject Contact --json > /tmp/con-schema.json
# add any custom objects
```

Extract from the schema:
- Actual picklist values (Stage names THIS org uses — not assumed)
- Custom fields the user has created
- Required fields that cannot be empty
- Field types (currency, percent, date, lookup)
- Record types if present

**Never assume standard schema. Always read it.**

---

## Rule 1 — No Placeholder Strings. Ever.

These strings must never appear anywhere in generated data:
```
Demo, Test, Sample, Placeholder, Example, Dummy, Fake,
Account 1, Account 2, Rep 1, User 1, TBD, N/A (as a name),
[Company Name], [Insert Here], Lorem Ipsum
```

Replace with:
- Realistic company names appropriate to the industry
- Real-sounding person names (diverse, internationally appropriate)
- Actual product/service names that fit the business context

---

## Rule 2 — All Required Fields Populated

If a field is marked required in the schema, it must be populated on every record.
If a field is not required but exists on the object, populate it on at least 80% of records.

Critical fields that are always populated regardless of required status:
- Account: Name, Industry, BillingCountry, AnnualRevenue, NumberOfEmployees, Type
- Opportunity: Name, StageName, CloseDate, Amount, Probability, LeadSource, NextStep
- Contact: FirstName, LastName, Title, Email, Phone, AccountId
- Lead: FirstName, LastName, Company, Title, Email, Status, LeadSource

---

## Rule 3 — Generate Data AFTER Defining Story Shape

Story shape must be locked in `templates/session-brief.md` before data generation starts.

Never generate data hoping a story emerges. Define the story, then generate data that produces it.

**Wrong approach:** Generate 50 opportunities, then see what the chart looks like.
**Right approach:** Define "I need a funnel that drops sharply at Qualification" → generate the distribution that creates that shape.

---

## Rule 4 — Stage Distribution Must Be Deliberate

Default distribution for Opportunity stages (adjust per story shape):
```
Prospecting:     30–35% of records  (healthy top of funnel)
Qualification:   20–25%             (first conversion step)
Needs Analysis:  12–15%
Proposal/Quote:  10–12%
Negotiation:     8–10%
Closed Won:      8–12%             (enough to show wins)
Closed Lost:     8–12%             (enough to show loss patterns)
```

For "conversion problem" story: drop Qualification sharply (10–12%).
For "deals stalling" story: inflate Negotiation (18–22%), low Closed Won.
For "healthy funnel" story: natural drop-off, solid Closed Won.

---

## Rule 5 — Amounts in Realistic Ranges

Match deal sizes to the industry and segment:

| Segment | Typical Deal Range | Large Deal |
|---|---|---|
| SMB | $5k–$50k | $75k |
| Mid-Market | $50k–$250k | $400k |
| Enterprise | $200k–$2M | $5M+ |
| Manufacturing | $100k–$5M | $20M+ |
| Retail | $10k–$500k | $2M |
| Financial Services | $100k–$10M | $50M+ |
| Healthcare | $50k–$2M | $10M+ |

Amounts must vary — not all similar. Use a distribution:
- 40% of deals in lower third of range
- 40% in middle third
- 20% in upper third
- 1–2 outlier large deals for story interest

---

## Rule 6 — Date Logic Must Be Coherent

Close dates must make narrative sense:
- Closed Won deals: distributed across the past 12 months with seasonality
- Closed Lost deals: spread across past 12 months
- Open deals: close dates from next 2 weeks to end of next quarter
- Prospecting stage: close dates 60–120 days out
- Negotiation stage: close dates within 30 days
- No open deals with past close dates (unless "stalled" is the story)

Created dates must precede close dates by at least the typical sales cycle for the industry.

---

## Rule 7 — Consistent People Across Records

Reps, managers, and account owners must be consistent people:
- Define 5–8 named reps before generating any records
- Assign records to reps in a deliberate ratio (match the story shape)
- Same rep appears on related Opportunities, Activities, and Tasks
- Manager appears on the rep's profile consistently

Rep name examples (diverse and realistic):
```
Sarah Okonkwo, James Hartley, Priya Nair, Marcus Chen,
Fatima Al-Rashid, Tom Brennan, Yuki Tanaka, Elena Vasquez
```

---

## Rule 8 — Related Records Must Connect

Account → Contact → Opportunity → Activity must form coherent chains:
- Each Account has 1–3 related Contacts
- Each Account has 1–4 related Opportunities (vary by stage)
- Each Opportunity has related Activities (calls/emails/meetings)
- Top-performing rep has 2–3x more activity logged than underperformer
- Large deals have more activity than small deals

---

## Rule 9 — Enough Data Points for Charts

Minimum record counts for meaningful visuals:
- Trend line (monthly): 12+ closed records across 12 months
- Funnel chart: 15+ opportunities across all stages
- Bar chart (reps): 5–8 reps minimum
- Donut/pie: 4–6 segments minimum, no segment below 5%
- Heatmap: 20+ records with dimension + metric values
- Leaderboard: 5–8 rows minimum

---

## Rule 10 — Industry-Appropriate Language

Company names, product names, and deal names must fit the industry.

**B2B SaaS:** Acme Technologies, Meridian Software, CloudBridge Solutions
**Manufacturing:** Hartley Industrial, Pacific Components, Alpine Precision
**Financial Services:** Sterling Capital Partners, Meridian Wealth, Apex Insurance
**Healthcare:** Northside Health Group, Summit Medical, ClearPath Diagnostics
**Retail:** DataDepot (national chain), Summit Outfitters, Pacific Retail Group

Deal names must describe real purchase scenarios:
- Not: "Test Opportunity" or "Demo Deal"
- Yes: "Enterprise CRM Platform — 500 seats", "Service Cloud Expansion Q3", "Manufacturing Suite Implementation"
