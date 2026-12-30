import { act } from 'react';

import { createRoot } from 'react-dom/client';

import { UiProvider } from '@dloizides/ui-feedback';
import type { UiTheme } from '@dloizides/ui-feedback';

import { SegmentFill } from './SegmentFill';
import { SegmentMeter } from './SegmentMeter';
import type { SegmentMeterProps } from './SegmentMeter';

const theme: UiTheme = {
  colors: { background: 'white', border: 'silver', surface: 'white', surfaceElevated: 'white', text: 'black', textSecondary: 'gray' },
  palette: { primary: { '500': 'navy' } },
  semantic: { error: { '500': 'red' } },
};
const segments = [
  { fill: SegmentFill.Solid, key: 'a', label: 'A' },
  { fill: SegmentFill.Part, key: 'b', label: 'B', share: 0.25 },
  { fill: SegmentFill.Striped, key: 'c', label: 'C', weight: 2 },
  { fill: SegmentFill.Open, key: 'd', label: 'D' },
];
const LAYOUT_SETTLE_MS = 20;
const originalObserver = window.ResizeObserver;

class FakeResizeObserver implements ResizeObserver {
  public constructor(private readonly callback: ResizeObserverCallback) {}

  public disconnect(): void {}

  public observe(target: Element): void {
    this.callback([{ target } as ResizeObserverEntry], this);
  }

  public unobserve(): void {}
}

async function render(props: Partial<SegmentMeterProps> = {}, segmentWidth = 40): Promise<HTMLElement> {
  jest.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(segmentWidth);
  const container = document.createElement('div');
  document.body.appendChild(container);
  act(() => {
    createRoot(container).render(
      <UiProvider t={(key) => key} theme={theme}>
        <SegmentMeter label="Four periods" segments={segments} testID="m" {...props} />
      </UiProvider>
    );
  });
  await act(async () => { await new Promise((resolve) => { setTimeout(resolve, LAYOUT_SETTLE_MS); }); });
  return container;
}

const byId = (container: HTMLElement, id: string): HTMLElement | null => container.querySelector<HTMLElement>(`[data-testid="${id}"]`);
const growOf = (container: HTMLElement, key: string): number => Number(byId(container, `m-segment-${key}`)?.style.flexGrow);

describe('SegmentMeter', () => {
  beforeAll(() => { window.ResizeObserver = FakeResizeObserver; });
  afterAll(() => { window.ResizeObserver = originalObserver; });
  afterEach(() => { jest.restoreAllMocks(); });

  it('with several segments, exposes one named image and hides every segment', async () => {
    const container = await render();

    const images = [...container.querySelectorAll('[role="img"]')].map((image) => image.getAttribute('aria-label'));
    const hidden = [...(byId(container, 'm')?.children ?? [])].map((child) => child.getAttribute('aria-hidden'));

    expect(images).toEqual(['Four periods']);
    expect(hidden).toEqual(['true', 'true', 'true', 'true']);
  });

  it('with each fill, draws solid at full width, a part at its share, stripes, and nothing inside open', async () => {
    const container = await render();

    const fills = ['a', 'b', 'd'].map((key) => byId(container, `m-fill-${key}`)?.style.width);

    expect(fills).toEqual(['100%', '25%', undefined]);
    expect([byId(container, 'm-stripes-c') !== null, byId(container, 'm-stripes-d')]).toEqual([true, null]);
  });

  it.each([[-1, '0%'], [3, '100%'], [undefined, '50%']])('with a part share of %s, fills %s', async (share, width) => {
    const container = await render({ segments: [{ fill: SegmentFill.Part, key: 'a', share }] });

    const filled = byId(container, 'm-fill-a');

    expect(filled?.style.width).toBe(width);
  });

  it('with a weight of 2, grows twice as wide as a segment with no weight', async () => {
    const container = await render();

    const ratio = growOf(container, 'c') / growOf(container, 'a');

    expect(ratio).toBeCloseTo(2);
  });

  it('with weights that add up to less than 1, still fills the row', async () => {
    const container = await render({ segments: [{ fill: SegmentFill.Open, key: 'a', weight: 0.2 }, { fill: SegmentFill.Open, key: 'b', weight: 0.2 }] });

    const total = growOf(container, 'a') + growOf(container, 'b');

    expect(total).toBeGreaterThanOrEqual(1);
  });

  it.each([[40, 'A'], [5, undefined]])('with segments %s px wide, shows the label as %s', async (width, shown) => {
    const container = await render({}, width);

    const label = byId(container, 'm-label-a');

    expect(label?.textContent).toBe(shown);
  });

  it.each([[undefined, 'rgb(0, 0, 128)'], ['rgb(1, 2, 3)', 'rgb(1, 2, 3)']])('with color %s, fills in %s', async (color, expected) => {
    const container = await render({ color });

    const filled = byId(container, 'm-fill-a');

    expect(filled?.style.backgroundColor).toBe(expected);
  });

  it('with no segments, draws nothing', async () => {
    const container = await render({ segments: [] });

    const meter = byId(container, 'm');

    expect(meter).toBeNull();
  });
});
