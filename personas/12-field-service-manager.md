# Persona: Field Service Manager (FSL)

## Primary Question
Are technicians scheduled correctly, compliant, and resolving work efficiently?

## What They Care About
Scheduling compliance, SLA adherence, technician utilisation,
rule violations, dispatch efficiency, work order completion.

## Dashboard KPIs

| KPI | Visual Type | Native/Custom | Story Purpose |
|---|---|---|---|
| Schedule compliance rate | Gauge | Native | Are we following the schedule? |
| Rule violation analytics | Bar chart | Native | What rules are being broken? |
| Work order completion rate | Bar chart | Native | Throughput |
| Technician utilisation | Heatmap | Custom ECharts | Who is busy, who is idle? |
| Mean time to resolution | KPI tile + trend | Native | Speed of service delivery |
| Service backlog | Stacked bar | Native | What is queued? |
| SLA breach risk list | Flagged list | Native | What is about to miss SLA? |

## Narrative Tension Template
> Schedule compliance 91%. MTTR improved 8% this quarter.
> Rule violations up — 14 scheduling constraint breaches in EMEA.
> 3 technicians below 60% utilisation. 2 work orders at SLA breach risk.

## Click-Through Map
| Element | Destination |
|---|---|
| Rule violation bar | Violations report filtered by type |
| SLA breach risk row | Work order record |
| Technician heatmap cell | Technician schedule view |
