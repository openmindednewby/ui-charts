import React from 'react';

import { View } from 'react-native';

import { UiProvider, type UiTheme } from '@dloizides/ui-feedback';

import { HorizontalBarChart } from '../BarChart';

const DATA = [
  { key: 'low', label: 'Low', value: 31 },
  { key: 'medium', label: 'Medium', value: 12 },
  { key: 'high', label: 'High', value: 4 },
];
const TIGHT_LABEL_LINE_HEIGHT = 17;

export interface BarLabelLineHeightShowcaseProps {
  theme: UiTheme;
}

/** Showcase story: the same bars with the default row label line height with a 17 px line height, and with the value line at 17 px too. */
export const BarLabelLineHeightShowcase = ({ theme }: BarLabelLineHeightShowcaseProps): React.ReactElement => (
  <UiProvider t={(key) => key} theme={theme}>
    <View>
      <HorizontalBarChart data={DATA} emptyText="showcase.barLabel.empty" label="showcase.barLabel.default" testID="bar-label-default" />
      <HorizontalBarChart data={DATA} emptyText="showcase.barLabel.empty" label="showcase.barLabel.tight" labelLineHeight={TIGHT_LABEL_LINE_HEIGHT} testID="bar-label-tight" />
      <HorizontalBarChart showShare data={DATA} emptyText="showcase.barLabel.empty" label="showcase.barLabel.valueTight" labelLineHeight={TIGHT_LABEL_LINE_HEIGHT} testID="bar-value-tight" valueLineHeight={TIGHT_LABEL_LINE_HEIGHT} />
    </View>
  </UiProvider>
);
