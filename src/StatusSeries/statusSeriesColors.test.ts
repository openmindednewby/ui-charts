import { StatusPalette } from './StatusPalette';
import { statusSeriesColors } from './statusSeriesColors';

const SCALES = { error: { '600': 'e6' }, success: { '600': 's6' }, warning: { '600': 'w6' } };
const STATUS_CHART = { caution: 'sc', negative: 'sn', neutral: 'so', positive: 'sp' };

describe('statusSeriesColors', () => {
  it('with no palette named, uses the problems-only palette and the theme status chart colours', () => {
    const theme = { semantic: SCALES, statusChart: STATUS_CHART };

    const colors = statusSeriesColors(theme);

    expect(colors).toEqual({ caution: 'sc', negative: 'sn', neutral: 'so', positive: 'sp' });
  });

  it('with problems-only and no status chart colours, paints pass in secondary ink and problems in warning and error', () => {
    const theme = { colors: { border: 'b', textSecondary: 'ts' }, semantic: SCALES };

    const colors = statusSeriesColors(theme, StatusPalette.ProblemsOnly);

    expect(colors).toEqual({ caution: 'w6', negative: 'e6', neutral: 'b', positive: 'ts' });
  });

  it('with the semantic palette, returns the 600 steps and ignores the status chart colours', () => {
    const theme = { colors: { border: 'b' }, semantic: SCALES, statusChart: STATUS_CHART };

    const colors = statusSeriesColors(theme, StatusPalette.Semantic);

    expect(colors).toEqual({ caution: 'w6', negative: 'e6', neutral: 'b', positive: 's6' });
  });

  it('with the semantic palette and a scale missing its 600 step, falls back to its 500 step', () => {
    const theme = { semantic: { error: { '500': 'e5' }, success: { '500': 's5' }, warning: { '500': 'w5' } } };

    const colors = statusSeriesColors(theme, StatusPalette.Semantic);

    expect(colors).toEqual({ caution: 'w5', negative: 'e5', neutral: '', positive: 's5' });
  });

  it('with an empty theme, returns empty strings so callers fall back to the palette', () => {
    const colors = statusSeriesColors({});

    expect(colors).toEqual({ caution: '', negative: '', neutral: '', positive: '' });
  });
});
