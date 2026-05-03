# Dashboard QA Checklist

Run before declaring any dashboard complete.

## Data Quality
- [ ] Zero placeholder strings (Demo, Test, Sample, Placeholder, TBD)
- [ ] All required fields populated on every record
- [ ] Stage distribution matches intended funnel shape
- [ ] Amounts in realistic range for industry and segment
- [ ] Dates form coherent timeline — no open deals with past close dates
- [ ] Rep performance distribution matches story (top/mid/low performers visible)
- [ ] Related records connect correctly (Account → Contact → Opportunity → Activity)
- [ ] Minimum data points met for each chart type
- [ ] Company and person names are industry-appropriate and diverse

## Visual Quality
- [ ] No unexplained whitespace at 1440px desktop viewport
- [ ] No unexplained whitespace at 1280px laptop viewport
- [ ] Mobile viewport checked (375px)
- [ ] KPI cards align on consistent spacing — no misaligned values
- [ ] Visual hierarchy clear: header → value → trend/label
- [ ] All charts have axis labels where applicable
- [ ] All charts have legends where multiple series exist
- [ ] All charts have tooltips on hover
- [ ] Colour palette consistent across all widgets
- [ ] No truncated text in KPI labels or chart axes
- [ ] Loading state renders skeleton, not spinner over empty space
- [ ] Error state shows a message, not a JS dump
- [ ] Empty state is styled with intentional message

## Interactivity
- [ ] Every clickable element routes to a verified destination
- [ ] All click targets have been manually tested in the org
- [ ] Filter state passes correctly from container to all child widgets
- [ ] Changing a filter updates all widgets (not just some)
- [ ] No broken navigation targets
- [ ] Every non-interactive element is intentionally informational-only (documented)

## Architecture
- [ ] No monolith — dashboard uses container + child widget pattern
- [ ] Each widget has a single business purpose
- [ ] Apex service layer returns DTOs — no raw SObjects to LWC
- [ ] No hardcoded field API names in LWC (use schema imports)
- [ ] No hardcoded KPI thresholds in template markup
- [ ] ECharts used only where native genuinely cannot deliver the visual
- [ ] All custom visuals justified against visual-inventory.md

## Story
- [ ] Dashboard tells a coherent narrative, not isolated metrics
- [ ] Narrative tension is visible — not all green, not all red
- [ ] The "one thing to act on" is obvious without explanation
- [ ] Can demo this end-to-end in under 8 minutes
