import React from 'react';

import { StyleSheet, Text, View } from 'react-native';

import { useUi } from '@dloizides/ui-feedback';

import { useChartText } from '../../ChartText';
import { LEGEND_SEPARATOR } from '../../internal/labelConstants';

const FONT_SIZE = 13;
const NOTE_FONT_SIZE = 12;
const ROW_HEIGHT = 24;
const COLUMN_GAP = 8;
const COUNT_WIDTH = 48;
const SHARE_WIDTH = 44;
const MARKER_WIDTH = 12;

const styles = StyleSheet.create({
  count: { minWidth: COUNT_WIDTH },
  divided: { borderTopWidth: 1 },
  figure: { fontSize: FONT_SIZE, fontVariant: ['tabular-nums'], textAlign: 'right' },
  label: { fontSize: FONT_SIZE },
  labelBox: { flexBasis: 0, flexGrow: 1, minWidth: 0 },
  marker: { alignItems: 'center', width: MARKER_WIDTH },
  note: { fontSize: NOTE_FONT_SIZE },
  row: { alignItems: 'center', columnGap: COLUMN_GAP, flexDirection: 'row', flexGrow: 1, minHeight: ROW_HEIGHT },
  share: { width: SHARE_WIDTH },
});

export interface KeyRowProps {
  label: string;
  value: string;
  share?: string;
  note?: string;
  marker?: React.ReactNode;
  compact: boolean;
  divided: boolean;
  muted: boolean;
  testID: string;
}

/** One key line: marker, label with an optional note under it, then count and share columns, or one joined line when compact. */
export const KeyRow = ({ label, value, share, note, marker, compact, divided, muted, testID }: KeyRowProps): React.ReactElement => {
  const { theme } = useUi();
  const { numeral } = useChartText();
  const { border, text, textSecondary } = theme.colors;
  const line = [label, value, ...(share === undefined ? [] : [share])].join(LEGEND_SEPARATOR);
  const color = { color: compact && muted ? textSecondary : text };
  return (
    <View aria-label={note === undefined ? line : `${line}, ${note}`} role="listitem" style={[styles.row, divided && !compact ? [styles.divided, { borderColor: border }] : null]} testID={testID}>
      <View style={styles.marker}>{marker}</View>
      <View style={styles.labelBox}>
        <Text style={[styles.label, color]}>{compact ? line : label}</Text>
        {note === undefined ? null : <Text style={[styles.note, { color: textSecondary }]} testID={`${testID}-note`}>{note}</Text>}
      </View>
      {compact ? null : (
        <>
          <Text style={[styles.figure, styles.count, numeral, color]} testID={`${testID}-count`}>{value}</Text>
          <Text style={[styles.figure, styles.share, numeral, { color: textSecondary }]} testID={`${testID}-percent`}>{share}</Text>
        </>
      )}
    </View>
  );
};
