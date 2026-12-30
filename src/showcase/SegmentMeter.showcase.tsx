import React from 'react';

import { View } from 'react-native';

import { UiProvider, type UiTheme } from '@dloizides/ui-feedback';

import { SegmentFill, SegmentMeter } from '../SegmentMeter';
import type { MeterSegment } from '../SegmentMeter';

const STORY_GAP = 24;
const PART_SHARE = 0.4;
const DOUBLE_WEIGHT = 2;
const MOST_SEGMENTS = 24;
const SOLID_UNTIL = 10;

const FOUR_FILLS: MeterSegment[] = [
  { fill: SegmentFill.Solid, key: 'solid', label: 'Solid' },
  { fill: SegmentFill.Part, key: 'part', label: 'Part', share: PART_SHARE },
  { fill: SegmentFill.Striped, key: 'striped', label: 'Striped' },
  { fill: SegmentFill.Open, key: 'open', label: 'Open' },
];
const WITH_DOUBLE: MeterSegment[] = [...'NDJFMAMJJAS'].map((label, index) => ({
  fill: index === 0 ? SegmentFill.Striped : SegmentFill.Open,
  key: `p${index}`,
  label,
  weight: index === 1 ? DOUBLE_WEIGHT : 1,
}));
const MOST: MeterSegment[] = Array.from({ length: MOST_SEGMENTS }, (_, index) => ({
  fill: index < SOLID_UNTIL ? SegmentFill.Solid : SegmentFill.Open,
  key: `s${index}`,
  label: String(index + 1),
}));

export interface SegmentMeterShowcaseProps {
  theme: UiTheme;
}

/** Showcase story: the four fills, a row with one double-width segment, and 24 segments that drop the labels with no room. */
export const SegmentMeterShowcase = ({ theme }: SegmentMeterShowcaseProps): React.ReactElement => (
  <UiProvider t={(key) => key} theme={theme}>
    <View style={{ gap: STORY_GAP }}>
      <SegmentMeter label="showcase.segmentMeter.fills" segments={FOUR_FILLS} testID="segment-meter-fills" />
      <SegmentMeter label="showcase.segmentMeter.double" segments={WITH_DOUBLE} testID="segment-meter-double" />
      <SegmentMeter label="showcase.segmentMeter.most" segments={MOST} testID="segment-meter-most" />
    </View>
  </UiProvider>
);
