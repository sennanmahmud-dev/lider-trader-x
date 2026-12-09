import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BrandHeader } from '../../src/components/BrandHeader';
import { Card } from '../../src/components/Card';
import { CopyrightFooter } from '../../src/components/CopyrightFooter';
import { useApp } from '../../src/context/AppContext';
import { STRATEGIES } from '../../src/data/strategies';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../../src/theme/tokens';

export default function StrategiesScreen() {
  const router = useRouter();
  const { favoriteStrategies } = useApp();
  const [filter, setFilter] = useState<'ALL' | 'ORIGINAL_BOOK' | 'ADDITIONAL_EDUCATIONAL'>(
    'ALL'
  );

  const visibleStrategies = STRATEGIES.filter(
    (s) => filter === 'ALL' || s.origin === filter
  );

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <BrandHeader
          titleAr="مكتبة الاستراتيجيات"
          subtitleAr="فصل واضح بين منهج الكتاب الأصلي واستراتيجيات SMC التعليمية"
        />

        <View style={styles.filterRow}>
          <Pressable
            style={[styles.filterBtn, filter === 'ALL' && styles.filterActive]}
            onPress={() => setFilter('ALL')}
          >
            <Text style={styles.filterText}>الكل (9)</Text>
          </Pressable>
          <Pressable
            style={[styles.filterBtn, filter === 'ORIGINAL_BOOK' && styles.filterActive]}
            onPress={() => setFilter('ORIGINAL_BOOK')}
          >
            <Text style={styles.filterText}>الكتاب الأصلي</Text>
          </Pressable>
          <Pressable
            style={[
              styles.filterBtn,
              filter === 'ADDITIONAL_EDUCATIONAL' && styles.filterActive,
            ]}
            onPress={() => setFilter('ADDITIONAL_EDUCATIONAL')}
          >
            <Text style={styles.filterText}>SMC الإضافية</Text>
          </Pressable>
        </View>

        {visibleStrategies.map((strategy) => {
          const isFav = favoriteStrategies.includes(strategy.slug);
          return (
            <Pressable
              key={strategy.id}
              onPress={() => router.push(`/strategies/${strategy.slug}`)}
            >
              <Card>
                <View style={styles.rowBetween}>
                  <Text style={styles.rrText}>
                    {isFav ? '★ ' : ''}R:R {strategy.riskRewardExample.ratioText}
                  </Text>
                  <Text
                    style={[
                      styles.originBadge,
                      strategy.origin === 'ORIGINAL_BOOK'
                        ? styles.bookBadge
                        : styles.smcBadge,
                    ]}
                  >
                    {strategy.originLabelAr}
                  </Text>
                </View>
                <Text style={styles.cardTitle}>{strategy.titleAr}</Text>
                <Text style={styles.cardBody}>{strategy.descriptionAr}</Text>
              </Card>
            </Pressable>
          );
        })}

        <CopyrightFooter />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bgPrimary },
  scroll: { padding: SPACING.lg, paddingBottom: SPACING.xxl },
  filterRow: {
    flexDirection: 'row-reverse',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  filterBtn: {
    flex: 1,
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.md,
    paddingVertical: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
  },
  filterActive: {
    backgroundColor: COLORS.electricBlue,
    borderColor: COLORS.electricCyan,
  },
  filterText: { ...TYPOGRAPHY.micro, color: COLORS.textPrimary, fontWeight: '700' },
  rowBetween: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  originBadge: {
    ...TYPOGRAPHY.micro,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: RADIUS.full,
    overflow: 'hidden',
  },
  bookBadge: { backgroundColor: COLORS.electricGlow, color: COLORS.electricCyan },
  smcBadge: { backgroundColor: COLORS.bullishSoft, color: COLORS.bullish },
  rrText: { ...TYPOGRAPHY.micro, color: COLORS.warning, fontWeight: '700' },
  cardTitle: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textPrimary,
    textAlign: 'right',
    marginBottom: 4,
  },
  cardBody: { ...TYPOGRAPHY.body, color: COLORS.textSecondary, textAlign: 'right' },
});
