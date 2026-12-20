import React from 'react';

import { View } from 'react-native';

import { UiProvider, type UiTheme } from '@dloizides/ui-feedback';

import { RingWithKey } from '../RingWithKey';

const SEGMENTS = [
  { key: 'clear', label: 'Clear', value: 42 },
  { key: 'review', label: 'Review', value: 9 },
  { key: 'hit', label: 'Hit', value: 3 },
];
const TALL_VALUE_LINE_HEIGHT = 37;

export interface DonutCentreLineHeightShowcaseProps {
  theme: UiTheme;
}

/** Showcase story: the same ring with the default centre value line height and with a 37 px line height. */
export const DonutCentreLineHeightShowcase = ({ theme }: DonutCentreLineHeightShowcaseProps): React.ReactElement => (
  <UiProvider t={(key) => key} theme={theme}>
    <View>
      <RingWithKey centreCaption="showcase.donutCentre.caption" centreValue="54" emptyText="showcase.donutCentre.empty" label="showcase.donutCentre.default" segments={SEGMENTS} testID="donut-centre-default" />
      <RingWithKey centreCaption="showcase.donutCentre.caption" centreValue="54" centreValueLineHeight={TALL_VALUE_LINE_HEIGHT} emptyText="showcase.donutCentre.empty" label="showcase.donutCentre.tall" segments={SEGMENTS} testID="donut-centre-tall" />
    </View>
  </UiProvider>
);
