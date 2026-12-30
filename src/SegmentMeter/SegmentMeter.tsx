import React from 'react';

import { StyleSheet, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { PERCENT_SCALE } from '../internal/labelConstants';
import { SegmentBlock } from './components/SegmentBlock';
import { PRIMARY_SHADE, SEGMENT_GAP } from './constants';
import type { MeterSegment } from './types';

const styles = StyleSheet.create({
  root: { flexDirection: 'row', gap: SEGMENT_GAP, minWidth: 0, width: '100%' },
});

const weightOf = ({ weight = 1 }: MeterSegment): number => Math.max(0, weight);

export interface SegmentMeterProps {
  segments: readonly MeterSegment[];
  label: string;
  color?: string;
  testID?: string;
}

/** A row of open, striped, part filled or solid segments that fills its container, read out as one label. */
export const SegmentMeter = ({ segments, label, color, testID = 'segment-meter' }: SegmentMeterProps): React.ReactElement | null => {
  const { theme } = useUi();
  if (segments.length === 0) return null;
  const totalWeight = segments.reduce((sum, segment) => sum + weightOf(segment), 0);
  const hasLabelRow = segments.some((segment) => segment.label !== undefined && segment.label !== '');
  return (
    <View aria-label={label} role="img" style={styles.root} testID={testID}>
      {segments.map((segment) => (
        <SegmentBlock
          color={color ?? theme.palette.primary[PRIMARY_SHADE]}
          grow={totalWeight > 0 ? (weightOf(segment) / totalWeight) * PERCENT_SCALE : 1}
          hasLabelRow={hasLabelRow}
          key={segment.key}
          labelColor={theme.colors.textSecondary}
          segment={segment}
          testID={testID}
        />
      ))}
    </View>
  );
};
