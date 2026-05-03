/**
 * ECharts Patterns — SLDS-Consistent Salesforce Styling
 *
 * Design principle:
 * - 75% native look: every chart should feel like it belongs on a Lightning page
 * - 25% flexibility: custom visuals (Nightingale, heatmap, etc.) can be visually
 *   distinctive but must still use SLDS tokens, typography, and spacing
 * - Never: heavy drop shadows on bars, neon colours, large gradients, big bold
 *   titles, or anything that looks like an Apple Health or marketing dashboard
 *
 * All patterns extend SLDS_BASE via spread: { ...SLDS_BASE, ...overrides }
 * Never override SLDS tokens inside individual patterns — add to SLDS object here.
 */

// ─────────────────────────────────────────────────────────────────────────────
// SLDS TOKENS — Single source of truth for all charts
// ─────────────────────────────────────────────────────────────────────────────

const SLDS = {
  // Brand
  brand:          '#0070D2',
  brandDark:      '#005FB2',
  brandLight:     '#E8F4FF',

  // Semantic
  success:        '#2E844A',
  successLight:   '#EEF6EE',
  warning:        '#DD7A01',
  warningLight:   '#FEF4E1',
  error:          '#BA0517',
  errorLight:     '#FDECEA',

  // Neutrals — the ones charts most commonly get wrong
  border:         '#DDDBDA',
  borderLight:    '#E5E5E4',
  bgAlt:          '#F3F3F3',
  textDefault:    '#3E3E3C',
  textWeak:       '#706E6B',
  textWeaker:     '#AEAEAC',

  // Chart-specific
  gridLine:       '#F3F3F3',   // very light — almost invisible, like native SF
  axisLine:       '#DDDBDA',
  axisLabel:      '#706E6B',
  tooltipBg:      '#FFFFFF',
  tooltipBorder:  '#DDDBDA',
  transparent:    'transparent',

  // Ordered palette — aligned to Salesforce data-vis colour order
  // Muted, professional — not saturated — works on white Lightning card backgrounds
  palette: [
    '#0070D2',   // SF Blue — primary
    '#FF9A3C',   // Tangerine — secondary
    '#2E844A',   // Green — tertiary
    '#9B59B6',   // Purple
    '#DD7A01',   // Amber
    '#1589EE',   // Light blue
    '#BA0517',   // Red — use sparingly (danger connotation)
    '#48C5A8',   // Teal
  ],
};

const SLDS_FONT = {
  family: "'Salesforce Sans', Arial, sans-serif",
  sizeXs:  11,   // axis labels, legend text
  sizeSm:  12,   // legend
  sizeMd:  13,   // tooltips, body
  sizeLg:  14,   // titles (use rarely — let the data speak)
};

// ─────────────────────────────────────────────────────────────────────────────
// BASE CONFIG — Applied to every chart via spread
// ─────────────────────────────────────────────────────────────────────────────

const SLDS_BASE = {
  backgroundColor: SLDS.transparent,   // inherits lightning-card background

  color: SLDS.palette,

  textStyle: {
    fontFamily: SLDS_FONT.family,
    fontSize:   SLDS_FONT.sizeMd,
    color:      SLDS.textDefault,
  },

  grid: {
    left:         '3%',
    right:        '4%',
    top:          '8%',
    bottom:       '12%',
    containLabel: true,
  },

  xAxis: {
    axisLine:  { lineStyle: { color: SLDS.axisLine } },
    axisTick:  { show: false },
    axisLabel: {
      color:      SLDS.axisLabel,
      fontSize:   SLDS_FONT.sizeXs,
      fontFamily: SLDS_FONT.family,
    },
    splitLine: { show: false },
  },

  yAxis: {
    axisLine:  { show: false },
    axisTick:  { show: false },
    axisLabel: {
      color:      SLDS.axisLabel,
      fontSize:   SLDS_FONT.sizeXs,
      fontFamily: SLDS_FONT.family,
    },
    splitLine: {
      lineStyle: {
        color: SLDS.gridLine,
        type:  'solid',
      },
    },
  },

  tooltip: {
    backgroundColor: SLDS.tooltipBg,
    borderColor:     SLDS.tooltipBorder,
    borderWidth:     1,
    padding:         [8, 12],
    textStyle: {
      color:      SLDS.textDefault,
      fontSize:   SLDS_FONT.sizeMd,
      fontFamily: SLDS_FONT.family,
    },
    // Matches Lightning card shadow — subtle, not dramatic
    extraCssText: 'box-shadow: 0 2px 4px rgba(0,0,0,0.10); border-radius: 4px;',
  },

  legend: {
    bottom:     4,
    itemHeight: 8,
    itemWidth:  16,
    icon:       'roundRect',
    textStyle: {
      color:      SLDS.textWeak,
      fontSize:   SLDS_FONT.sizeSm,
      fontFamily: SLDS_FONT.family,
    },
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// LWC SETUP — Required boilerplate for every ECharts widget
// ─────────────────────────────────────────────────────────────────────────────

/**
 * widget.html
 *
 * <template>
 *   <lightning-card>
 *     <div slot="body" class="slds-p-around_small">
 *       <div class="chart-container" lwc:ref="chartContainer"
 *            style="height: 280px; width: 100%;"></div>
 *     </div>
 *   </lightning-card>
 * </template>
 *
 * Rules:
 * - Always wrap in lightning-card — gives native SF card chrome for free
 * - slds-p-around_small = standard 12px internal padding (SLDS spacing token)
 * - height fixed in px; width 100% fills the FlexiPage column
 * - Use SVG renderer — crisp at all DPI, no canvas pixel blurring
 */

/**
 * widget.js (base class pattern)
 *
 * import { LightningElement, api } from 'lwc';
 * import { loadScript }            from 'lightning/platformResourceLoader';
 * import ECHARTS                   from '@salesforce/resourceUrl/echarts';
 *
 * export default class Widget extends LightningElement {
 *   @api dateRange;
 *   @api ownerId;
 *   @api region;
 *   chart;
 *
 *   connectedCallback() {
 *     loadScript(this, ECHARTS + '/echarts.min.js').then(() => {
 *       this.chart = echarts.init(this.refs.chartContainer, null, { renderer: 'svg' });
 *       this.chart.setOption(this.getOption());
 *       window.addEventListener('resize', () => this.chart.resize());
 *     });
 *   }
 *
 *   getOption() { return {}; } // override per pattern below
 * }
 */

// ─────────────────────────────────────────────────────────────────────────────
// PATTERN 1 — Multi-Series Trend Line
// Use for: Revenue vs target, pipeline over time, this year vs last year
// 25% custom — native SF line chart supports single series only
// ─────────────────────────────────────────────────────────────────────────────

function getTrendMultiSeriesOption(seriesData) {
  // seriesData: [{ name, data[], isTarget? }]
  // isTarget series renders dashed + grey — clearly a benchmark, not a data line
  return {
    ...SLDS_BASE,
    tooltip: {
      ...SLDS_BASE.tooltip,
      trigger: 'axis',
      axisPointer: {
        type:      'line',
        lineStyle: { color: SLDS.border, type: 'dashed' },
      },
    },
    series: seriesData.map((s, i) => ({
      name:   s.name,
      type:   'line',
      smooth: true,
      data:   s.data,
      lineStyle: {
        width: 2,
        type:  s.isTarget ? 'dashed' : 'solid',
        color: s.isTarget ? SLDS.border : SLDS.palette[i],
      },
      // No visible dot markers at rest — appear on hover only
      symbol:     'circle',
      symbolSize: 6,
      showSymbol: false,
      itemStyle:  { color: s.isTarget ? SLDS.textWeaker : SLDS.palette[i] },
      // Subtle area fill for primary series only — tint not flood fill
      areaStyle: i === 0 && !s.isTarget ? {
        color: {
          type:       'linear',
          x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [
            { offset: 0,   color: SLDS.brandLight },
            { offset: 1,   color: SLDS.transparent },
          ],
        },
        opacity: 0.4,
      } : null,
    })),
  };
}


// ─────────────────────────────────────────────────────────────────────────────
// PATTERN 2 — Dual Axis Combo (Bar + Line)
// Use for: Pipeline generated vs win rate, volume vs conversion rate
// 25% custom — native combo limited; no independent axis control
// ─────────────────────────────────────────────────────────────────────────────

function getDualAxisComboOption({
  categories, barData, lineData,
  barLabel, lineLabel,
  barFormatter, lineFormatter,
}) {
  return {
    ...SLDS_BASE,
    tooltip: {
      ...SLDS_BASE.tooltip,
      trigger:     'axis',
      axisPointer: { type: 'cross', crossStyle: { color: SLDS.border } },
    },
    xAxis: {
      ...SLDS_BASE.xAxis,
      type: 'category',
      data: categories,
    },
    yAxis: [
      {
        ...SLDS_BASE.yAxis,
        name: barLabel,
        nameTextStyle: {
          color: SLDS.textWeak, fontSize: SLDS_FONT.sizeXs, fontFamily: SLDS_FONT.family,
        },
        axisLabel: {
          ...SLDS_BASE.yAxis.axisLabel,
          formatter: barFormatter || '{value}',
        },
      },
      {
        ...SLDS_BASE.yAxis,
        name:     lineLabel,
        position: 'right',
        nameTextStyle: {
          color: SLDS.textWeak, fontSize: SLDS_FONT.sizeXs, fontFamily: SLDS_FONT.family,
        },
        axisLabel: {
          ...SLDS_BASE.yAxis.axisLabel,
          formatter: lineFormatter || '{value}',
        },
        splitLine: { show: false },
      },
    ],
    series: [
      {
        name:        barLabel,
        type:        'bar',
        data:        barData,
        barMaxWidth: 36,
        itemStyle: {
          color:        SLDS.brand,
          borderRadius: [2, 2, 0, 0],
        },
        emphasis: { itemStyle: { color: SLDS.brandDark } },
      },
      {
        name:       lineLabel,
        type:       'line',
        yAxisIndex: 1,
        data:       lineData,
        smooth:     true,
        lineStyle:  { width: 2, color: SLDS.warning },
        itemStyle:  { color: SLDS.warning },
        symbol:     'circle',
        symbolSize: 5,
        showSymbol: false,
      },
    ],
  };
}


// ─────────────────────────────────────────────────────────────────────────────
// PATTERN 3 — Enhanced Bar (with conditional colouring or click events)
// NOTE: Prefer a native SF report bar chart wherever possible.
// Use this only when you need conditional per-bar colour or NavigationMixin clicks
// ─────────────────────────────────────────────────────────────────────────────

function getBarChartOption({ categories, values, label, horizontal, threshold }) {
  // threshold: if set, bars at/above = success green, below = error red
  const colours = threshold
    ? values.map(v => v >= threshold ? SLDS.success : SLDS.error)
    : values.map(() => SLDS.brand);

  return {
    ...SLDS_BASE,
    tooltip: { ...SLDS_BASE.tooltip, trigger: 'axis' },
    xAxis: horizontal
      ? { ...SLDS_BASE.yAxis, type: 'value' }
      : { ...SLDS_BASE.xAxis, type: 'category', data: categories },
    yAxis: horizontal
      ? { ...SLDS_BASE.xAxis, type: 'category', data: categories, splitLine: { show: false } }
      : { ...SLDS_BASE.yAxis, type: 'value' },
    series: [{
      name:        label,
      type:        'bar',
      data:        values.map((v, i) => ({ value: v, itemStyle: { color: colours[i], borderRadius: horizontal ? [0,2,2,0] : [2,2,0,0] } })),
      barMaxWidth: 36,
      emphasis:    { itemStyle: { opacity: 0.85 } },
      label: horizontal ? {
        show: true, position: 'right',
        color: SLDS.textWeak, fontSize: SLDS_FONT.sizeXs, fontFamily: SLDS_FONT.family,
      } : { show: false },
    }],
  };
}


// ─────────────────────────────────────────────────────────────────────────────
// PATTERN 4 — Gradient Funnel
// Use for: Pipeline stage conversion, colour weight reinforces drop-off story
// 25% custom — native funnel has no gradient colour option
// ─────────────────────────────────────────────────────────────────────────────

function getGradientFunnelOption(stages) {
  // stages: [{ name, value }] ordered top (most) to bottom (least)
  // Colour lightens as pipeline thins — purely within SF Blue family
  const stageColours = ['#0054A6','#0070D2','#1589EE','#57A3FD','#9DC9FD'];

  return {
    ...SLDS_BASE,
    tooltip: {
      ...SLDS_BASE.tooltip,
      trigger:   'item',
      formatter: '{b}: {c} deals',
    },
    series: [{
      type:     'funnel',
      left:     '5%', width: '90%',
      minSize:  '18%', maxSize: '100%',
      sort:     'descending',
      gap:      2,
      label: {
        show:       true,
        position:   'inside',
        color:      '#FFFFFF',
        fontSize:   SLDS_FONT.sizeSm,
        fontFamily: SLDS_FONT.family,
        formatter:  '{b}: {c}',
      },
      itemStyle:  { borderWidth: 0 },
      emphasis:   { label: { fontSize: SLDS_FONT.sizeMd } },
      data: stages.map((s, i) => ({
        value:     s.value,
        name:      s.name,
        itemStyle: { color: stageColours[Math.min(i, stageColours.length - 1)] },
      })),
    }],
  };
}


// ─────────────────────────────────────────────────────────────────────────────
// PATTERN 5 — Heatmap
// Use for: Activity intensity by rep/month, product performance by region
// 25% custom — not available natively in Salesforce
// ─────────────────────────────────────────────────────────────────────────────

function getHeatmapOption({ xLabels, yLabels, data, valueName, maxValue }) {
  return {
    ...SLDS_BASE,
    grid: { left: '15%', right: '8%', top: '6%', bottom: '14%' },
    tooltip: {
      ...SLDS_BASE.tooltip,
      trigger:   'item',
      formatter: (p) =>
        `${yLabels[p.data[1]]} / ${xLabels[p.data[0]]}<br/>${valueName}: <b>${p.data[2]}</b>`,
    },
    xAxis: {
      ...SLDS_BASE.xAxis,
      type:      'category',
      data:      xLabels,
      splitArea: { show: true, areaStyle: { color: [SLDS.transparent, SLDS.bgAlt] } },
    },
    yAxis: {
      ...SLDS_BASE.yAxis,
      type:      'category',
      data:      yLabels,
      splitArea: { show: true, areaStyle: { color: [SLDS.transparent, SLDS.bgAlt] } },
      splitLine: { show: false },
    },
    // Blue only — no rainbow palette, stays entirely within SF brand
    visualMap: {
      min:        0,
      max:        maxValue || 100,
      calculable: true,
      orient:     'horizontal',
      left:       'center',
      bottom:     0,
      inRange:    { color: [SLDS.brandLight, SLDS.brand] },
      textStyle:  { color: SLDS.textWeak, fontSize: SLDS_FONT.sizeXs, fontFamily: SLDS_FONT.family },
    },
    series: [{
      type:  'heatmap',
      data,
      label: { show: true, color: SLDS.textDefault, fontSize: SLDS_FONT.sizeXs, fontFamily: SLDS_FONT.family },
      emphasis: { itemStyle: { shadowBlur: 6, shadowColor: 'rgba(0,0,0,0.12)' } },
    }],
  };
}


// ─────────────────────────────────────────────────────────────────────────────
// PATTERN 6 — Nightingale Rose / Coxcomb
// Use for: Segment mix, performance across categories at-a-glance
// 25% custom — the one "hero" visual allowed to be distinctive
// Still uses SLDS palette and typography — no neon, no drop shadows
// ─────────────────────────────────────────────────────────────────────────────

function getNightingaleOption(segments) {
  // segments: [{ name, value }]
  return {
    ...SLDS_BASE,
    tooltip: {
      ...SLDS_BASE.tooltip,
      trigger:   'item',
      formatter: '{b}: {c} ({d}%)',
    },
    legend: { ...SLDS_BASE.legend, type: 'scroll' },
    series: [{
      type:     'pie',
      radius:   ['18%', '72%'],
      roseType: 'area',            // the Nightingale/coxcomb transformation
      center:   ['50%', '48%'],
      data:     segments,
      label: {
        show:       true,
        color:      SLDS.textWeak,
        fontSize:   SLDS_FONT.sizeXs,
        fontFamily: SLDS_FONT.family,
        formatter:  '{b}\n{d}%',
      },
      labelLine: { lineStyle: { color: SLDS.border } },
      itemStyle: { borderColor: SLDS.transparent, borderWidth: 0 },
      emphasis:  {
        itemStyle: { shadowBlur: 8, shadowColor: 'rgba(0,0,0,0.10)' },
        label:     { fontSize: SLDS_FONT.sizeMd, color: SLDS.textDefault },
      },
    }],
  };
}


// ─────────────────────────────────────────────────────────────────────────────
// PATTERN 7 — Animated KPI Tile
// Use for: Key metric with trend arrow and threshold-based colour
// 25% custom — native metric tiles are static with no animation or colour logic
// ─────────────────────────────────────────────────────────────────────────────

function getKpiTileOption({ label, currentValue, previousValue, target, formatter }) {
  const fmt         = formatter || ((v) => v.toLocaleString());
  const delta       = previousValue ? ((currentValue - previousValue) / previousValue * 100) : 0;
  const isUp        = delta >= 0;
  const isOnTarget  = target ? currentValue >= target : isUp;
  const valueColour = isOnTarget ? SLDS.success : SLDS.error;
  const arrowChar   = isUp ? '▲' : '▼';
  const deltaColour = isUp ? SLDS.success : SLDS.error;

  return {
    ...SLDS_BASE,
    xAxis:  { show: false },
    yAxis:  { show: false },
    grid:   { show: false },
    series: [],
    graphic: [
      {
        type: 'text', left: 'center', top: '22%',
        style: {
          text: label, fill: SLDS.textWeak,
          fontSize: SLDS_FONT.sizeSm, fontFamily: SLDS_FONT.family, fontWeight: 'normal',
        },
      },
      {
        type: 'text', left: 'center', top: '38%',
        style: {
          text: fmt(currentValue), fill: valueColour,
          fontSize: 28, fontFamily: SLDS_FONT.family, fontWeight: '600',
        },
      },
      {
        type: 'text', left: 'center', top: '65%',
        style: {
          text: `${arrowChar} ${Math.abs(delta).toFixed(1)}% vs prior`,
          fill: deltaColour, fontSize: SLDS_FONT.sizeXs, fontFamily: SLDS_FONT.family,
        },
      },
    ],
  };
}


// ─────────────────────────────────────────────────────────────────────────────
// PATTERN 8 — Waterfall Chart
// Use for: Forecast vs actual variance, revenue bridge analysis
// 25% custom — not available natively in Salesforce
// ─────────────────────────────────────────────────────────────────────────────

function getWaterfallOption({ categories, values }) {
  // values: [{ value, base, type }]  type: 'total' | 'increase' | 'decrease'
  return {
    ...SLDS_BASE,
    tooltip: { ...SLDS_BASE.tooltip, trigger: 'axis' },
    xAxis: { ...SLDS_BASE.xAxis, type: 'category', data: categories },
    yAxis: { ...SLDS_BASE.yAxis, type: 'value' },
    series: [
      {
        // Invisible stacking base
        type:      'bar',
        stack:     'waterfall',
        data:      values.map(v => v.base || 0),
        itemStyle: { color: SLDS.transparent, borderColor: SLDS.transparent },
        silent:    true,
      },
      {
        type:        'bar',
        stack:       'waterfall',
        barMaxWidth: 36,
        data: values.map(v => ({
          value:     v.value,
          itemStyle: {
            color:        v.type === 'total' ? SLDS.brand
                        : v.value >= 0       ? SLDS.success
                        :                      SLDS.error,
            borderRadius: [2, 2, 0, 0],
          },
        })),
        label: {
          show:       true,
          position:   'top',
          color:      SLDS.textWeak,
          fontSize:   SLDS_FONT.sizeXs,
          fontFamily: SLDS_FONT.family,
          formatter:  (p) => p.data.value > 0 ? `+${p.data.value}` : `${p.data.value}`,
        },
      },
    ],
  };
}


// ─────────────────────────────────────────────────────────────────────────────
// PATTERN 9 — Sparkline (for inline use inside table rows)
// Use for: Rep trend in leaderboard, account health history column
// 25% custom — not available natively
// ─────────────────────────────────────────────────────────────────────────────

function getSparklineOption({ data, trend }) {
  // trend: 'up' | 'down' | 'flat'
  const lineColour = trend === 'up'   ? SLDS.success
                   : trend === 'down' ? SLDS.error
                   :                    SLDS.textWeak;
  return {
    backgroundColor: SLDS.transparent,
    grid:   { top: 2, bottom: 2, left: 2, right: 2 },
    xAxis:  { show: false, type: 'category', data: data.map((_, i) => i) },
    yAxis:  { show: false, type: 'value' },
    series: [{
      type:      'line',
      data,
      smooth:    true,
      lineStyle: { width: 1.5, color: lineColour },
      itemStyle: { color: lineColour },
      symbol:    'none',
      areaStyle: {
        color: {
          type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [
            { offset: 0, color: lineColour + '33' },   // 20% opacity
            { offset: 1, color: SLDS.transparent },
          ],
        },
      },
    }],
  };
}


// ─────────────────────────────────────────────────────────────────────────────
// USAGE
// ─────────────────────────────────────────────────────────────────────────────

/**
 * In your widget's getOption() method, call the relevant function:
 *
 *   getOption() {
 *     return getTrendMultiSeriesOption([
 *       { name: 'Revenue', data: [...12 monthly values...] },
 *       { name: 'Target',  data: [...12 monthly values...], isTarget: true },
 *     ]);
 *   }
 *
 * Pass data only. All SLDS styling is handled by the pattern.
 * Do not override colour tokens, font settings, or grid styles inside widgets.
 * If a new token is needed, add it to the SLDS object at the top of this file.
 */

export {
  SLDS,
  SLDS_FONT,
  SLDS_BASE,
  getTrendMultiSeriesOption,
  getDualAxisComboOption,
  getBarChartOption,
  getGradientFunnelOption,
  getHeatmapOption,
  getNightingaleOption,
  getKpiTileOption,
  getWaterfallOption,
  getSparklineOption,
};
