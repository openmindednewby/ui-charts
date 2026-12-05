export interface TrendPoint {
  key: string;
  label: string;
  value: number;
  showValue?: boolean;
}

export interface TrendCoord {
  x: number;
  y: number;
}

export interface TrendBox {
  width: number;
  height: number;
  inset: number;
  top?: number;
}

export interface TrendGeometry {
  line: string;
  area: string;
  coords: readonly TrendCoord[];
  peakIndex: number;
}
