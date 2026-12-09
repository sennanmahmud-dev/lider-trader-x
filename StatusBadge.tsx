import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme/tokens';
import { DataFeedStatus } from '../types/market';

export function StatusBadge({ status }: { status: DataFeedStatus }) {
  const config =
    status === 'LIVE'
      ? { label: 'مباشر LIVE', bg: COLORS.bullishSoft, color: COLORS.bullish }
      : status === 'DELAYED'
      ? { label: 'متأخر DELAYED', bg: COLORS.warningSoft, color: COLORS.warning }
      : { label: 'غير متاح UNAVAILABLE', bg: COLORS.bearishSoft, color: COLORS.bearish };

  return (
    <View style={[styles.badge, { backgroundColor: config.bg }]}>
      <View style={[styles.dot, { backgroundColor: config.color }]} />
      <Text style={[styles.text, { color: config.color }]}>{config.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: SPACING.xs,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
    alignSelf: 'flex-start',
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  text: {
    ...TYPOGRAPHY.micro,
    fontWeight: '700',
  },
});
