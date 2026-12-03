import React, { useMemo, useState } from 'react';

import { StyleSheet, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { categoricalPalette } from '../Donut/utils/categoricalPalette';
import type { CategoricalTheme } from '../Donut/utils/categoricalPalette';
import { ChartView } from '../GroupedColumnChart/ChartView';
import { GroupedTable } from '../GroupedColumnChart/components/GroupedTable';
import { SeriesLegend } from '../GroupedColumnChart/components/SeriesLegend';
import { TableToggle } from '../GroupedColumnChart/components/TableToggle';
import { GROUPED_GAP } from '../GroupedColumnChart/constants';
import type { ColumnGroup, ColumnSeries, GroupedValueFormatter, SeriesLegendText, TableToggleLabels } from '../GroupedColumnChart/types';
import { groupedSummary, resolveSeries } from '../GroupedColumnChart/utils/groupedScale';
import { ChartFrame } from '../internal/ChartFrame';
import { defaultFormatValue } from '../internal/labels';
import { StackedColumns } from './components/StackedColumns';
import { stackedMax } from './utils/stackedScale';

const styles = StyleSheet.create({
  body: { gap: GROUPED_GAP },
});

const defaultLegendText: SeriesLegendText = (series, totalText) => `${series.label} ${totalText}`;

export interface StackedColumnChartProps {
  groups: readonly ColumnGroup[];
  series: readonly ColumnSeries[];
  label: string;
  emptyText: string;
  heading?: React.ReactNode;
  meta?: React.ReactNode;
  formatValue?: GroupedValueFormatter;
  palette?: readonly string[];
  max?: number;
  legendText?: SeriesLegendText;
  toggle?: TableToggleLabels;
  testID?: string;
}

/** Stacked columns, one per group with every series stacked bottom up (filled, outlined or hatched), a totals legend and an optional table view. */
export const StackedColumnChart = ({
  groups,
  series,
  label,
  emptyText,
  heading,
  meta,
  formatValue = defaultFormatValue,
  palette,
  max,
  legendText = defaultLegendText,
  toggle,
  testID = 'stacked-column-chart',
}: StackedColumnChartProps): React.ReactElement => {
  const { theme } = useUi();
  const [view, setView] = useState(ChartView.Chart);
  const colors = useMemo(() => palette ?? categoricalPalette(theme as CategoricalTheme), [palette, theme]);
  const resolved = useMemo(() => resolveSeries(series, groups, colors, formatValue), [series, groups, colors, formatValue]);
  const summary = useMemo(() => groupedSummary(label, groups, series, formatValue), [label, groups, series, formatValue]);
  const top = stackedMax(groups, series, max);
  const handleToggle = (): void => setView((current) => (current === ChartView.Chart ? ChartView.Table : ChartView.Chart));
  const isEmpty = groups.length === 0 || series.length === 0;
  return (
    <View style={styles.body}>
      <ChartFrame bodyStyle={styles.body} emptyText={emptyText} heading={heading} isEmpty={isEmpty} meta={meta} summary={summary} testID={testID}>
        {view === ChartView.Table ? (
          <GroupedTable borderColor={theme.colors.border} formatValue={formatValue} groups={groups} series={resolved} testID={testID} textColor={theme.colors.text} />
        ) : (
          <StackedColumns groups={groups} labelColor={theme.colors.textSecondary} series={resolved} testID={testID} top={top} />
        )}
        <SeriesLegend legendText={legendText} series={resolved} testID={testID} textColor={theme.colors.text} />
      </ChartFrame>
      {toggle === undefined || isEmpty ? null : (
        <TableToggle borderColor={theme.colors.border} labels={toggle} onToggle={handleToggle} testID={testID} textColor={theme.colors.text} view={view} />
      )}
    </View>
  );
};
