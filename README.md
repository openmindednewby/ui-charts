# @dloizides/ui-charts

Chart components for the dloizides RN-web portals. First component: `Donut`.

```tsx
import { Donut } from '@dloizides/ui-charts';

<Donut
  label={FM('report.byStatus')}
  emptyText={FM('report.noData')}
  segments={[{ key: 'paid', label: 'Paid', value: 3 }, { key: 'failed', label: 'Failed', value: 1 }]}
  formatValue={(value) => String(value)}
  testID="report-status-donut"
/>
```

| Prop | Type | Notes |
|---|---|---|
| `segments` | `DonutDatum[]` | `key`, `label`, `value`, optional `color` |
| `label` | `string` | heading and start of the accessible summary |
| `emptyText` | `string` | shown when the total is 0 |
| `formatValue` | `(value, datum) => string` | legend value, default `String(value)` |
| `palette` | `string[]` | slice colours; default theme `primary/secondary/accent` 500 |
| `testID` | `string` | default `donut` |

Accessibility: the ring is `aria-hidden`; the body is a `figure` labelled with every slice; the legend is a `table` with one row per slice, so the data is readable without the ring.

Peers: `react-native-svg >= 13`, `@dloizides/ui-feedback` (theme via `useUi`).

## Exports by layer (UI-ATOMIC-1)

| Layer | Export | Job |
|---|---|---|
| Atom | `BarRow` | one horizontal bar: label, track, value |
| Atom | `BarColumn` | one vertical column: value, bar, label |
| Molecule | `HorizontalBarChart` | list of `BarRow`s with a heading slot and empty state |
| Molecule | `ColumnChart` | row of `BarColumn`s with a heading slot and empty state |
| Atom | `GroupedColumns`, `SeriesLegend`, `GroupedTable`, `TableToggle` | grouped bars, legend keys with totals, the same numbers as a table, the chart/table switch |
| Molecule | `GroupedColumnChart` | several series per group, each `SeriesStyle.Filled` or `Outlined`, legend with totals, optional table view (`toggle`) |
| Molecule | `StackedBar` | one bar split into theme-coloured segments plus a legend |
| Molecule | `Donut`, `DonutRing`, `DonutLegend` | ring plus legend table |
| Molecule | `RingWithKey` | ring with its total inside and one key beside it, optional fact rows, `compact` for a phone |
| Molecule | `SplitBars` | one bar per row split by the same series, one key, counts in columns or on a line (`compact`) |
| Molecule | `CompactStrip` | short stacked columns with no key of their own, table switch on the heading row, `plotHeight` |
| Molecule | `SegmentMeter` | a row of segments, one per period, each open, striped, part filled (`share`, 0 to 1, half when omitted) or solid (`SegmentFill`); `weight` sets relative width; `label` is the one accessible summary; a segment label with no room is left out |
| Organism | `ChartPanelGrid` | responsive grid of chart panels (panels are ui-layout `Section`) |

Helpers: `scaleBars`, `barSummary` (bars), `panelGridColumns`, `panelWidth` (grid columns by width), `defaultFormatValue` (shared by every chart), `toDonutSegments`, `legendLine`, `percentLabel`, `donutSummary`, `segmentColor`, `categoricalPalette`.

```tsx
import { ChartPanelGrid, HorizontalBarChart } from '@dloizides/ui-charts';

<HorizontalBarChart
  label={FM('charts.leadsBySource')}
  emptyText={FM('charts.noData')}
  data={[{ key: 'web', label: 'Web', value: 12 }, { key: 'referral', label: 'Referral', value: 5 }]}
  testID="leads-by-source"
/>
```
