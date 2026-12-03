import React from 'react';

import { StyleSheet, Text, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { useChartText } from '../../ChartText';
import { SeriesStyle } from '../../GroupedColumnChart/SeriesStyle';
import type { ColumnGroup, ColumnSeries, ResolvedSeries } from '../../GroupedColumnChart/types';
import { groupValue } from '../../GroupedColumnChart/utils/groupedScale';
import { LEGEND_SEPARATOR } from '../../internal/labelConstants';
import { StripedFill } from '../../StackedBar/StripedFill';
import { COLUMN_GAP, COUNT_COLUMN_WIDTH, LABEL_COLUMN_WIDTH, TOTAL_COLUMN_WIDTH } from '../constants';

const FONT_SIZE = 13;
const COUNTS_FONT_SIZE = 12;
const ROW_HEIGHT = 29;
const BAR_HEIGHT = 14;
const COMPACT_BAR_HEIGHT = 10;
const BAR_RADIUS = 4;
const PART_GAP = 2;
const COMPACT_GAP = 4;
const COMPACT_PADDING = 7;

const styles = StyleSheet.create({
  bar: { borderRadius: BAR_RADIUS, flexDirection: 'row', gap: PART_GAP, height: BAR_HEIGHT, overflow: 'hidden' },
  barBox: { flexBasis: 0, flexGrow: 1, minWidth: 0 },
  compactBar: { height: COMPACT_BAR_HEIGHT },
  compactRow: { gap: COMPACT_GAP, paddingVertical: COMPACT_PADDING },
  count: { width: COUNT_COLUMN_WIDTH },
  counts: { fontSize: COUNTS_FONT_SIZE },
  divided: { borderTopWidth: 1 },
  figure: { fontSize: FONT_SIZE, fontVariant: ['tabular-nums'], textAlign: 'right' },
  hatched: { borderWidth: 1 },
  head: { columnGap: COLUMN_GAP, flexDirection: 'row', justifyContent: 'space-between' },
  label: { fontSize: FONT_SIZE },
  labelColumn: { width: LABEL_COLUMN_WIDTH },
  part: { flexBasis: 0, minWidth: 2, overflow: 'hidden' },
  row: { alignItems: 'center', columnGap: COLUMN_GAP, flexDirection: 'row', minHeight: ROW_HEIGHT },
  total: { fontWeight: '600', width: TOTAL_COLUMN_WIDTH },
});

export interface SplitBarRowProps {
  row: ColumnGroup;
  series: readonly ResolvedSeries[];
  totalLabel: string;
  formatValue: (value: number) => string;
  formatTotal: (total: string) => string;
  formatCount: (count: string, series: ColumnSeries) => string;
  compact: boolean;
  divided: boolean;
  testID: string;
}

const Bar = ({ row, series, compact, testID }: Pick<SplitBarRowProps, 'compact' | 'row' | 'series' | 'testID'>): React.ReactElement => {
  const { theme } = useUi();
  const parts = series.filter((one) => groupValue(row, one.series.key) > 0);
  return (
    <View aria-hidden style={[styles.bar, compact ? styles.compactBar : null, parts.length === 0 ? { backgroundColor: theme.colors.border } : null]}>
      {parts.map((one) => {
        const isHatched = one.style === SeriesStyle.Hatched;
        const id = `${testID}-part-${one.series.key}`;
        return (
          <View key={one.series.key} style={[styles.part, { flexGrow: groupValue(row, one.series.key) }, isHatched ? [styles.hatched, { borderColor: one.color }] : { backgroundColor: one.color }]} testID={id}>
            {isHatched ? <StripedFill color={one.color} id={`${id}-stripes`} /> : null}
          </View>
        );
      })}
    </View>
  );
};

/** One row of `SplitBars`: its label, its bar, then a count per series and the row total. */
export const SplitBarRow = ({ row, series, totalLabel, formatValue, formatTotal, formatCount, compact, divided, testID }: SplitBarRowProps): React.ReactElement => {
  const { theme } = useUi();
  const { numeral } = useChartText();
  const { border, text, textSecondary } = theme.colors;
  const values = series.map((one) => ({ key: one.series.key, series: one.series, text: formatValue(groupValue(row, one.series.key)) }));
  const total = formatTotal(formatValue(series.reduce((sum, one) => sum + groupValue(row, one.series.key), 0)));
  const summary = `${row.label}: ${[...values.map((value) => `${value.series.label} ${value.text}`), `${totalLabel} ${total}`].join(', ')}`;
  const line = divided ? [styles.divided, { borderColor: border }] : null;
  const bar = <Bar compact={compact} row={row} series={series} testID={testID} />;
  if (compact) {
    return (
      <View aria-label={summary} role="listitem" style={[styles.compactRow, line]} testID={testID}>
        <View style={styles.head}>
          <Text style={[styles.label, { color: text }]}>{row.label}</Text>
          <Text style={[styles.label, { color: textSecondary }]} testID={`${testID}-total`}>{total}</Text>
        </View>
        {bar}
        <Text style={[styles.counts, { color: text }]} testID={`${testID}-counts`}>{values.map((value) => formatCount(value.text, value.series)).join(LEGEND_SEPARATOR)}</Text>
      </View>
    );
  }
  return (
    <View aria-label={summary} role="listitem" style={[styles.row, line]} testID={testID}>
      <Text style={[styles.label, styles.labelColumn, { color: text }]}>{row.label}</Text>
      <View style={styles.barBox}>{bar}</View>
      {values.map((value) => <Text key={value.key} style={[styles.figure, styles.count, numeral, { color: text }]} testID={`${testID}-${value.key}`}>{value.text}</Text>)}
      <Text style={[styles.figure, styles.total, numeral, { color: text }]} testID={`${testID}-total`}>{total}</Text>
    </View>
  );
};
