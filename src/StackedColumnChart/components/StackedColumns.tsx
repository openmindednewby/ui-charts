import React from 'react';

import { StyleSheet, Text, View } from 'react-native';

import { FULL_PERCENT, GROUP_PLOT_HEIGHT, GROUPED_FONT_SIZE, GROUPS_GAP, MIN_BAR_WIDTH, OUTLINE_WIDTH } from '../../GroupedColumnChart/constants';
import { SeriesStyle } from '../../GroupedColumnChart/SeriesStyle';
import type { ColumnGroup, ResolvedSeries } from '../../GroupedColumnChart/types';
import { groupValue } from '../../GroupedColumnChart/utils/groupedScale';
import { StripedFill } from '../../StackedBar/StripedFill';
import { stackedTotal } from '../utils/stackedScale';

const styles = StyleSheet.create({
  column: { flex: 1, flexDirection: 'column-reverse', minWidth: MIN_BAR_WIDTH },
  label: { flex: 1, fontSize: GROUPED_FONT_SIZE, minWidth: 0, textAlign: 'center' },
  labels: { flexDirection: 'row', gap: GROUPS_GAP },
  outlined: { borderWidth: OUTLINE_WIDTH },
  plot: { alignItems: 'flex-end', flexDirection: 'row', gap: GROUPS_GAP, height: GROUP_PLOT_HEIGHT },
  segment: { overflow: 'hidden' },
});

export interface StackedColumnsProps {
  groups: readonly ColumnGroup[];
  series: readonly ResolvedSeries[];
  top: number;
  labelColor: string;
  testID: string;
}

const percentOf = (value: number, whole: number): `${number}%` =>
  `${whole > 0 ? Math.min(FULL_PERCENT, Math.round((value / whole) * FULL_PERCENT)) : 0}%`;

const paintOf = (one: ResolvedSeries): object => (one.style === SeriesStyle.Filled ? { backgroundColor: one.color } : [styles.outlined, { borderColor: one.color }]);

/** One column per group with its series stacked bottom up (filled, outlined or hatched), with the group labels below. */
export const StackedColumns = ({ groups, series, top, labelColor, testID }: StackedColumnsProps): React.ReactElement => (
  <View>
    <View role="list" style={styles.plot}>
      {groups.map((group) => {
        const total = stackedTotal(group, series.map((one) => one.series));
        return (
          <View key={group.key} role="listitem" style={[styles.column, { height: percentOf(total, top) }]} testID={`${testID}-column-${group.key}`}>
            {series.map((one) => {
              const value = groupValue(group, one.series.key);
              if (value === 0) return null;
              const id = `${testID}-segment-${group.key}-${one.series.key}`;
              return (
                <View key={one.series.key} style={[styles.segment, { height: percentOf(value, total) }, paintOf(one)]} testID={id}>
                  {one.style === SeriesStyle.Hatched ? <StripedFill color={one.color} id={`${id}-stripes`} /> : null}
                </View>
              );
            })}
          </View>
        );
      })}
    </View>
    <View style={styles.labels}>
      {groups.map((group) => (
        <Text key={group.key} numberOfLines={1} style={[styles.label, { color: labelColor }]}>
          {group.label}
        </Text>
      ))}
    </View>
  </View>
);
