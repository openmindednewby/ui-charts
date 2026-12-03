import React from 'react';

import { StyleSheet, Text, View } from 'react-native';

import { CENTRE_CAPTION_FONT_SIZE, CENTRE_INSET, CENTRE_VALUE_FONT_SIZE } from '../constants';

const styles = StyleSheet.create({
  caption: { fontSize: CENTRE_CAPTION_FONT_SIZE, textAlign: 'center' },
  centre: { alignItems: 'center', bottom: CENTRE_INSET, justifyContent: 'center', left: CENTRE_INSET, position: 'absolute', right: CENTRE_INSET, top: CENTRE_INSET },
  value: { fontSize: CENTRE_VALUE_FONT_SIZE, fontWeight: '700', textAlign: 'center' },
});

export interface DonutCentreProps {
  value: string;
  caption?: string;
  valueColor: string;
  captionColor: string;
  testID: string;
}

/** The headline inside the ring: a large value with an optional caption below it. */
export const DonutCentre = ({ value, caption, valueColor, captionColor, testID }: DonutCentreProps): React.ReactElement => (
  <View aria-hidden pointerEvents="none" style={styles.centre} testID={`${testID}-centre`}>
    <Text adjustsFontSizeToFit numberOfLines={1} style={[styles.value, { color: valueColor }]} testID={`${testID}-centre-value`}>
      {value}
    </Text>
    {caption === undefined ? null : (
      <Text numberOfLines={2} style={[styles.caption, { color: captionColor }]} testID={`${testID}-centre-caption`}>
        {caption}
      </Text>
    )}
  </View>
);
