import { act } from 'react';

import { createRoot } from 'react-dom/client';

import { UiProvider } from '@dloizides/ui-feedback';
import type { UiTheme } from '@dloizides/ui-feedback';

import { TrendLine } from './TrendLine';
import type { TrendLineProps } from './TrendLine';
import type { TrendPoint } from './types';

const theme: UiTheme = {
  colors: { background: 'white', border: 'silver', surface: 'white', surfaceElevated: 'white', text: 'black', textSecondary: 'gray' },
  palette: { primary: { '500': 'navy' } },
  semantic: { error: { '500': 'red' } },
};
const points: TrendPoint[] = [
  { key: 'd1', label: '6 Nov', value: 20 },
  { key: 'd2', label: '2 Dec', value: 355, showValue: true },
  { key: 'd3', label: '5 Dec', value: 14 },
];

function render(props: Partial<TrendLineProps> = {}): HTMLElement {
  const container = document.createElement('div');
  document.body.appendChild(container);
  act(() => {
    createRoot(container).render(
      <UiProvider t={(key) => key} theme={theme}>
        <TrendLine emptyText="Nothing yet" label="Per day" points={points} testID="t" {...props} />
      </UiProvider>
    );
  });
  return container;
}

const byId = (container: HTMLElement, id: string): Element | null => container.querySelector(`[data-testid="${id}"]`);

describe('TrendLine', () => {
  it('with peak and last text, writes both facts from the highest and the last point', () => {
    const peakText = (p: TrendPoint): string => `Peak ${p.value} on ${p.label}`;

    const container = render({ peakText, lastText: (p) => `Today ${p.value}` });

    expect(byId(container, 't-fact-0')?.textContent).toBe('Peak 355 on 2 Dec');
    expect(byId(container, 't-fact-1')?.textContent).toBe('Today 14');
    expect(byId(container, 't-plot')?.getAttribute('aria-label')).toBe('Per day. Peak 355 on 2 Dec. Today 14');
    expect(byId(container, 't-peak')).not.toBeNull();
    expect(byId(container, 't-last')).not.toBeNull();
  });

  it('without marker text, draws no peak or last marker', () => {
    const container = render();

    expect(byId(container, 't-peak')).toBeNull();
    expect(byId(container, 't-last')).toBeNull();
  });

  it('with a point marked showValue, labels only that point with its formatted value', () => {
    const container = render({ formatValue: (v) => `${v}x` });

    expect(byId(container, 't-value-d2')?.textContent).toBe('355x');
    expect(byId(container, 't-value-d1')).toBeNull();
  });

  it('with the peak value labelled, keeps the label inside the box and fully above the peak dot', () => {
    const container = render({ peakText: (p) => `Peak ${p.value}` });

    const label = byId(container, 't-value-d2');
    const dot = byId(container, 't-peak');
    const baseline = Number(label?.getAttribute('y'));
    const fontSize = Number(label?.getAttribute('fontSize'));
    const dotTop = Number(dot?.getAttribute('cy')) - Number(dot?.getAttribute('r'));
    expect(baseline - fontSize).toBeGreaterThanOrEqual(0);
    expect(baseline).toBeLessThan(dotTop);
  });

  it('with no points, shows the empty text', () => {
    const container = render({ points: [] });

    expect(byId(container, 't-empty')?.textContent).toBe('Nothing yet');
  });

  it('with points, labels the axis with the first and last point', () => {
    const container = render();

    expect(byId(container, 't-axis-start')?.textContent).toBe('6 Nov');
    expect(byId(container, 't-axis-end')?.textContent).toBe('5 Dec');
  });
});
