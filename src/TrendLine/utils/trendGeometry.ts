import type { TrendBox, TrendCoord, TrendGeometry } from '../types';

const DECIMALS = 1;
const HALF = 2;

const fmt = (n: number): string => n.toFixed(DECIMALS);

/** Index of the first highest value, or -1 for an empty list. */
export function peakIndexOf(values: readonly number[]): number {
  let best = -1;
  values.forEach((value, index) => {
    if (best === -1 || value > (values[best] ?? 0)) best = index;
  });
  return best;
}

/** Maps values to points in the box (zero at the bottom, highest at `top`, default `inset`), plus the line and filled area paths. */
export function trendGeometry(values: readonly number[], box: TrendBox): TrendGeometry {
  const innerW = Math.max(0, box.width - box.inset * HALF);
  const top = box.top ?? box.inset;
  const innerH = Math.max(0, box.height - top - box.inset);
  const max = Math.max(0, ...values);
  const step = values.length > 1 ? innerW / (values.length - 1) : 0;
  const coords: TrendCoord[] = values.map((value, index) => ({
    x: values.length > 1 ? box.inset + index * step : box.width / HALF,
    y: top + innerH * (max > 0 ? 1 - Math.max(0, value) / max : 1),
  }));
  const line = coords.map((c, index) => `${index === 0 ? 'M' : 'L'}${fmt(c.x)} ${fmt(c.y)}`).join(' ');
  const first = coords[0];
  const last = coords[coords.length - 1];
  const floor = fmt(top + innerH);
  const area = first === undefined || last === undefined ? '' : `${line} L${fmt(last.x)} ${floor} L${fmt(first.x)} ${floor} Z`;
  return { line, area, coords, peakIndex: peakIndexOf(values) };
}
