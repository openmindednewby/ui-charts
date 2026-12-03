import React, { useMemo, useState } from 'react';

import { StyleSheet, Text, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { categoricalPalette } from '../Donut/utils/categoricalPalette';
import type { CategoricalTheme } from '../Donut/utils/categoricalPalette';
import { ChartView } from '../GroupedColumnChart/ChartView';
import { GroupedTable } from '../GroupedColumnChart/components/GroupedTable';
import { TableToggle } from '../GroupedColumnChart/components/TableToggle';
import type { ColumnGroup, ColumnSeries, GroupedValueFormatter, TableToggleLabels } from '../GroupedColumnChart/types';
import { groupedSummary, resolveSeries } from '../GroupedColumnChart/utils/groupedScale';
import { HEADER_TITLE_FONT_SIZE } from '../internal/ChartHeader';
import { defaultFormatValue } from '../internal/labels';
import { StackedColumns } from '../StackedColumnChart/components/StackedColumns';
import { stackedMax } from '../StackedColumnChart/utils/stackedScale';

const COMPACT_PLOT_HEIGHT = 96;
const STRIP_GAP = 6;
const HEAD_GAP = 8;
const EMPTY_FONT_SIZE = 13;

const styles = StyleSheet.create({
  empty: { fontSize: EMPTY_FONT_SIZE },
  head: { alignItems: 'center', columnGap: HEAD_GAP, flexDirection: 'row', justifyContent: 'space-between' },
  root: { gap: STRIP_GAP, minWidth: 0 },
  title: { flexShrink: 1, fontSize: HEADER_TITLE_FONT_SIZE, fontWeight: '600' },
});

export interface CompactStripProps {
  heading: React.ReactNode;
  groups: readonly ColumnGroup[];
  series: readonly ColumnSeries[];
  label: string;
  emptyText: string;
  toggle: TableToggleLabels;
  plotHeight?: number;
  formatValue?: GroupedValueFormatter;
  testID?: string;
}

/** Short stacked columns with no key of their own, for a card that already shows one; the table switch sits on the heading row. */
export const CompactStrip = ({
  heading,
  groups,
  series,
  label,
  emptyText,
  toggle,
  plotHeight = COMPACT_PLOT_HEIGHT,
  formatValue = defaultFormatValue,
  testID = 'compact-strip',
}: CompactStripProps): React.ReactElement => {
  const { theme } = useUi();
  const { border, text, textSecondary } = theme.colors;
  const [view, setView] = useState(ChartView.Chart);
  const resolved = useMemo(() => resolveSeries(series, groups, categoricalPalette(theme as CategoricalTheme), formatValue), [series, groups, theme, formatValue]);
  const handleToggle = (): void => setView((current) => (current === ChartView.Chart ? ChartView.Table : ChartView.Chart));
  const isEmpty = groups.length === 0 || series.length === 0;
  const body = view === ChartView.Table ? (
    <GroupedTable borderColor={border} formatValue={formatValue} groups={groups} series={resolved} testID={testID} textColor={text} />
  ) : (
    <StackedColumns groups={groups} labelColor={textSecondary} plotHeight={plotHeight} series={resolved} testID={testID} top={stackedMax(groups, series)} />
  );
  return (
    <View style={styles.root} testID={testID}>
      <View style={styles.head}>
        {typeof heading === 'string' ? <Text role="heading" style={[styles.title, { color: text }]}>{heading}</Text> : heading}
        {isEmpty ? null : <TableToggle borderColor={border} labels={toggle} onToggle={handleToggle} testID={testID} textColor={text} view={view} />}
      </View>
      {isEmpty ? (
        <Text style={[styles.empty, { color: textSecondary }]} testID={`${testID}-empty`}>{emptyText}</Text>
      ) : (
        <View aria-label={groupedSummary(label, groups, series, formatValue)} role="figure">{body}</View>
      )}
    </View>
  );
};
