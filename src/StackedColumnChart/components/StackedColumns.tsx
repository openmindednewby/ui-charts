import React from 'react';

import { StyleSheet, Text, View } from 'react-native';
import type { TextStyle, ViewStyle } from 'react-native';

import { ColumnTextAnchor } from '../../BarChart/ColumnTextAnchor';
import { axisTickAnchor } from '../../BarChart/utils/columnAxis';

import { FULL_PERCENT, GROUP_PLOT_HEIGHT, GROUPED_FONT_SIZE, GROUPS_GAP, MIN_BAR_WIDTH, OUTLINE_WIDTH } from '../../GroupedColumnChart/constants';
import { SeriesStyle } from '../../GroupedColumnChart/SeriesStyle';
import type { ColumnGroup, ResolvedSeries } from '../../GroupedColumnChart/types';
import { groupValue } from '../../GroupedColumnChart/utils/groupedScale';
import { StripedFill } from '../../StackedBar/StripedFill';
import { stackedTotal } from '../utils/stackedScale';

const styles = StyleSheet.create({
  column: { flex: 1, flexDirection: 'column-reverse', minWidth: MIN_BAR_WIDTH },
  edgeLabel: { flexShrink: 0 },
  label: { fontSize: GROUPED_FONT_SIZE },
  labelCell: { flex: 1, minWidth: 0 },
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

const CELL_ALIGN: Record<ColumnTextAnchor, ViewStyle['alignItems']> = {
  [ColumnTextAnchor.Start]: 'flex-start',
  [ColumnTextAnchor.Center]: 'stretch',
  [ColumnTextAnchor.End]: 'flex-end',
};

const TEXT_ALIGN: Record<ColumnTextAnchor, TextStyle['textAlign']> = {
  [ColumnTextAnchor.Start]: 'left',
  [ColumnTextAnchor.Center]: 'center',
  [ColumnTextAnchor.End]: 'right',
};

const percentOf = (value: number, whole: number): `${number}%` =>
  `${whole > 0 ? Math.min(FULL_PERCENT, Math.round((value / whole) * FULL_PERCENT)) : 0}%`;

const paintOf = (one: ResolvedSeries): object => (one.style === SeriesStyle.Filled ? { backgroundColor: one.color } : [styles.outlined, { borderColor: one.color }]);

/** One column per group with its series stacked bottom up (filled, outlined or hatched), with the group labels below; the first and last label take a box as wide as their text, anchored at the plot edge. */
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
      {groups.map((group, index) => {
        const anchor = axisTickAnchor(index, groups.length);
        return (
          <View key={group.key} style={[styles.labelCell, { alignItems: CELL_ALIGN[anchor] }]} testID={`${testID}-label-cell-${group.key}`}>
            <Text
              numberOfLines={1}
              style={[styles.label, anchor === ColumnTextAnchor.Center ? null : styles.edgeLabel, { color: labelColor, textAlign: TEXT_ALIGN[anchor] }]}
              testID={`${testID}-label-${group.key}`}
            >
              {group.label}
            </Text>
          </View>
        );
      })}
    </View>
  </View>
);
