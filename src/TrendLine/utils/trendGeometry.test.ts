import { peakIndexOf, trendGeometry } from './trendGeometry';

const box = { width: 110, height: 60, inset: 5 };

describe('trendGeometry', () => {
  it('with three values, spreads them across the width and puts the highest at the top', () => {
    const values = [0, 10, 5];

    const geometry = trendGeometry(values, box);

    expect(geometry.coords).toEqual([{ x: 5, y: 55 }, { x: 55, y: 5 }, { x: 105, y: 30 }]);
    expect(geometry.line).toBe('M5.0 55.0 L55.0 5.0 L105.0 30.0');
    expect(geometry.area).toBe('M5.0 55.0 L55.0 5.0 L105.0 30.0 L105.0 55.0 L5.0 55.0 Z');
  });

  it('with a top inset, puts the highest value at the top inset and keeps the floor at the bottom inset', () => {
    const values = [0, 10];

    const geometry = trendGeometry(values, { ...box, top: 18 });

    expect(geometry.coords.map((c) => c.y)).toEqual([55, 18]);
  });

  it('with all values zero, keeps every point on the floor', () => {
    const values = [0, 0];

    const geometry = trendGeometry(values, box);

    expect(geometry.coords.map((c) => c.y)).toEqual([55, 55]);
  });

  it('with one value, centres the point', () => {
    const values = [4];

    const geometry = trendGeometry(values, box);

    expect(geometry.coords).toEqual([{ x: 55, y: 5 }]);
  });

  it('with no values, returns empty paths', () => {
    const values: number[] = [];

    const geometry = trendGeometry(values, box);

    expect(geometry).toEqual({ line: '', area: '', coords: [], peakIndex: -1 });
  });
});

describe('peakIndexOf', () => {
  it('with a tie for the highest value, returns the first one', () => {
    const values = [3, 9, 1, 9];

    const index = peakIndexOf(values);

    expect(index).toBe(1);
  });
});
