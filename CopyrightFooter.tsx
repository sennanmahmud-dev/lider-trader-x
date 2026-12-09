import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { BRAND } from '../constants/brand';
import { COLORS, SPACING, TYPOGRAPHY } from '../theme/tokens';

export function CopyrightFooter() {
  return (
    <View style={styles.footer}>
      <Text style={styles.text}>{BRAND.copyrightNotice}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    marginTop: SPACING.xl,
    paddingVertical: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSubtle,
    alignItems: 'center',
  },
  text: {
    ...TYPOGRAPHY.micro,
    color: COLORS.textMuted,
    textAlign: 'center',
  },
});
