import React, { useState } from 'react';

import { StyleSheet, Text, View } from 'react-native';
import type { LayoutChangeEvent } from 'react-native';

import { PERCENT_SCALE } from '../../internal/labelConstants';
import { StripedFill } from '../../StackedBar/StripedFill';
import { BOX_BORDER, BOX_HEIGHT, BOX_RADIUS, DEFAULT_SHARE, LABEL_FONT_SIZE, LABEL_LINE_HEIGHT, SEGMENT_MIN_WIDTH } from '../constants';
import { SegmentFill } from '../SegmentFill';
import type { MeterSegment } from '../types';
import { labelFits } from '../utils/labelFits';

const styles = StyleSheet.create({
  box: { borderRadius: BOX_RADIUS, borderWidth: BOX_BORDER, height: BOX_HEIGHT, overflow: 'hidden' },
  fill: { height: '100%' },
  label: { fontSize: LABEL_FONT_SIZE, lineHeight: LABEL_LINE_HEIGHT, textAlign: 'center' },
  labelRow: { height: LABEL_LINE_HEIGHT },
  segment: { flexBasis: 0, minWidth: SEGMENT_MIN_WIDTH },
});

export interface SegmentBlockProps {
  segment: MeterSegment;
  grow: number;
  color: string;
  labelColor: string;
  hasLabelRow: boolean;
  testID: string;
}

function filledShare({ fill, share = DEFAULT_SHARE }: MeterSegment): number | undefined {
  if (fill === SegmentFill.Solid) return 1;
  return fill === SegmentFill.Part ? Math.min(1, Math.max(0, share)) : undefined;
}

/** One outlined segment with its fill, and its label once the measured width has room for it. */
export const SegmentBlock = ({ segment, grow, color, labelColor, hasLabelRow, testID }: SegmentBlockProps): React.ReactElement => {
  const [width, setWidth] = useState(0);
  const { key, fill, label = '' } = segment;
  const filled = filledShare(segment);
  const handleLayout = (event: LayoutChangeEvent): void => setWidth(event.nativeEvent.layout.width);
  return (
    <View aria-hidden onLayout={handleLayout} style={[styles.segment, { flexGrow: grow }]} testID={`${testID}-segment-${key}`}>
      <View style={[styles.box, { borderColor: color }]}>
        {filled === undefined ? null : <View style={[styles.fill, { backgroundColor: color, width: `${filled * PERCENT_SCALE}%` }]} testID={`${testID}-fill-${key}`} />}
        {fill === SegmentFill.Striped ? <StripedFill color={color} id={`${testID}-stripes-${key}`} /> : null}
      </View>
      {hasLabelRow ? (
        <View style={styles.labelRow}>
          {labelFits(label, width) ? <Text numberOfLines={1} style={[styles.label, { color: labelColor }]} testID={`${testID}-label-${key}`}>{label}</Text> : null}
        </View>
      ) : null}
    </View>
  );
};
