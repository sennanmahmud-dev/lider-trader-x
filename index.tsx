import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BrandHeader } from '../../src/components/BrandHeader';
import { Card } from '../../src/components/Card';
import { CopyrightFooter } from '../../src/components/CopyrightFooter';
import { StatusBadge } from '../../src/components/StatusBadge';
import { useApp } from '../../src/context/AppContext';
import { STRATEGIES } from '../../src/data/strategies';
import { fetchMarketCandles } from '../../src/services/marketService';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../../src/theme/tokens';
import { DataFeedStatus } from '../../src/types/market';

export default function HomeDashboardScreen() {
  const router = useRouter();
  const {
    user,
    recentMarkets,
    watchlist,
    chapters,
    progress,
    announcements,
    telegramUrl,
  } = useApp();

  const [feedStatus, setFeedStatus] = useState<DataFeedStatus>('UNAVAILABLE');

  useEffect(() => {
    fetchMarketCandles('EUR/USD', '15m').then((res) => setFeedStatus(res.status));
  }, []);

  const totalLessons = chapters.reduce((acc, ch) => acc + ch.lessons.length, 0);
  const completedCount = progress.completedLessonIds.length;
  const progressPct =
    totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;
  const featuredStrategy = STRATEGIES[0];

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <BrandHeader
          titleAr={`مرحباً ${user?.name || 'بك'}`}
          subtitleAr="لوحة التحكم الشخصية — LIDER TRADER X"
        />

        {/* Market & Connection Status */}
        <Card highlighted>
          <View style={styles.rowBetween}>
            <StatusBadge status={feedStatus} />
            <Text style={styles.cardTitle}>حالة السوق والاتصال</Text>
          </View>
          <Text style={styles.cardBody}>
            {feedStatus === 'LIVE'
              ? 'مزود البيانات متصل ويعمل بشكل مباشر.'
              : 'مزود بيانات السوق (OTCFeed) غير متصل حالياً. لن يتم عرض أي أسعار وهمية.'}
          </Text>
          <Pressable
            style={styles.primaryBtn}
            onPress={() => router.push('/(tabs)/market')}
          >
            <Text style={styles.primaryBtnText}>فتح شاشة التحليل المباشر</Text>
          </Pressable>
        </Card>

        {/* Continue Learning & Academy Progress */}
        <Card>
          <View style={styles.rowBetween}>
            <Text style={styles.badgeText}>{progressPct}%</Text>
            <Text style={styles.cardTitle}>تقدمك في LIDER ACADEMY</Text>
          </View>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${progressPct}%` }]} />
          </View>
          <Text style={styles.cardBody}>
            أنهيت {completedCount} من أصل {totalLessons} درساً متاحاً.
          </Text>
          <Pressable
            style={styles.secondaryBtn}
            onPress={() => {
              if (progress.lastReadLessonId) {
                router.push(`/academy/lesson/${progress.lastReadLessonId}`);
              } else {
                router.push('/(tabs)/academy');
              }
            }}
          >
            <Text style={styles.secondaryBtnText}>متابعة التعلم</Text>
          </Pressable>
        </Card>

        {/* Recently Viewed & Favorites */}
        <Card>
          <Text style={styles.cardTitle}>الأسواق المشاهدة مؤخراً والمفضلة</Text>
          <View style={styles.chipWrap}>
            {[...new Set([...recentMarkets, ...watchlist])].map((symbol) => (
              <Pressable
                key={symbol}
                style={styles.chip}
                onPress={() => router.push({ pathname: '/(tabs)/market', params: { symbol } })}
              >
                <Text style={styles.chipText}>{symbol}</Text>
              </Pressable>
            ))}
          </View>
        </Card>

        {/* Featured Strategy */}
        <Card>
          <Text style={styles.cardTitle}>الاستراتيجية المميزة: {featuredStrategy.titleAr}</Text>
          <Text style={styles.cardBody}>{featuredStrategy.descriptionAr}</Text>
          <Pressable
            style={styles.secondaryBtn}
            onPress={() => router.push(`/strategies/${featuredStrategy.slug}`)}
          >
            <Text style={styles.secondaryBtnText}>استعراض قواعد الاستراتيجية</Text>
          </Pressable>
        </Card>

        {/* Daily Discipline Reminder */}
        <Card>
          <Text style={styles.cardTitle}>تذكير الانضباط اليومي</Text>
          <Text style={styles.cardBody}>
            لا تدخل أي صفقة دون تحديد وقف الخسارة ونسبة المخاطرة، وتوقف فوراً عند الشعور بالرغبة في الانتقام من السوق.
          </Text>
          <View style={styles.rowGap}>
            <Pressable
              style={[styles.secondaryBtn, { flex: 1 }]}
              onPress={() => router.push('/(tabs)/mindset')}
            >
              <Text style={styles.secondaryBtnText}>فحص الجاهزية النفسية</Text>
            </Pressable>
            <Pressable
              style={[styles.secondaryBtn, { flex: 1 }]}
              onPress={() => router.push('/capital-management')}
            >
              <Text style={styles.secondaryBtnText}>إدارة رأس المال</Text>
            </Pressable>
          </View>
        </Card>

        {/* Quick Access: LIDER AI & Official Telegram */}
        <View style={styles.rowGap}>
          <Pressable
            style={[styles.primaryBtn, { flex: 1 }]}
            onPress={() => router.push('/(tabs)/ai')}
          >
            <Text style={styles.primaryBtnText}>مساعد LIDER AI</Text>
          </Pressable>
          <Pressable
            style={[styles.telegramBtn, { flex: 1 }]}
            onPress={() => Linking.openURL(telegramUrl)}
          >
            <Text style={styles.primaryBtnText}>قناة تيليجرام الرسمية</Text>
          </Pressable>
        </View>

        {/* Latest Announcements */}
        <Card style={{ marginTop: SPACING.md }}>
          <Text style={styles.cardTitle}>آخر الإعلانات التعليمية</Text>
          {announcements.slice(0, 2).map((ann) => (
            <View key={ann.id} style={styles.annItem}>
              <Text style={styles.annTitle}>{ann.titleAr}</Text>
              <Text style={styles.cardBody}>{ann.bodyAr}</Text>
            </View>
          ))}
        </Card>

        <CopyrightFooter />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bgPrimary },
  scroll: { padding: SPACING.lg, paddingBottom: SPACING.xxl },
  rowBetween: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  rowGap: {
    flexDirection: 'row-reverse',
    gap: SPACING.sm,
    marginTop: SPACING.sm,
  },
  cardTitle: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textPrimary,
    textAlign: 'right',
    marginBottom: SPACING.xs,
  },
  cardBody: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    textAlign: 'right',
  },
  badgeText: {
    ...TYPOGRAPHY.h3,
    color: COLORS.electricCyan,
  },
  progressTrack: {
    height: 8,
    backgroundColor: COLORS.bgPrimary,
    borderRadius: RADIUS.full,
    overflow: 'hidden',
    marginVertical: SPACING.sm,
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.electricBlue,
  },
  chipWrap: {
    flexDirection: 'row-reverse',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginTop: SPACING.sm,
  },
  chip: {
    backgroundColor: COLORS.bgElevated,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
  },
  chipText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.silver,
    fontWeight: '600',
  },
  primaryBtn: {
    backgroundColor: COLORS.electricBlue,
    borderRadius: RADIUS.md,
    paddingVertical: 12,
    paddingHorizontal: SPACING.md,
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
  telegramBtn: {
    backgroundColor: '#0284C7',
    borderRadius: RADIUS.md,
    paddingVertical: 12,
    paddingHorizontal: SPACING.md,
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
  primaryBtnText: {
    ...TYPOGRAPHY.caption,
    color: '#FFFFFF',
    fontWeight: '700',
  },
  secondaryBtn: {
    backgroundColor: COLORS.bgElevated,
    borderWidth: 1,
    borderColor: COLORS.borderActive,
    borderRadius: RADIUS.md,
    paddingVertical: 10,
    paddingHorizontal: SPACING.md,
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
  secondaryBtnText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.electricCyan,
    fontWeight: '600',
  },
  annItem: {
    marginTop: SPACING.sm,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSubtle,
  },
  annTitle: {
    ...TYPOGRAPHY.caption,
    color: COLORS.silver,
    fontWeight: '700',
    textAlign: 'right',
    marginBottom: 4,
  },
});
