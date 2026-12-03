import React from 'react';

import { StyleSheet, View } from 'react-native';

import { LegendMarker, markerRadius, useChartText } from '../ChartText';
import { SeriesStyle } from '../GroupedColumnChart/SeriesStyle';
import { StripedFill } from '../StackedBar/StripedFill';

const styles = StyleSheet.create({
  swatch: { borderWidth: 1, overflow: 'hidden' },
});

export interface SeriesSwatchProps {
  color: string;
  style: SeriesStyle;
  size: number;
  squareRadius: number;
  testID: string;
}

/** A key marker drawn like its series: filled, outlined or hatched, in the marker shape in scope. */
export const SeriesSwatch = ({ color, style, size, squareRadius, testID }: SeriesSwatchProps): React.ReactElement | null => {
  const { legendMarker } = useChartText();
  if (legendMarker === LegendMarker.None) return null;
  return (
    <View
      style={[styles.swatch, { borderColor: color, borderRadius: markerRadius(legendMarker, size, squareRadius), height: size, width: size }, style === SeriesStyle.Filled ? { backgroundColor: color } : null]}
      testID={testID}
    >
      {style === SeriesStyle.Hatched ? <StripedFill color={color} id={`${testID}-stripes`} /> : null}
    </View>
  );
};
