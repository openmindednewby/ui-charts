import React from 'react';

import { UiProvider, type UiTheme } from '@dloizides/ui-feedback';

import { TrendLine } from '../TrendLine';
import type { TrendPoint } from '../TrendLine';

const SAMPLE = [12, 18, 9, 30, 22, 14, 40, 25, 61, 33, 20, 48, 70, 26, 19, 95, 41, 37, 120, 58, 44, 160, 72, 51, 210, 355, 140, 66, 30, 14];
const PEAK = SAMPLE.indexOf(Math.max(...SAMPLE));
const POINTS: TrendPoint[] = SAMPLE.map((value, index) => ({ key: `d${index}`, label: `Day ${index + 1}`, value, showValue: index === PEAK }));

export interface TrendLineShowcaseProps {
  theme: UiTheme;
}

/** Showcase story: 30 daily values with the peak and last markers, their facts and a labelled peak point. */
export const TrendLineShowcase = ({ theme }: TrendLineShowcaseProps): React.ReactElement => (
  <UiProvider t={(key) => key} theme={theme}>
    <TrendLine emptyText="showcase.trendLine.empty" label="showcase.trendLine.label" lastText={(p) => `Today ${p.value}`} peakText={(p) => `Peak ${p.value} on ${p.label}`} points={POINTS} testID="trend-line-showcase" />
  </UiProvider>
);
