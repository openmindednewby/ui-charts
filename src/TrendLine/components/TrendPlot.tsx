import React from 'react';

import { Circle, Path, Svg, Text as SvgText } from 'react-native-svg';

import type { TrendGeometry, TrendPoint } from '../types';

const STROKE = 2;
const AREA_OPACITY = 0.12;
const DOT_RADIUS = 3.5;
const VALUE_FONT = 11;
const VALUE_LIFT = 7;

export const VALUE_LABEL_SPACE = VALUE_FONT + VALUE_LIFT;

export interface TrendPlotProps {
  points: readonly TrendPoint[];
  geometry: TrendGeometry;
  width: number;
  height: number;
  color: string;
  surface: string;
  ink: string;
  markPeak: boolean;
  markLast: boolean;
  formatValue: (value: number) => string;
  testID: string;
}

const anchorFor = (index: number, count: number): 'start' | 'middle' | 'end' => {
  if (index === 0) return 'start';
  return index === count - 1 ? 'end' : 'middle';
};

/** The line, its soft area, the peak (filled dot) and last (hollow dot) markers, and value labels on chosen points. */
export const TrendPlot = ({ points, geometry, width, height, color, surface, ink, markPeak, markLast, formatValue, testID }: TrendPlotProps): React.ReactElement => {
  const peak = geometry.coords[geometry.peakIndex];
  const lastIndex = geometry.coords.length - 1;
  const last = geometry.coords[lastIndex];
  return (
    <Svg aria-hidden height={height} viewBox={`0 0 ${width} ${height}`} width={width}>
      <Path d={geometry.area} fill={color} fillOpacity={AREA_OPACITY} testID={`${testID}-area`} />
      <Path d={geometry.line} fill="none" stroke={color} strokeLinejoin="round" strokeWidth={STROKE} testID={`${testID}-line`} />
      {markPeak && peak !== undefined ? <Circle cx={peak.x} cy={peak.y} fill={color} r={DOT_RADIUS} testID={`${testID}-peak`} /> : null}
      {markLast && last !== undefined ? <Circle cx={last.x} cy={last.y} fill={surface} r={DOT_RADIUS} stroke={color} strokeWidth={STROKE} testID={`${testID}-last`} /> : null}
      {points.map((point, index) => {
        const at = geometry.coords[index];
        if (point.showValue !== true || at === undefined) return null;
        return (
          <SvgText fill={ink} fontSize={VALUE_FONT} key={point.key} testID={`${testID}-value-${point.key}`} textAnchor={anchorFor(index, points.length)} x={at.x} y={Math.max(VALUE_FONT, at.y - VALUE_LIFT)}>
            {formatValue(point.value)}
          </SvgText>
        );
      })}
    </Svg>
  );
};
