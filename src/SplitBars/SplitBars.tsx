import React, { useMemo } from 'react';

import { StyleSheet, Text, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { categoricalPalette } from '../Donut/utils/categoricalPalette';
import type { CategoricalTheme } from '../Donut/utils/categoricalPalette';
import type { ColumnGroup, ColumnSeries, ResolvedSeries } from '../GroupedColumnChart/types';
import { resolveSeries } from '../GroupedColumnChart/utils/groupedScale';
import { defaultFormatValue } from '../internal/labels';
import { SplitBarRow } from './components/SplitBarRow';
import { SplitBarsKey } from './components/SplitBarsKey';

const EMPTY_FONT_SIZE = 13;
const ROOT_GAP = 4;

const styles = StyleSheet.create({
  empty: { fontSize: EMPTY_FONT_SIZE },
  root: { gap: ROOT_GAP, minWidth: 0 },
});

export interface SplitBarsProps {
  rows: readonly ColumnGroup[];
  series: readonly ColumnSeries[];
  label: string;
  totalLabel: string;
  emptyText: string;
  formatValue?: (value: number) => string;
  formatTotal?: (total: string) => string;
  formatCount?: (count: string, series: ColumnSeries) => string;
  palette?: readonly string[];
  compact?: boolean;
  testID?: string;
}

const plainTotal = (total: string): string => total;
const countThenLabel = (count: string, series: ColumnSeries): string => `${count} ${series.label.toLowerCase()}`;

/** One bar per row, each split by the same series as parts of its own total, under one key. */
export const SplitBars = ({
  rows,
  series,
  label,
  totalLabel,
  emptyText,
  formatValue = defaultFormatValue,
  formatTotal = plainTotal,
  formatCount = countThenLabel,
  palette,
  compact = false,
  testID = 'split-bars',
}: SplitBarsProps): React.ReactElement => {
  const { theme } = useUi();
  const resolved: ResolvedSeries[] = useMemo(
    () => resolveSeries(series, rows, palette ?? categoricalPalette(theme as CategoricalTheme), formatValue),
    [series, rows, palette, theme, formatValue],
  );
  if (rows.length === 0) return <Text style={[styles.empty, { color: theme.colors.textSecondary }]} testID={`${testID}-empty`}>{emptyText}</Text>;
  return (
    <View style={styles.root} testID={testID}>
      <SplitBarsKey compact={compact} series={resolved} testID={testID} totalLabel={totalLabel} />
      <View aria-label={label} role="list">
        {rows.map((row, index) => (
          <SplitBarRow
            compact={compact}
            divided={!compact || index > 0}
            formatCount={formatCount}
            formatTotal={compact ? formatTotal : plainTotal}
            formatValue={formatValue}
            key={row.key}
            row={row}
            series={resolved}
            testID={`${testID}-row-${row.key}`}
            totalLabel={totalLabel}
          />
        ))}
      </View>
    </View>
  );
};
