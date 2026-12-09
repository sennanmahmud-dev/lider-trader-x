import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { BRAND } from '../constants/brand';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme/tokens';

interface BrandHeaderProps {
  titleAr: string;
  subtitleAr?: string;
}

export function BrandHeader({ titleAr, subtitleAr }: BrandHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.brandRow}>
        {/* Official LIDER Logo Slot — do not invent or redesign */}
        <View style={styles.logoBadge}>
          <Text style={styles.logoText}>LIDER</Text>
        </View>
        <View style={styles.titleBlock}>
          <Text style={styles.appTag}>{BRAND.appName}</Text>
          <Text style={styles.title}>{titleAr}</Text>
          {subtitleAr ? <Text style={styles.subtitle}>{subtitleAr}</Text> : null}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.lg,
  },
  brandRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: SPACING.md,
  },
  logoBadge: {
    backgroundColor: COLORS.bgElevated,
    borderWidth: 1,
    borderColor: COLORS.electricBlue,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  logoText: {
    color: COLORS.electricCyan,
    fontWeight: '800',
    fontSize: 13,
    letterSpacing: 1.5,
  },
  titleBlock: {
    flex: 1,
    alignItems: 'flex-end',
  },
  appTag: {
    ...TYPOGRAPHY.micro,
    color: COLORS.silver,
    letterSpacing: 1,
  },
  title: {
    ...TYPOGRAPHY.h1,
    color: COLORS.textPrimary,
    textAlign: 'right',
  },
  subtitle: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    textAlign: 'right',
  },
});
