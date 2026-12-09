import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { COLORS, RADIUS, SPACING } from '../theme/tokens';

export function Card({
  children,
  style,
  highlighted = false,
}: {
  children: React.ReactNode;
  style?: ViewStyle;
  highlighted?: boolean;
}) {
  return (
    <View style={[styles.card, highlighted && styles.highlighted, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
  },
  highlighted: {
    borderColor: COLORS.electricBlue,
    backgroundColor: COLORS.bgElevated,
  },
});
