import { act } from 'react';

import { createRoot } from 'react-dom/client';

import { UiProvider } from '@dloizides/ui-feedback';
import type { UiTheme } from '@dloizides/ui-feedback';

import { Donut } from './Donut';

const theme: UiTheme = {
  colors: { background: 'white', border: 'silver', surface: 'white', surfaceElevated: 'white', text: 'black', textSecondary: 'gray' },
  palette: { primary: { '500': 'navy' } },
  semantic: { error: { '500': 'red' } },
};
const segments = [
  { color: 'teal', key: 'a', label: 'A', value: 3 },
  { color: 'olive', key: 'b', label: 'B', value: 1 },
];

function render(centre?: { value: string; caption?: string }): HTMLElement {
  const container = document.createElement('div');
  document.body.appendChild(container);
  act(() => {
    createRoot(container).render(
      <UiProvider t={(key) => key} theme={theme}>
        <Donut centreCaption={centre?.caption} centreValue={centre?.value} emptyText="None" label="Mix" segments={segments} testID="d" />
      </UiProvider>
    );
  });
  return container;
}

const byId = (container: HTMLElement, id: string): HTMLElement | null => container.querySelector<HTMLElement>(`[data-testid="${id}"]`);

describe('Donut centre', () => {
  it('with a centre value and caption, shows both inside the ring', () => {
    const container = render({ caption: 'screenings', value: '4' });

    const shown = [byId(container, 'd-centre-value')?.textContent, byId(container, 'd-centre-caption')?.textContent];

    expect(shown).toEqual(['4', 'screenings']);
  });

  it('with no centre value, draws no centre', () => {
    const container = render();

    const centre = byId(container, 'd-centre');

    expect(centre).toBeNull();
  });
});
