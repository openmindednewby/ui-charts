import { act } from 'react';

import { createRoot } from 'react-dom/client';

import { UiProvider } from '@dloizides/ui-feedback';
import type { UiTheme } from '@dloizides/ui-feedback';

import { SeriesStyle } from '../GroupedColumnChart/SeriesStyle';
import type { ColumnGroup, ColumnSeries } from '../GroupedColumnChart/types';
import { StackedColumnChart } from './StackedColumnChart';

const theme: UiTheme = {
  colors: { background: 'white', border: 'silver', surface: 'white', surfaceElevated: 'white', text: 'black', textSecondary: 'gray' },
  palette: { primary: { '500': 'navy' } },
  semantic: { error: { '500': 'red' } },
};
const series: ColumnSeries[] = [
  { color: 'teal', key: 'pass', label: 'Pass' },
  { color: 'olive', key: 'review', label: 'Review' },
  { color: 'maroon', key: 'fail', label: 'Fail', style: SeriesStyle.Hatched },
];
const groups: ColumnGroup[] = [
  { key: 'd1', label: '1', values: { fail: 10, pass: 20, review: 10 } },
  { key: 'd2', label: '2', values: { pass: 20 } },
];

function render(groupList: readonly ColumnGroup[] = groups): HTMLElement {
  const container = document.createElement('div');
  document.body.appendChild(container);
  act(() => {
    createRoot(container).render(
      <UiProvider t={(key) => key} theme={theme}>
        <StackedColumnChart emptyText="Nothing yet" groups={groupList} label="Per day" series={series} testID="s" />
      </UiProvider>
    );
  });
  return container;
}

const byId = (container: HTMLElement, id: string): HTMLElement | null => container.querySelector<HTMLElement>(`[data-testid="${id}"]`);

describe('StackedColumnChart', () => {
  it('with the tallest day summing to the top, sizes that column at full height and each segment by its share of the column', () => {
    const container = render();

    const heights = ['s-column-d1', 's-segment-d1-pass', 's-segment-d1-fail', 's-column-d2', 's-segment-d2-pass'].map((id) => byId(container, id)?.style.height);

    expect(heights).toEqual(['100%', '50%', '25%', '50%', '100%']);
  });

  it('with a missing series value in a day, draws no segment for it', () => {
    const container = render();

    const segment = byId(container, 's-segment-d2-review');

    expect(segment).toBeNull();
  });

  it('with a hatched series, draws its segment and its legend swatch with a striped fill', () => {
    const container = render();

    const striped = [byId(container, 's-segment-d1-fail-stripes'), byId(container, 's-swatch-fail-stripes')].map((node) => node !== null);

    expect(striped).toEqual([true, true]);
  });

  it('with three series, shows each legend total summed over the days', () => {
    const container = render();

    const texts = ['pass', 'review', 'fail'].map((key) => byId(container, `s-legend-${key}`)?.textContent);

    expect(texts).toEqual(['Pass 40', 'Review 10', 'Fail 10']);
  });

  it('with day labels wider than their columns, gives the first and last label a box as wide as its text anchored at the plot edge', () => {
    const days: ColumnGroup[] = ['11-04', '11-05', '12-03'].map((label) => ({ key: label, label, values: { pass: 1 } }));
    const container = render(days);

    const sizing = ['11-04', '11-05', '12-03'].map((key) => {
      const text = byId(container, `s-label-${key}`);
      const cell = byId(container, `s-label-cell-${key}`);
      return [cell === null ? '' : getComputedStyle(cell).alignItems, text === null ? '' : getComputedStyle(text).flexShrink, text === null ? '' : getComputedStyle(text).textAlign];
    });

    expect(sizing).toEqual([
      ['flex-start', '0', 'left'],
      ['stretch', '', 'center'],
      ['flex-end', '0', 'right'],
    ]);
  });

  it('with no groups, shows the empty text', () => {
    const container = render([]);

    const empty = byId(container, 's-empty')?.textContent;

    expect(empty).toBe('Nothing yet');
  });
});
