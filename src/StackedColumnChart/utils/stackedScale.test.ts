import type { ColumnGroup, ColumnSeries } from '../../GroupedColumnChart/types';
import { stackedMax, stackedTotal } from './stackedScale';

const series: ColumnSeries[] = [
  { key: 'a', label: 'A' },
  { key: 'b', label: 'B' },
];
const groups: ColumnGroup[] = [
  { key: 'g1', label: '1', values: { a: 3, b: 4 } },
  { key: 'g2', label: '2', values: { a: 9, b: -2 } },
];

describe('stackedTotal', () => {
  it('with a negative value, counts it as 0 in the column sum', () => {
    const total = stackedTotal(groups[1], series);

    expect(total).toBe(9);
  });
});

describe('stackedMax', () => {
  it('with no max given, returns the largest column sum', () => {
    const top = stackedMax(groups, series);

    expect(top).toBe(9);
  });

  it('with a positive max given, returns that max', () => {
    const top = stackedMax(groups, series, 20);

    expect(top).toBe(20);
  });

  it('with every value zero, returns 1 so heights stay finite', () => {
    const top = stackedMax([{ key: 'z', label: 'z', values: {} }], series);

    expect(top).toBe(1);
  });
});
