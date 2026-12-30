import type { SegmentFill } from './SegmentFill';

export interface MeterSegment {
  key: string;
  fill: SegmentFill;
  weight?: number;
  share?: number;
  label?: string;
}
