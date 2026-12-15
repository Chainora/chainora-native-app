import React from 'react';
import { StyleSheet, View } from 'react-native';

import { THEME } from '@app-types/theme/colors';

type NfcIconProps = {
  size?: number;
  color?: string;
};

// Contactless symbol: three right-facing arcs sharing a centre near the left edge.
const ARC_RADII = [0.22, 0.4, 0.58];
const ARC_OPACITY = [1, 0.85, 0.6];

export const NfcIcon: React.FC<NfcIconProps> = ({
  size = 56,
  color = THEME.primary,
}) => {
  const stroke = Math.max(2, size * 0.085);
  const centreX = size * 0.18;
  const centreY = size / 2;

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      {ARC_RADII.map((ratio, index) => {
        const radius = size * ratio;
        return (
          <View
            key={ratio}
            style={[
              styles.arc,
              {
                width: radius * 2,
                height: radius * 2,
                borderRadius: radius,
                borderWidth: stroke,
                borderRightColor: color,
                left: centreX - radius,
                top: centreY - radius,
                opacity: ARC_OPACITY[index],
              },
            ]}
          />
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  arc: {
    position: 'absolute',
    borderColor: 'transparent',
  },
});
