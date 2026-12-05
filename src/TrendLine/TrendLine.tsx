import React, { useMemo, useState } from 'react';

import { StyleSheet, Text, View } from 'react-native';
import type { LayoutChangeEvent } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { defaultFormatValue } from '../internal/labels';
import { TrendPlot, VALUE_LABEL_SPACE } from './components/TrendPlot';
import type { TrendPoint } from './types';
import { trendGeometry } from './utils/trendGeometry';

const DEFAULT_HEIGHT = 80;
const DEFAULT_WIDTH = 280;
const INSET = 6;
const AXIS_FONT = 12;
const FACT_FONT = 13;
const ROW_GAP = 4;
const FACT_GAP = 16;

const styles = StyleSheet.create({
  axis: { columnGap: ROW_GAP, flexDirection: 'row', justifyContent: 'space-between', marginTop: ROW_GAP },
  axisText: { flexShrink: 1, fontSize: AXIS_FONT },
  axisEnd: { textAlign: 'right' },
  facts: { columnGap: FACT_GAP, flexDirection: 'row', flexWrap: 'wrap', marginTop: ROW_GAP, rowGap: ROW_GAP },
  factText: { flexShrink: 1, fontSize: FACT_FONT, fontWeight: '600' },
  empty: { fontSize: FACT_FONT },
});

export interface TrendLineProps {
  points: readonly TrendPoint[];
  label: string;
  emptyText: string;
  peakText?: (point: TrendPoint) => string;
  lastText?: (point: TrendPoint) => string;
  formatValue?: (value: number) => string;
  height?: number;
  color?: string;
  testID?: string;
}

/** A line over time with a filled area, optional peak and last-point markers with their facts, and first/last axis labels. */
export const TrendLine = ({ points, label, emptyText, peakText, lastText, formatValue = defaultFormatValue, height = DEFAULT_HEIGHT, color, testID = 'trend-line' }: TrendLineProps): React.ReactElement => {
  const { theme } = useUi();
  const [width, setWidth] = useState(DEFAULT_WIDTH);
  const values = useMemo(() => points.map((p) => p.value), [points]);
  const top = points.some((p) => p.showValue === true) ? Math.max(INSET, VALUE_LABEL_SPACE) : INSET;
  const geometry = useMemo(() => trendGeometry(values, { width, height, inset: INSET, top }), [values, width, height, top]);
  const first = points[0];
  const last = points[points.length - 1];
  if (first === undefined || last === undefined) {
    return <Text style={[styles.empty, { color: theme.colors.textSecondary }]} testID={`${testID}-empty`}>{emptyText}</Text>;
  }
  const peak = points[geometry.peakIndex] ?? first;
  const facts = [peakText?.(peak), lastText?.(last)].filter((f): f is string => f !== undefined && f !== '');
  const onLayout = (event: LayoutChangeEvent): void => {
    const next = Math.round(event.nativeEvent.layout.width);
    if (next > 0 && next !== width) setWidth(next);
  };
  const muted = { color: theme.colors.textSecondary };
  return (
    <View testID={testID}>
      <View aria-label={[label, ...facts].join('. ')} onLayout={onLayout} role="img" style={{ height }} testID={`${testID}-plot`}>
        <TrendPlot color={color ?? theme.palette.primary['500'] ?? theme.colors.text} formatValue={formatValue} geometry={geometry} height={height} ink={theme.colors.text} markLast={lastText !== undefined} markPeak={peakText !== undefined} points={points} surface={theme.colors.surface} testID={testID} width={width} />
      </View>
      <View style={styles.axis}>
        <Text style={[styles.axisText, muted]} testID={`${testID}-axis-start`}>{first.label}</Text>
        {points.length > 1 ? <Text style={[styles.axisText, styles.axisEnd, muted]} testID={`${testID}-axis-end`}>{last.label}</Text> : null}
      </View>
      {facts.length > 0 ? (
        <View style={styles.facts}>
          {facts.map((fact, index) => <Text key={fact} style={[styles.factText, { color: theme.colors.text }]} testID={`${testID}-fact-${index}`}>{fact}</Text>)}
        </View>
      ) : null}
    </View>
  );
};
