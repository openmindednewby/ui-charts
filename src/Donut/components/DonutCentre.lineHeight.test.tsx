import { act } from 'react';

import { createRoot } from 'react-dom/client';

import { UiProvider } from '@dloizides/ui-feedback';
import type { UiTheme } from '@dloizides/ui-feedback';

import { RingWithKey } from '../../RingWithKey';
import { Donut } from '../Donut';
import { DonutCentre } from './DonutCentre';

const theme: UiTheme = {
  colors: { background: 'white', border: 'silver', surface: 'white', surfaceElevated: 'white', text: 'black', textSecondary: 'gray' },
  palette: { primary: { '500': 'navy' } },
  semantic: { error: { '500': 'red' } },
};
const segments = [{ color: 'teal', key: 'a', label: 'A', value: 3 }];
const MOCK_VALUE_LINE_HEIGHT = 37;

function mount(node: React.ReactElement): HTMLElement {
  const container = document.createElement('div');
  document.body.appendChild(container);
  act(() => {
    createRoot(container).render(<UiProvider t={(key) => key} theme={theme}>{node}</UiProvider>);
  });
  return container;
}

const valueOf = (container: HTMLElement, id: string): HTMLElement | null => container.querySelector<HTMLElement>(`[data-testid="${id}-centre-value"]`);

describe('DonutCentre valueLineHeight', () => {
  it('with a valueLineHeight of 37, sets the value line height to 37 px', () => {
    const container = mount(<DonutCentre captionColor="gray" testID="c" value="12" valueColor="black" valueLineHeight={MOCK_VALUE_LINE_HEIGHT} />);

    const lineHeight = valueOf(container, 'c')?.style.lineHeight;

    expect(lineHeight).toBe('37px');
  });

  it('without valueLineHeight, sets no inline line height so the default applies', () => {
    const container = mount(<DonutCentre captionColor="gray" testID="c" value="12" valueColor="black" />);

    const lineHeight = valueOf(container, 'c')?.style.lineHeight;

    expect(lineHeight).toBe('');
  });

  it('with Donut centreValueLineHeight 37, passes it to the centre value', () => {
    const container = mount(<Donut centreValue="12" centreValueLineHeight={MOCK_VALUE_LINE_HEIGHT} emptyText="None" label="Mix" segments={segments} testID="d" />);

    const lineHeight = valueOf(container, 'd')?.style.lineHeight;

    expect(lineHeight).toBe('37px');
  });

  it('with RingWithKey centreValueLineHeight 37, passes it to the centre value', () => {
    const container = mount(<RingWithKey centreValue="12" centreValueLineHeight={MOCK_VALUE_LINE_HEIGHT} emptyText="None" label="Mix" segments={segments} testID="r" />);

    const lineHeight = valueOf(container, 'r')?.style.lineHeight;

    expect(lineHeight).toBe('37px');
  });
});
