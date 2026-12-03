import { groupValue } from '../../GroupedColumnChart/utils/groupedScale';
import type { ColumnGroup, ColumnSeries } from '../../GroupedColumnChart/types';

/** The height of one stacked column: the sum of its series values, a missing or negative value counting as 0. */
export function stackedTotal(group: ColumnGroup, series: readonly ColumnSeries[]): number {
  return series.reduce((sum, one) => sum + groupValue(group, one.key), 0);
}

/** The top of the scale: `max` when given, else the largest column sum, never below 1. */
export function stackedMax(groups: readonly ColumnGroup[], series: readonly ColumnSeries[], max?: number): number {
  if (max !== undefined && max > 0) return max;
  return Math.max(1, ...groups.map((group) => stackedTotal(group, series)));
}
