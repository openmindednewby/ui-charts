type ColorScale = Readonly<Record<string, string | undefined>>;

export interface StatusSeriesTheme {
  semantic?: {
    success?: ColorScale;
    warning?: ColorScale;
    error?: ColorScale;
  };
}

export interface StatusSeriesColors {
  positive: string;
  caution: string;
  negative: string;
}

const STRONG_STEP = '600';
const BASE_STEP = '500';

const stepOf = (scale: ColorScale | undefined): string => scale?.[STRONG_STEP] ?? scale?.[BASE_STEP] ?? '';

/** Positive, caution and negative series colours from the theme's success, warning and error scales (600, else 500, else ''). */
export function statusSeriesColors(theme: StatusSeriesTheme): StatusSeriesColors {
  return {
    caution: stepOf(theme.semantic?.warning),
    negative: stepOf(theme.semantic?.error),
    positive: stepOf(theme.semantic?.success),
  };
}
