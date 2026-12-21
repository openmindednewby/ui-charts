import { act } from 'react';

import { createRoot } from 'react-dom/client';

import { UiProvider } from '@dloizides/ui-feedback';
import type { UiTheme } from '@dloizides/ui-feedback';

import { CompactStrip } from './CompactStrip';
import type { CompactStripProps } from './CompactStrip';

const theme: UiTheme = {
  colors: { background: 'white', border: 'silver', surface: 'white', surfaceElevated: 'white', text: 'black', textSecondary: 'gray' },
  palette: { primary: { '500': 'navy' } },
  semantic: { error: { '500': 'red' } },
};
const groups = [{ key: 'd1', label: '1', values: { a: 4 } }, { key: 'd2', label: '2', values: { a: 2 } }];

function render(props: Partial<CompactStripProps> = {}): HTMLElement {
  const container = document.createElement('div');
  document.body.appendChild(container);
  act(() => {
    createRoot(container).render(
      <UiProvider t={(key) => key} theme={theme}>
        <CompactStrip emptyText="Nothing yet" groups={groups} heading="Per day" label="Per day" series={[{ color: 'teal', key: 'a', label: 'A' }]} testID="c" toggle={{ hint: 'Switches', showChart: 'Show chart', showTable: 'Show table' }} {...props} />
      </UiProvider>
    );
  });
  return container;
}

const byId = (container: HTMLElement, id: string): HTMLElement | null => container.querySelector<HTMLElement>(`[data-testid="${id}"]`);

describe('CompactStrip', () => {
  it.each([[undefined, '96px'], [120, '120px']])('with plot height %s, draws the plot %s high', (plotHeight, height) => {
    const container = render({ plotHeight });

    const plot = byId(container, 'c-column-d1')?.parentElement;

    expect(plot?.style.height).toBe(height);
  });

  it('with the toggle pressed, swaps the columns for the table', () => {
    const container = render();

    act(() => byId(container, 'c-toggle')?.click());

    expect([byId(container, 'c-column-d1'), byId(container, 'c-toggle')?.textContent]).toEqual([null, 'Show chart']);
  });

  it('with no groups, shows the empty text and no toggle', () => {
    const container = render({ groups: [] });

    const shown = [byId(container, 'c-empty')?.textContent, byId(container, 'c-toggle')];

    expect(shown).toEqual(['Nothing yet', null]);
  });

  it('with columns shown, draws no second key', () => {
    const container = render();

    const legend = byId(container, 'c-legend');

    expect(legend).toBeNull();
  });

  it('with row labels, names every table row and keeps the short labels under the columns', () => {
    const named = [{ ...groups[0], label: '', rowLabel: '12-01' }, { ...groups[1], rowLabel: '12-02' }];
    const container = render({ groups: named });
    const axis = named.map(({ key }) => byId(container, `c-label-${key}`)?.textContent);

    act(() => byId(container, 'c-toggle')?.click());

    expect(axis).toEqual(['', '2']);
    expect(named.map(({ key }) => byId(container, `c-row-${key}`)?.firstElementChild?.textContent)).toEqual(['12-01', '12-02']);
  });

  it('with no row labels, names the table rows by the column labels', () => {
    const container = render();

    act(() => byId(container, 'c-toggle')?.click());

    expect(byId(container, 'c-row-d1')?.firstElementChild?.textContent).toBe('1');
  });

  it.each([['rgb(1, 2, 3)', 'rgb(1, 2, 3)'], [undefined, '']])('with toggle hoverColor %s, fills the table switch with "%s" only under the pointer', (hoverColor, expected) => {
    const container = render({ toggle: { hint: 'Switches', hoverColor, showChart: 'Show chart', showTable: 'Show table' } });
    const toggle = byId(container, 'c-toggle') as HTMLElement;
    const atRest = toggle.style.backgroundColor;

    act(() => { toggle.dispatchEvent(new MouseEvent('mouseenter')); });

    expect([atRest, toggle.style.backgroundColor]).toEqual(['', expected]);
  });

  it.each([[undefined, '6px'], [8, '8px']])('with toggle radius %s, rounds the table switch by %s', (radius, expected) => {
    const container = render({ toggle: { hint: 'Switches', radius, showChart: 'Show chart', showTable: 'Show table' } });

    const toggle = byId(container, 'c-toggle');

    expect(getComputedStyle(toggle as HTMLElement).borderTopLeftRadius).toBe(expected);
  });
});
