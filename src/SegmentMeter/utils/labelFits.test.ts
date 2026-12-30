import { labelFits } from './labelFits';

describe('labelFits', () => {
  it.each([
    ['J', 9.4, true],
    ['M', 9.4, false],
    ['M', 12, true],
    ['Nov', 20, false],
    ['Nov', 30, true],
    ['Ω', 9.4, false],
    ['', 40, false],
  ])('with "%s" in %s px, returns %s', (label, width, expected) => {
    const fits = labelFits(label, width);

    expect(fits).toBe(expected);
  });
});
