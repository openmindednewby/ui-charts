import { act } from 'react';

import { createRoot } from 'react-dom/client';
import { View } from 'react-native';

import { UiProvider, type UiTheme } from '@dloizides/ui-feedback';

import { ChartSkeleton, type ChartSkeletonProps } from './ChartSkeleton';

const THEME = { colors: { border: 'gray', surface: 'white', surfaceElevated: 'white', text: 'black', textSecondary: 'gray' } } as unknown as UiTheme;

function renderInRow(props: Partial<ChartSkeletonProps> = {}): HTMLElement {
  const container = document.createElement('div');
  document.body.appendChild(container);
  act(() => {
    createRoot(container).render(
      <UiProvider t={(key) => key} theme={THEME}>
        <View style={{ flexDirection: 'row' }}>
          <ChartSkeleton testID="sk" {...props} />
        </View>
      </UiProvider>,
    );
  });
  return container;
}

function styleOf(container: HTMLElement, testID: string): CSSStyleDeclaration | undefined {
  const element = container.querySelector<HTMLElement>(`[data-testid="${testID}"]`);
  return element === null ? undefined : window.getComputedStyle(element);
}

describe('ChartSkeleton', () => {
  it('inside a row, grows to share the row instead of collapsing to width 0', () => {
    const container = renderInRow();

    const style = styleOf(container, 'sk');

    expect({ basis: style?.flexBasis, grow: style?.flexGrow, minWidth: style?.minWidth, self: style?.alignSelf }).toEqual({ basis: '0px', grow: '1', minWidth: '0px', self: 'stretch' });
  });

  it('with a minHeight, holds the loaded chart height', () => {
    const container = renderInRow({ minHeight: 286 });

    const style = styleOf(container, 'sk');

    expect(style?.minHeight).toBe('286px');
  });

  it('with fill off, keeps its own width', () => {
    const container = renderInRow({ fill: false });

    const style = styleOf(container, 'sk');

    expect(style?.flexGrow).not.toBe('1');
  });

  it('by default, marks a busy title, plot and caption placeholder', () => {
    const container = renderInRow({ plotHeight: 150 });

    const busy = container.querySelector('[data-testid="sk-lines"]');

    expect({ busy: busy?.getAttribute('aria-busy'), bars: busy?.children.length }).toEqual({ busy: 'true', bars: 3 });
  });
});
