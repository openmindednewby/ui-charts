import type { SeriesStyle } from './SeriesStyle';

export interface ColumnSeries {
  key: string;
  label: string;
  color?: string;
  style?: SeriesStyle;
  total?: number;
}

export interface ColumnGroup {
  key: string;
  label: string;
  /** The group's name in the table and the accessible summary; omitted uses `label`. */
  rowLabel?: string;
  values: Readonly<Record<string, number | undefined>>;
}

export type GroupedValueFormatter = (value: number, series: ColumnSeries) => string;

export type SeriesLegendText = (series: ColumnSeries, totalText: string) => string;

export interface TableToggleLabels {
  showTable: string;
  showChart: string;
  hint: string;
  /** Corner radius of the switch in px; omitted uses the shared button radius. */
  radius?: number;
  /** Fill of the switch while the pointer is over it; omitted draws no hover fill. */
  hoverColor?: string;
}

export interface ResolvedSeries {
  series: ColumnSeries;
  color: string;
  style: SeriesStyle;
  totalText: string;
}
