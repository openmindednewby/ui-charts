import React from 'react';

import { StyleSheet, View } from 'react-native';

import { UiProvider, type UiTheme } from '@dloizides/ui-feedback';

import { ChartCard } from '../ChartCard';
import { ChartSkeleton } from '../ChartSkeleton';

const ROW_GAP = 12;
const CHART_HEIGHT = 286;
const RING_HEIGHT = 360;
const RING_PLOT = 280;

const styles = StyleSheet.create({
  card: { flexBasis: 0, flexGrow: 1, minWidth: 0 },
  row: { flexDirection: 'row', gap: ROW_GAP },
  stack: { gap: ROW_GAP },
});

export interface ChartSkeletonShowcaseProps {
  theme: UiTheme;
}

/** Showcase story: two loading charts side by side in a row (each keeps half the row) and one full-width loading chart. */
export const ChartSkeletonShowcase = ({ theme }: ChartSkeletonShowcaseProps): React.ReactElement => (
  <UiProvider t={(key) => key} theme={theme}>
    <View style={styles.stack} testID="chart-skeleton-showcase">
      <View style={styles.row}>
        <ChartCard style={styles.card} testID="chart-skeleton-showcase-ring-a">
          <ChartSkeleton minHeight={RING_HEIGHT} plotHeight={RING_PLOT} testID="chart-skeleton-showcase-a" />
        </ChartCard>
        <ChartCard style={styles.card} testID="chart-skeleton-showcase-ring-b">
          <ChartSkeleton minHeight={RING_HEIGHT} plotHeight={RING_PLOT} testID="chart-skeleton-showcase-b" />
        </ChartCard>
      </View>
      <ChartCard>
        <ChartSkeleton minHeight={CHART_HEIGHT} testID="chart-skeleton-showcase-c" />
      </ChartCard>
    </View>
  </UiProvider>
);
