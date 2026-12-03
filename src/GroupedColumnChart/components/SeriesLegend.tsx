import React from 'react';

import { StyleSheet, Text, View } from 'react-native';

import { GROUPED_FONT_SIZE, LEGEND_COLUMN_GAP, LEGEND_KEY_GAP, LEGEND_ROW_GAP, SWATCH_SIZE } from '../constants';
import type { ResolvedSeries, SeriesLegendText } from '../types';
import { SeriesSwatch } from '../../internal/SeriesSwatch';

const styles = StyleSheet.create({
  key: { alignItems: 'center', flexDirection: 'row', gap: LEGEND_KEY_GAP, maxWidth: '100%' },
  legend: { columnGap: LEGEND_COLUMN_GAP, flexDirection: 'row', flexWrap: 'wrap', rowGap: LEGEND_ROW_GAP },
  text: { flexShrink: 1, fontSize: GROUPED_FONT_SIZE },
});

export interface SeriesLegendProps {
  series: readonly ResolvedSeries[];
  legendText: SeriesLegendText;
  textColor: string;
  testID: string;
}

/** One key per series: a filled, outlined or hatched swatch and the series label with its total. */
export const SeriesLegend = ({ series, legendText, textColor, testID }: SeriesLegendProps): React.ReactElement => (
  <View role="list" style={styles.legend} testID={`${testID}-legend`}>
    {series.map((one) => (
      <View key={one.series.key} role="listitem" style={styles.key}>
        <SeriesSwatch color={one.color} size={SWATCH_SIZE} squareRadius={0} style={one.style} testID={`${testID}-swatch-${one.series.key}`} />
        <Text style={[styles.text, { color: textColor }]} testID={`${testID}-legend-${one.series.key}`}>
          {legendText(one.series, one.totalText)}
        </Text>
      </View>
    ))}
  </View>
);
