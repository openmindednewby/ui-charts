import { statusSeriesColors } from './statusSeriesColors';

describe('statusSeriesColors', () => {
  it('with success, warning and error scales in the theme, returns their 600 steps', () => {
    const theme = { semantic: { error: { '600': 'e6' }, success: { '600': 's6' }, warning: { '600': 'w6' } } };

    const colors = statusSeriesColors(theme);

    expect(colors).toEqual({ caution: 'w6', negative: 'e6', positive: 's6' });
  });

  it('with a scale missing its 600 step, falls back to its 500 step', () => {
    const theme = { semantic: { error: { '500': 'e5' }, success: { '500': 's5' }, warning: { '500': 'w5' } } };

    const colors = statusSeriesColors(theme);

    expect(colors).toEqual({ caution: 'w5', negative: 'e5', positive: 's5' });
  });

  it('with no semantic scales, returns empty strings so callers fall back to the palette', () => {
    const colors = statusSeriesColors({});

    expect(colors).toEqual({ caution: '', negative: '', positive: '' });
  });
});
