import { act } from 'react';

import { createRoot } from 'react-dom/client';

import { UiProvider } from '@dloizides/ui-feedback';
import type { UiTheme } from '@dloizides/ui-feedback';

import { RingWithKey } from './RingWithKey';
import type { RingWithKeyProps } from './RingWithKey';

const theme: UiTheme = {
  colors: { background: 'white', border: 'silver', surface: 'white', surfaceElevated: 'white', text: 'black', textSecondary: 'gray' },
  palette: { primary: { '500': 'navy' } },
  semantic: { error: { '500': 'red' } },
};
const segments = [
  { color: 'teal', key: 'ok', label: 'Ok', value: 1500 },
  { color: 'maroon', key: 'bad', label: 'Bad', striped: true, value: 500 },
  { color: 'olive', key: 'rest', label: 'Rest', note: 'Waiting 0', value: 0 },
];
const facts = [{ key: 'seen', label: 'Seen', share: '31.3%', value: '699' }, { key: 'day', label: 'Last day', value: '458' }];

function render(props: Partial<RingWithKeyProps> = {}): HTMLElement {
  const container = document.createElement('div');
  document.body.appendChild(container);
  act(() => {
    createRoot(container).render(
      <UiProvider t={(key) => key} theme={theme}>
        <RingWithKey centreCaption="items" centreValue="2,000" emptyText="Nothing yet" facts={facts} formatValue={(value) => value.toLocaleString('en-US')} label="Mix" segments={segments} testID="r" {...props} />
      </UiProvider>
    );
  });
  return container;
}

const textOf = (container: HTMLElement, id: string): string | null | undefined => container.querySelector(`[data-testid="${id}"]`)?.textContent;

describe('RingWithKey', () => {
  it('with segments, shows each count and share in its own column', () => {
    const container = render();

    const cells = ['ok', 'bad', 'rest'].map((key) => [textOf(container, `r-legend-${key}-count`), textOf(container, `r-legend-${key}-percent`)]);

    expect(cells).toEqual([['1,500', '75%'], ['500', '25%'], ['0', '0%']]);
  });

  it('with compact, shows each segment as one line', () => {
    const container = render({ compact: true });

    const line = textOf(container, 'r-legend-ok');

    expect(line).toBe('Ok · 1,500 · 75%');
  });

  it.each([true, false])('with a striped segment and compact %s, hatches only that marker', (compact) => {
    const container = render({ compact });

    const hatched = segments.map(({ key }) => container.querySelector(`[data-testid="r-legend-${key}-marker-stripes"]`) !== null);

    expect(hatched).toEqual([false, true, false]);
  });

  it.each([true, false])('with a segment note and compact %s, shows the note under its label', (compact) => {
    const container = render({ compact });

    const note = textOf(container, 'r-legend-rest-note');

    expect(note).toBe('Waiting 0');
  });

  it.each([
    [true, 'Seen · 699 · 31.3%', 'Last day · 458'],
    [false, 'Seen69931.3%', 'Last day458'],
  ])('with facts and compact %s, lists them after the segments', (compact, seen, day) => {
    const container = render({ compact });

    const shown = facts.map(({ key }) => textOf(container, `r-fact-${key}`));

    expect(shown).toEqual([seen, day]);
  });

  it('with a size and a share format, keeps the columns and shows the formatted share', () => {
    const container = render({ formatShare: (fraction) => `${(fraction * 100).toFixed(1)}%`, size: 88 });

    const shown = [textOf(container, 'r-legend-ok-percent'), container.querySelector('svg')?.getAttribute('width')];

    expect(shown).toEqual(['75.0%', '88']);
  });

  it('with only zero values, shows the empty text in place of the ring and keeps the facts', () => {
    const container = render({ segments: [{ color: 'teal', key: 'ok', label: 'Ok', value: 0 }] });

    const shown = ['r-empty', 'r-centre-value', 'r-fact-day'].map((id) => textOf(container, id));

    expect(shown).toEqual(['Nothing yet', undefined, 'Last day458']);
  });
  it('with showKey false, keeps the ring and its centre and drops the key', () => {
    const container = render({ showKey: false });

    const shown = [textOf(container, 'r-centre-value'), container.querySelector('[data-testid="r-legend"]')];

    expect(shown).toEqual(['2,000', null]);
  });
});
