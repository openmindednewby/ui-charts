import React, { useMemo } from 'react';

import { StyleSheet, Text, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { DonutCentre } from '../Donut/components/DonutCentre';
import { DonutRing } from '../Donut/components/DonutRing';
import { RING_SIZE, RING_STROKE, SWATCH_RADIUS, SWATCH_SIZE } from '../Donut/constants';
import { categoricalPalette } from '../Donut/utils/categoricalPalette';
import type { CategoricalTheme } from '../Donut/utils/categoricalPalette';
import { SeriesStyle } from '../GroupedColumnChart/SeriesStyle';
import { defaultFormatValue, donutSummary, legendParts, percentLabel } from '../internal/labels';
import { segmentColor } from '../internal/segmentColor';
import { toDonutSegments } from '../internal/segments';
import { SeriesSwatch } from '../internal/SeriesSwatch';
import type { DonutSegment, DonutValueFormatter } from '../internal/types';
import { KeyRow } from './components/KeyRow';
import type { RingFact, RingKeyDatum } from './types';

const COMPACT_RING_SIZE = 104;
const GAP = 20;
const COMPACT_GAP = 12;
const EMPTY_FONT_SIZE = 13;

const styles = StyleSheet.create({
  compact: { columnGap: COMPACT_GAP },
  dial: { alignSelf: 'center' },
  empty: { fontSize: EMPTY_FONT_SIZE },
  centredKey: { alignSelf: 'center' },
  key: { flexBasis: 0, flexGrow: 1, minWidth: 0 },
  root: { columnGap: GAP, flexDirection: 'row' },
});

export interface RingWithKeyProps {
  segments: readonly RingKeyDatum[];
  label: string;
  emptyText: string;
  centreValue: string;
  centreCaption?: string;
  /** Centre value line height in px. Default: the platform line height. */
  centreValueLineHeight?: number;
  facts?: readonly RingFact[];
  formatValue?: DonutValueFormatter;
  palette?: readonly string[];
  formatShare?: (fraction: number) => string;
  compact?: boolean;
  showKey?: boolean;
  size?: number;
  testID?: string;
}

/** A ring with its total inside and one key beside it, then optional fact rows. */
export const RingWithKey = ({
  segments,
  label,
  emptyText,
  centreValue,
  centreCaption,
  centreValueLineHeight,
  facts = [],
  formatValue = defaultFormatValue,
  palette,
  formatShare = percentLabel,
  compact = false,
  showKey = true,
  size: ringSize,
  testID = 'ring-with-key',
}: RingWithKeyProps): React.ReactElement => {
  const { theme } = useUi();
  const placed = useMemo(() => toDonutSegments(segments), [segments]);
  const fallback = palette ?? categoricalPalette(theme as CategoricalTheme);
  const colorOf = (segment: DonutSegment<RingKeyDatum>): string => segmentColor(segment.datum, segment.index, fallback);
  const size = ringSize ?? (compact ? COMPACT_RING_SIZE : RING_SIZE);
  const isSmall = size < RING_SIZE;
  const isDense = size < COMPACT_RING_SIZE;
  const inset = isSmall ? Math.ceil((size * RING_STROKE) / RING_SIZE) + 1 : undefined;
  const isEmpty = placed.length === 0;
  return (
    <View style={[styles.root, compact || isDense ? styles.compact : null]} testID={testID}>
      {isEmpty ? (
        <Text style={[styles.empty, { color: theme.colors.textSecondary }]} testID={`${testID}-empty`}>{emptyText}</Text>
      ) : (
        <View aria-label={donutSummary(label, placed, formatValue)} role="figure" style={[styles.dial, { height: size, width: size }]}>
          <DonutRing colors={placed.map(colorOf)} segments={placed} size={size} trackColor={theme.colors.border} />
          <DonutCentre caption={centreCaption} captionColor={theme.colors.textSecondary} compact={isSmall} inset={inset} testID={testID} value={centreValue} valueColor={theme.colors.text} valueLineHeight={centreValueLineHeight} />
        </View>
      )}
      {showKey ? (
      <View role="list" style={[styles.key, ringSize === undefined ? null : styles.centredKey]} testID={`${testID}-legend`}>
        {placed.map((segment, index) => {
          const { datum } = segment;
          const { value } = legendParts(segment, formatValue);
          const id = `${testID}-legend-${datum.key}`;
          const marker = <SeriesSwatch color={colorOf(segment)} size={SWATCH_SIZE} squareRadius={SWATCH_RADIUS} style={datum.striped === true ? SeriesStyle.Hatched : SeriesStyle.Filled} testID={`${id}-marker`} />;
          return <KeyRow compact={compact} dense={isDense} divided={index > 0} key={datum.key} label={datum.label} marker={marker} muted={datum.value <= 0} note={datum.note} share={formatShare(segment.fraction)} testID={id} value={value} />;
        })}
        {facts.map((fact, index) => (
          <KeyRow compact={compact} dense={isDense} divided={index > 0 || !isEmpty} key={fact.key} label={fact.label} muted share={fact.share} testID={`${testID}-fact-${fact.key}`} value={fact.value} />
        ))}
      </View>
      ) : null}
    </View>
  );
};
