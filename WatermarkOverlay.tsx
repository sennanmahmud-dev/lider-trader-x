import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../theme/tokens';

export function WatermarkOverlay({ children }: { children: React.ReactNode }) {
  return (
    <View style={styles.wrapper}>
      {children}
      <View pointerEvents="none" style={styles.overlay}>
        <Text style={styles.watermark}>© Mahmoud Sennan — LIDER TRADER</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'relative',
    overflow: 'hidden',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  watermark: {
    color: COLORS.silver,
    opacity: 0.08,
    fontSize: 16,
    fontWeight: '700',
    transform: [{ rotate: '-18deg' }],
    letterSpacing: 1.5,
  },
});
