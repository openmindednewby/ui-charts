import type { DonutDatum } from '../internal/types';

export interface RingKeyDatum extends DonutDatum {
  note?: string;
}

export interface RingFact {
  key: string;
  label: string;
  value: string;
  share?: string;
}
