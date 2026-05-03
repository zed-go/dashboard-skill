# Persona: IT Manager / CIO / Salesforce Admin

## Primary Question
Is the platform healthy, adopted, and secure?

## What They Care About
User adoption rates, API usage limits, Flow quality and errors,
data storage, security compliance, deployment health.

## Dashboard KPIs

| KPI | Visual Type | Native/Custom | Story Purpose |
|---|---|---|---|
| User login and adoption rate | Trend line | Native | Are people using the platform? |
| API usage vs limits | Gauge | Native | Are we near limits? |
| Flow error rate | List + trend | Native | What is breaking in automation? |
| Data storage usage | Gauge tile | Native | How close to limits? |
| Security compliance score | Scorecard tile | Native | Posture at a glance |
| Flow AI audit score (0–100) | Animated KPI | Custom ECharts | Quality across 12 categories |
| Active vs inactive users | Donut | Native | Licence utilisation |
| Deployment success rate | Trend line | Native | Release quality |

## Narrative Tension Template
> Adoption at 84% MAU. API usage at 67% of limit — worth monitoring.
> 3 Flows with recurring errors affecting 200+ records.
> Flow audit score 71/100. 12 inactive users consuming licences.

## Click-Through Map
| Element | Destination |
|---|---|
| Flow error row | Flow error list / debug log |
| Inactive user row | User record |
| API gauge | API usage report |
| Audit score tile | Flow audit detail page |
