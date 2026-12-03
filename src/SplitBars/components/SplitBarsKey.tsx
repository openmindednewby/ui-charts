import React from 'react';

import { StyleSheet, Text, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { SWATCH_RADIUS, SWATCH_SIZE } from '../../Donut/constants';
import type { ResolvedSeries } from '../../GroupedColumnChart/types';
import { SeriesSwatch } from '../../internal/SeriesSwatch';
import { COLUMN_GAP, COUNT_COLUMN_WIDTH, LABEL_COLUMN_WIDTH, TOTAL_COLUMN_WIDTH } from '../constants';

const FONT_SIZE = 12;
const MARKER_GAP = 6;
const KEY_COLUMN_GAP = 14;
const KEY_ROW_GAP = 2;
const HEAD_HEIGHT = 24;

const styles = StyleSheet.create({
  column: { justifyContent: 'flex-end', width: COUNT_COLUMN_WIDTH },
  compact: { columnGap: KEY_COLUMN_GAP, flexDirection: 'row', flexWrap: 'wrap', rowGap: KEY_ROW_GAP },
  entry: { alignItems: 'center', columnGap: MARKER_GAP, flexDirection: 'row' },
  head: { alignItems: 'center', columnGap: COLUMN_GAP, flexDirection: 'row', minHeight: HEAD_HEIGHT },
  labelColumn: { width: LABEL_COLUMN_WIDTH },
  spacer: { flexBasis: 0, flexGrow: 1 },
  text: { fontSize: FONT_SIZE },
  total: { textAlign: 'right', width: TOTAL_COLUMN_WIDTH },
});

export interface SplitBarsKeyProps {
  series: readonly ResolvedSeries[];
  totalLabel: string;
  compact: boolean;
  testID: string;
}

/** The one key of `SplitBars`: column headers over the counts, or a wrapping row when compact. */
export const SplitBarsKey = ({ series, totalLabel, compact, testID }: SplitBarsKeyProps): React.ReactElement => {
  const { theme } = useUi();
  const color = { color: theme.colors.textSecondary };
  const entries = series.map((one) => (
    <View key={one.series.key} style={[styles.entry, compact ? null : styles.column]}>
      <SeriesSwatch color={one.color} size={SWATCH_SIZE} squareRadius={SWATCH_RADIUS} style={one.style} testID={`${testID}-key-${one.series.key}`} />
      <Text style={[styles.text, color]}>{one.series.label}</Text>
    </View>
  ));
  if (compact) return <View style={styles.compact}>{entries}</View>;
  return (
    <View style={styles.head}>
      <View style={styles.labelColumn} />
      <View style={styles.spacer} />
      {entries}
      <Text style={[styles.text, styles.total, color]}>{totalLabel}</Text>
    </View>
  );
};
