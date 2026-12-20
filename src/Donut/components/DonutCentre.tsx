import React from 'react';

import { StyleSheet, Text, View } from 'react-native';

import { CENTRE_CAPTION_FONT_SIZE, CENTRE_INSET, CENTRE_VALUE_FONT_SIZE, COMPACT_CENTRE_CAPTION_FONT_SIZE, COMPACT_CENTRE_INSET, COMPACT_CENTRE_VALUE_FONT_SIZE } from '../constants';

const styles = StyleSheet.create({
  caption: { fontSize: CENTRE_CAPTION_FONT_SIZE, textAlign: 'center' },
  centre: { alignItems: 'center', bottom: CENTRE_INSET, justifyContent: 'center', left: CENTRE_INSET, position: 'absolute', right: CENTRE_INSET, top: CENTRE_INSET },
  compactCaption: { fontSize: COMPACT_CENTRE_CAPTION_FONT_SIZE },
  compactCentre: { bottom: COMPACT_CENTRE_INSET, left: COMPACT_CENTRE_INSET, right: COMPACT_CENTRE_INSET, top: COMPACT_CENTRE_INSET },
  compactValue: { fontSize: COMPACT_CENTRE_VALUE_FONT_SIZE },
  value: { fontSize: CENTRE_VALUE_FONT_SIZE, fontWeight: '700', textAlign: 'center' },
});

export interface DonutCentreProps {
  value: string;
  caption?: string;
  valueColor: string;
  captionColor: string;
  compact?: boolean;
  inset?: number;
  /** Value line height in px. Default: the platform line height for the value font. */
  valueLineHeight?: number;
  testID: string;
}

/** The headline inside the ring: a large value with an optional caption below it. */
export const DonutCentre = ({ value, caption, valueColor, captionColor, compact = false, inset, valueLineHeight, testID }: DonutCentreProps): React.ReactElement => (
  <View aria-hidden pointerEvents="none" style={[styles.centre, compact ? styles.compactCentre : null, inset === undefined ? null : { bottom: inset, left: inset, right: inset, top: inset }]} testID={`${testID}-centre`}>
    <Text adjustsFontSizeToFit numberOfLines={1} style={[styles.value, compact ? styles.compactValue : null, valueLineHeight === undefined ? null : { lineHeight: valueLineHeight }, { color: valueColor }]} testID={`${testID}-centre-value`}>
      {value}
    </Text>
    {caption === undefined ? null : (
      <Text numberOfLines={2} style={[styles.caption, compact ? styles.compactCaption : null, { color: captionColor }]} testID={`${testID}-centre-caption`}>
        {caption}
      </Text>
    )}
  </View>
);
