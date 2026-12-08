import React from 'react';

import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { SkeletonLines, type SkeletonLine } from '@dloizides/ui-feedback';

const DEFAULT_PLOT_HEIGHT = 200;
const TITLE_HEIGHT = 20;
const CAPTION_HEIGHT = 16;
const PLOT_RADIUS = 8;

const styles = StyleSheet.create({
  fill: { alignSelf: 'stretch', flexBasis: 0, flexGrow: 1, minWidth: 0 },
  own: { minWidth: 0 },
});

export interface ChartSkeletonProps {
  minHeight?: number;
  plotHeight?: number;
  lines?: readonly SkeletonLine[];
  fill?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

/** The placeholder bars for a chart: a title, the plot and a caption. */
export function chartSkeletonLines(plotHeight: number): readonly SkeletonLine[] {
  return [{ height: TITLE_HEIGHT, width: '50%' }, { height: plotHeight, radius: PLOT_RADIUS }, { height: CAPTION_HEIGHT, width: '65%' }];
}

/** A chart while its data loads: holds the chart's cell (grows in a row, never width 0) and its loaded height, with shimmer bars. */
export const ChartSkeleton = ({ minHeight, plotHeight = DEFAULT_PLOT_HEIGHT, lines, fill = true, style, testID = 'chart-skeleton' }: ChartSkeletonProps): React.ReactElement => (
  <View style={[fill ? styles.fill : styles.own, minHeight === undefined ? null : { minHeight }, style]} testID={testID}>
    <SkeletonLines lines={lines ?? chartSkeletonLines(plotHeight)} testID={`${testID}-lines`} />
  </View>
);
