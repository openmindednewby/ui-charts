import { act } from 'react';

import { createRoot } from 'react-dom/client';

import { UiProvider } from '@dloizides/ui-feedback';
import type { UiTheme } from '@dloizides/ui-feedback';

import { SeriesStyle } from '../GroupedColumnChart/SeriesStyle';
import { SplitBars } from './SplitBars';
import type { SplitBarsProps } from './SplitBars';

const theme: UiTheme = {
  colors: { background: 'white', border: 'silver', surface: 'white', surfaceElevated: 'white', text: 'black', textSecondary: 'gray' },
  palette: { primary: { '500': 'navy' } },
  semantic: { error: { '500': 'red' } },
};
const series = [
  { color: 'teal', key: 'ok', label: 'Ok' },
  { color: 'maroon', key: 'bad', label: 'Bad', style: SeriesStyle.Hatched },
];
const rows = [
  { key: 'one', label: 'One', values: { bad: 500, ok: 1500 } },
  { key: 'two', label: 'Two', values: { ok: 4 } },
  { key: 'none', label: 'None', values: {} },
];

function render(props: Partial<SplitBarsProps> = {}): HTMLElement {
  const container = document.createElement('div');
  document.body.appendChild(container);
  act(() => {
    createRoot(container).render(
      <UiProvider t={(key) => key} theme={theme}>
        <SplitBars emptyText="Nothing yet" formatValue={(value) => value.toLocaleString('en-US')} label="Split" rows={rows} series={series} testID="b" totalLabel="Items" {...props} />
      </UiProvider>
    );
  });
  return container;
}

const textOf = (container: HTMLElement, id: string): string | null | undefined => container.querySelector(`[data-testid="${id}"]`)?.textContent;

describe('SplitBars', () => {
  it('with rows, shows every count and the row total in columns', () => {
    const container = render();

    const cells = ['one', 'two', 'none'].map((key) => ['ok', 'bad', 'total'].map((cell) => textOf(container, `b-row-${key}-${cell}`)));

    expect(cells).toEqual([['1,500', '500', '2,000'], ['4', '0', '4'], ['0', '0', '0']]);
  });

  it('with compact, shows the counts of a row on one line under its bar', () => {
    const container = render({ compact: true, formatTotal: (total) => `${total} items` });

    const shown = [textOf(container, 'b-row-one-counts'), textOf(container, 'b-row-one-total')];

    expect(shown).toEqual(['1,500 ok · 500 bad', '2,000 items']);
  });

  it.each([true, false])('with a hatched series and compact %s, hatches its bar part and its key marker', (compact) => {
    const container = render({ compact });

    const hatched = ['b-row-one-part-bad-stripes', 'b-key-bad-stripes', 'b-row-one-part-ok-stripes'].map((id) => container.querySelector(`[data-testid="${id}"]`) !== null);

    expect(hatched).toEqual([true, true, false]);
  });

  it('with a space in a row key, fills the hatch from a pattern id without spaces', () => {
    const container = render({ rows: [{ key: 'face match', label: 'Face match', values: { bad: 1 } }] });

    const part = container.querySelector('[data-testid="b-row-face match-part-bad"]');
    const pattern = part?.querySelector('pattern')?.id;

    expect([pattern, part?.querySelector('rect')?.getAttribute('fill')]).toEqual(['b-row-face-match-part-bad-stripes', `url(#${pattern})`]);
  });

  it('with a zero value, draws no bar part for it', () => {
    const container = render();

    const part = container.querySelector('[data-testid="b-row-two-part-bad"]');

    expect(part).toBeNull();
  });

  it('with no rows, shows the empty text', () => {
    const container = render({ rows: [] });

    const empty = textOf(container, 'b-empty');

    expect(empty).toBe('Nothing yet');
  });
});
