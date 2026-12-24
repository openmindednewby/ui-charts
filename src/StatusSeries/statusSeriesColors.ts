import { StatusPalette } from './StatusPalette';

type ColorScale = Readonly<Record<string, string | undefined>>;

export interface StatusSeriesTheme {
  colors?: {
    border?: string;
    textSecondary?: string;
  };
  semantic?: {
    success?: ColorScale;
    warning?: ColorScale;
    error?: ColorScale;
  };
  statusChart?: Partial<StatusSeriesColors>;
}

export interface StatusSeriesColors {
  positive: string;
  caution: string;
  negative: string;
  neutral: string;
}

const STRONG_STEP = '600';
const BASE_STEP = '500';

const stepOf = (scale: ColorScale | undefined): string => scale?.[STRONG_STEP] ?? scale?.[BASE_STEP] ?? '';

function semanticColors(theme: StatusSeriesTheme): StatusSeriesColors {
  return {
    caution: stepOf(theme.semantic?.warning),
    negative: stepOf(theme.semantic?.error),
    neutral: theme.colors?.border ?? '',
    positive: stepOf(theme.semantic?.success),
  };
}

function problemsOnlyColors(theme: StatusSeriesTheme): StatusSeriesColors {
  const fallback = semanticColors(theme);
  const chart = theme.statusChart;
  return {
    caution: chart?.caution ?? fallback.caution,
    negative: chart?.negative ?? fallback.negative,
    neutral: chart?.neutral ?? fallback.neutral,
    positive: chart?.positive ?? theme.colors?.textSecondary ?? '',
  };
}

/** Series colours per outcome: problems-only (default) keeps pass neutral and colours review and fail; semantic uses the success, warning and error scales. */
export function statusSeriesColors(theme: StatusSeriesTheme, palette: StatusPalette = StatusPalette.ProblemsOnly): StatusSeriesColors {
  return palette === StatusPalette.Semantic ? semanticColors(theme) : problemsOnlyColors(theme);
}
