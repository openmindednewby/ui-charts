import React from 'react';

import { UiProvider, type UiTheme } from '@dloizides/ui-feedback';

import { CompactStrip } from '../CompactStrip';
import type { ColumnGroup } from '../GroupedColumnChart';

const SAMPLE = [4, 7, 2, 9, 5, 0, 3, 8, 6, 11];
const LAST = SAMPLE.length - 1;
const GROUPS: ColumnGroup[] = SAMPLE.map((done, index) => ({
  key: `d${index}`,
  label: index === 0 || index === LAST ? `Day ${index + 1}` : '',
  rowLabel: `Day ${index + 1}`,
  values: { done, open: index % 3 },
}));

export interface CompactStripShowcaseProps {
  theme: UiTheme;
}

/** Showcase story: ten days with only the edge days on the axis; the table names every day, and the switch fills under the pointer. */
export const CompactStripShowcase = ({ theme }: CompactStripShowcaseProps): React.ReactElement => (
  <UiProvider t={(key) => key} theme={theme}>
    <CompactStrip
      emptyText="showcase.compactStrip.empty"
      groups={GROUPS}
      heading="showcase.compactStrip.heading"
      label="showcase.compactStrip.label"
      series={[{ key: 'done', label: 'Done' }, { key: 'open', label: 'Open' }]}
      testID="compact-strip-showcase"
      toggle={{ hint: 'showcase.compactStrip.hint', hoverColor: theme.colors.background, showChart: 'showcase.compactStrip.showChart', showTable: 'showcase.compactStrip.showTable' }}
    />
  </UiProvider>
);
