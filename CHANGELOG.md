# Changelog

## 1.22.0

- New `SegmentMeter` (molecule): a row of segments that fills its container, each open, striped, part filled or solid, with relative widths and a short label that is left out when it does not fit. One accessible label for the whole row; colour from the theme primary or `color`. Story `SegmentMeter.showcase.tsx`.

## 1.21.0

- The table switch takes an opt-in `toggle.hoverColor`, its fill while the pointer is over it. Omitted draws no hover fill, as before. Story `CompactStrip.showcase.tsx`.

## 1.19.0

- `ColumnGroup` opt-in `rowLabel`: the group's name in the table view and the accessible summary, so an axis that labels only its edge columns still names every table row. Omitted keeps `label`.
- The table switch has rounded corners: 6 px, the shared button default; opt-in `toggle.radius` matches an app's own button radius. It was square.
- New showcase story `CompactStripShowcase`.

## 1.18.0
- New `ChartSkeleton` (atom): a chart while its data loads. It grows to share a row (flex-basis 0, flex-grow 1, align-self stretch, min-width 0) so it never collapses to width 0, holds `minHeight` (the loaded chart height) and shows title, plot (`plotHeight`, default 200) and caption shimmer bars from `SkeletonLines`; `fill={false}` keeps its own width; `lines` overrides the bars. `chartSkeletonLines(plotHeight)` exported. Peer `@dloizides/ui-feedback` raised to `>=1.29.0` (SkeletonLines).

## 1.16.1

- `TrendLine` fix: a top band is reserved for value labels, so the peak label sits above its point inside the box instead of being clipped at the top (TEXT-FIT-1).

## 1.16.0

- New `TrendLine` (molecule): a line over time with a soft area, optional peak (filled dot) and last-point (hollow dot) markers whose facts come from `peakText` / `lastText`, first and last axis labels that wrap, and value labels on points marked `showValue`. Width follows the container.

## 1.15.0

- New `SplitBars` (molecule): one bar per row, each split by the same series as parts of its own total, under one key with count columns; `compact` puts the counts on a line under the bar. A hatched series is hatched in the bar and the key.
- `RingWithKey` opt-in `size` (ring px, columns kept, key centred on the ring) and `formatShare` (share text from the fraction); the share column is 48 px wide (was 44) so `100.0%` fits. `DonutCentre` opt-in `inset`.
- Fix: a hatched part or marker whose key has a space or other character unsafe in `url(#...)` was painted black.

## 1.14.0

- New `RingWithKey` (molecule): a ring with its total inside and one key beside it. Count and share sit in columns; `note` adds a line under a segment's label, `facts` adds rows after the segments, a `striped` segment's marker is hatched like its bars. `compact` draws a 104 px ring and one-line keys for a phone.
- New `CompactStrip` (molecule): stacked columns without a key of their own, the table switch on the heading row, opt-in `plotHeight` (default 96 px).
- `StackedColumns` opt-in `plotHeight` (default 140), `DonutRing` opt-in `size` (default 176), `DonutCentre` opt-in `compact`. Defaults unchanged.

## 1.13.2

- `StackedColumnChart` day axis: the first and last group label are pinned (absolute, `left: 0` / `right: 0`) inside the label row, and their cell no longer forms their containing block, so the one-line label's `max-width: 100%` is the row width, not the column width; the label box is as wide as its text (`11-04` / `12-03` no longer clip, TEXT-FIT-1). The label row keeps one line height (18 px) when only edge labels exist (MODC-1 AC-DC-06).

## 1.13.1

- `StackedColumnChart` day axis: the first and last group label take a box as wide as their text, anchored at the plot left and right edge (reuses `axisTickAnchor`), so an edge label such as `11-04` no longer overflows its column-wide box (TEXT-FIT-1). Middle labels unchanged. Label cells and labels carry `<testID>-label-cell-<key>` / `<testID>-label-<key>` (MODC-1 stacked column edge labels).

## 1.13.0

- New `StackedColumnChart` (molecule): one column per group with every series stacked bottom up, column height = its sum over the scale top (`max`, else the tallest sum), each segment sized by its share of the column; a missing value draws no segment. Same props as `GroupedColumnChart` (totals legend, optional table toggle). Helpers `stackedTotal`, `stackedMax`; part `StackedColumns` (MODC-DASH-CHARTS-1 "daily strips").
- `SeriesStyle.Hatched`: a striped segment and legend swatch (for a series that must not rely on colour alone).
- `Donut` opt-in `centreValue` + `centreCaption`: a headline value and caption inside the ring; part `DonutCentre`. Without them nothing changes.
- `statusSeriesColors(theme)`: positive / caution / negative series colours from the theme's success / warning / error scales (600, else 500, else '').

## 1.12.0

- `ColumnChart` axis mode: opt-in `axis.topGap` (px of space above the first bar, the y-axis follows) and `axis.baselineOffset` (px the baseline sits above the x-label row). Without them nothing changes (MODC-1 "quota trend frame offsets").

## 1.11.1

- `ColumnChart` value mode: the first and last shown value and label are anchored at the plot's left and right edge (start and end) when a centred box would pass it, so the first x-axis label is no longer clipped. Other columns and axis mode unchanged (MODC-1 "column chart edge labels").

## 1.11.0

- `HorizontalBarChart` opt-in `barRadius` (track and fill corner radius in px, default half the thickness), `labelFontSize` and `valueFontSize` (px, default 13) and `labelWidth` (fixed label column in px, default 96; the track flexes); `BarRow` gains the same four. Defaults unchanged (MODC-1 "bar row style props").

## 1.10.1

First published release of the 1.10.0 changes below (v1.10.0 tag never published: version mismatch in package.json).

- `HorizontalBarChart` opt-in `valueWidth` (value column width in px, default 64) and `valueGap` (gap between the row columns in px, default 10); `BarRow` gains both. `shareTotal` (share denominator in place of the shown sum) and `LegendMarker.None` (text-only legend: no marker in the table, inline and series legends). Defaults unchanged (MODC-1 r8 "dashboard bar width").

## 1.9.0

- `ColumnChart` axis mode: opt-in `axis.plotHeight` (px) sets the plot height in place of the fixed 96 px; bars and the y-axis follow. Without it nothing changes (MODC-1 r7 "quota trend plot height").

## 1.8.0

- `ChartTextProvider` (opt-in): `numeralFontFamily` sets one font family (e.g. the theme mono) on every chart number (bar values, column values, y-axis ticks, header meta, inline legend counts and percents, grouped table cells); `legendMarker: LegendMarker.Dot` draws round table-legend and series-legend markers. Outside a provider nothing changes. Hook `useChartText`, helper `markerRadius` (MODC-1 residual "chart mono numerals + legend dots").

## 1.7.0

- `GroupedColumnChart`: grouped multi-series columns (`groups` with a value per `series` key), each series `SeriesStyle.Filled` or `SeriesStyle.Outlined`, a legend with each series total (own `total` or the sum; text via `legendText`), and a chart/table switch when `toggle` labels are given (44px hit box). Colours: series `color`, else `palette`, else the theme categorical palette. Atoms `GroupedColumns`, `SeriesLegend`, `GroupedTable`, `TableToggle`; helpers `groupedMax`, `groupedSummary`, `groupValue`, `resolveSeries`, `seriesTotal` (INV-TAX-2). `ColumnChart` is unchanged.

## 1.5.0

- `HorizontalBarChart` `rowGap` (vertical gap between rows in px, default 6) and `trackWidth` (fixed track width in px, the label takes the remaining space; default the track fills the row); `BarRow` gains `trackWidth` (MODC-1 dashboard tune). Defaults unchanged.

## 1.4.0

- `HorizontalBarChart` `barThickness` (bar height in px, radius half of it; default 10) and `showShare` (bold count followed by the muted share of the total); `BarRow` gains `thickness`, `shareText`, `mutedColor` (MODC-1 D-MC-728).
- `ChartTitle` is exported: a chart heading with its own `weight` and `size` (for a 15/600 heading pass `weight="600"`) (MODC-1 D-MC-728).

## 1.3.0

- `ChartCard` (atom) and `ChartPanelGrid` `variant={PanelVariant.Card}`: each panel on a card surface (theme `surfaceElevated` fill, 1px `border`, 12px radius, 16px padding); default stays plain (MODC-1 G-1).
- Chart title row: a string `heading` now renders as a 15px/700 title in the theme text colour, and `ColumnChart`, `HorizontalBarChart` and `StackedBar` take a `meta` slot shown right-aligned and muted at 13px (string) or as given (node, e.g. a badge) (MODC-1 G-5).
- `ColumnChart` axis mode (`axis={{ tickCount }}`): a 0..max y-axis, no value above each column, and `tickCount` (default 3) evenly spaced x labels, first and last included, fewer when they would not fit; helpers `axisTickPlan`, `axisTickAnchor`; `BarColumn` gains `showValue` and `textAnchor` (MODC-1 G-6, TEXT-FIT-1). Value mode is unchanged.
- Inline legend: `DonutLegend` `variant={LegendVariant.Inline}` (and `StackedBar` `legendVariant`) lays items on one wrapping row: dot, the datum `icon` if set, label, bold count, muted percent; helper `legendParts` (MODC-1 G-8).

## 1.2.2

- `ColumnChart` value and date labels are no longer cut to stubs ("1.", "7..") on RN-web: a one-line Text gets `maxWidth: 100%` there, so its own width was capped at the column width. The width now sits on the box around the text, centred on the column and as wide as its label slot (`columnTextBoxWidth`: slot width x shown-label step). MODC-1 visual-qa, TEXT-FIT-1.

## 1.2.1

- `ColumnChart` value and date labels stay on one line (`numberOfLines` 1, fixed text box centred on the column); a crowded plot measures its width, shrinks the column gap and shows text on every n-th column only, so labels never overlap; labels over `maxLabelLength` (default 12) end with an ellipsis. Was one character per line at 30 columns in a 488 px card (MODC-1 visual-qa, TEXT-FIT-1). The accessible summary still lists every value.

## 1.2.0

- `HorizontalBarChart` and `ColumnChart` (molecules) built from the `BarRow` and `BarColumn` atoms, with a heading slot, empty state and list semantics; helpers `scaleBars`, `barSummary` (MODC-1 "Module C unified console", AC-UI-4, AC-MC-8).
- `StackedBar` (molecule): one bar split into theme-coloured segments plus a legend.
- `ChartPanelGrid` (organism): responsive grid of chart panels built on ui-layout `Section`, stable child keys; helpers `panelGridColumns`, `panelWidth`.
- `defaultFormatValue` is one shared formatter used by every chart.

## 1.1.1

- `categoricalPalette` drops any colour within OKLab distance 0.12 of one already picked (was exact-value dedup, so a navy-heavy theme kept near-identical navies for CHF/GBP and Draft/Awaiting/Returned), keeps each neighbour distinct under protan, deutan and tritan simulation, and tops up from hues derived around the theme anchor when the theme has too few distinct colours; order stays deterministic (REPORT-1 S2 "palette repeats navy").

## 1.1.0

- `Donut` default slice colours now come from `categoricalPalette(theme)`: 14 theme scale steps (primary, secondary, accent, success, warning, error, info) with hue changing and lightness alternating each step, deduplicated, so 12+ slices never share a colour when the theme ramps differ. Was primary/secondary/accent 500 only (REPORT-1 S2 "palette repeats navy").
- `Donut` `hideLabel`: keeps `label` for the accessible summary but hides the visible heading, for apps that render their own (REPORT-1 S1 "heading twice").

## 1.0.0

- `Donut`: ring plus legend table, theme palette colours, accessible summary. Moved from a reporting app's `MasterDonut` (REPORT-1 "Master reporting: filters, export, drill-in").
- Helpers: `toDonutSegments`, `legendLine`, `percentLabel`, `donutSummary`, `segmentColor`.
