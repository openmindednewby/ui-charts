import { LABEL_FONT_SIZE } from '../constants';

const SMALL_EM = 0.65;
const CAPITAL_EM = 0.75;
const WIDEST_EM = 1;
const SMALL_CHARACTER = /[a-ln-vx-z0-9 .,:'-]/;
const CAPITAL_CHARACTER = /[A-LN-VX-Z]/;

function characterEm(character: string): number {
  if (SMALL_CHARACTER.test(character)) return SMALL_EM;
  return CAPITAL_CHARACTER.test(character) ? CAPITAL_EM : WIDEST_EM;
}

/** Whether a one-line label surely fits the width; any other character counts as a full em. */
export function labelFits(label: string, width: number): boolean {
  if (label === '') return false;
  const em = [...label].reduce((sum, character) => sum + characterEm(character), 0);
  return em * LABEL_FONT_SIZE <= width;
}
