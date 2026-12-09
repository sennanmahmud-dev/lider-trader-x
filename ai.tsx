import React, { useState } from 'react';
import {
  ActivityIndicator,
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
import { BRAND } from '../../src/constants/brand';
import { MARKET_INSTRUMENTS } from '../../src/data/markets';
import {
  generateLiderAIAnalysis,
  LiderAIAnalysisReport,
} from '../../src/services/aiService';
import { fetchMarketCandles } from '../../src/services/marketService';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../../src/theme/tokens';
import { Timeframe } from '../../src/types/market';

const TIMEFRAMES: Timeframe[] = ['1m', '5m', '15m', '30m', '1h', '4h'];

export default function LiderAIScreen() {
  const [symbol, setSymbol] = useState('EUR/USD');
  const [timeframe, setTimeframe] = useState<Timeframe>('15m');
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<LiderAIAnalysisReport | null>(null);

  const handleAnalyze = async () => {
    setLoading(true);
    try {
      const marketData = await fetchMarketCandles(symbol, timeframe);
      const aiReport = generateLiderAIAnalysis(marketData);
      setReport(aiReport);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <BrandHeader
          titleAr={BRAND.aiName}
          subtitleAr="مساعد التحليل التعليمي وشرح هيكل السوق والسيناريوهات"
        />

        <Card highlighted>
          <Text style={styles.sectionTitle}>اختر السوق والإطار الزمني للتحليل</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginVertical: 6 }}>
            {MARKET_INSTRUMENTS.map((inst) => (
              <Pressable
                key={inst.symbol}
                style={[styles.pill, symbol === inst.symbol && styles.pillActive]}
                onPress={() => setSymbol(inst.symbol)}
              >
                <Text style={styles.pillText}>{inst.displayName}</Text>
              </Pressable>
            ))}
          </ScrollView>

          <View style={styles.tfRow}>
            {TIMEFRAMES.map((tf) => (
              <Pressable
                key={tf}
                style={[styles.tfBtn, timeframe === tf && styles.pillActive]}
                onPress={() => setTimeframe(tf)}
              >
                <Text style={styles.pillText}>{tf}</Text>
              </Pressable>
            ))}
          </View>

          <Pressable style={styles.primaryBtn} onPress={handleAnalyze} disabled={loading}>
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.btnText}>تشغيل التحليل التعليمي</Text>
            )}
          </Pressable>
        </Card>

        {report ? (
          <Card>
            <View style={styles.rowBetween}>
              <Text
                style={[
                  styles.scenarioBadge,
                  report.scenario === 'BUY'
                    ? styles.buyBadge
                    : report.scenario === 'SELL'
                    ? styles.sellBadge
                    : styles.waitBadge,
                ]}
              >
                {report.scenario}
              </Text>
              <Text style={styles.sectionTitle}>
                نتيجة تحليل {report.symbol} ({report.timeframe})
              </Text>
            </View>

            <Text style={styles.label}>الاتجاه والحالة:</Text>
            <Text style={styles.body}>{report.directionAr}</Text>

            <Text style={styles.label}>هيكل السوق والمؤشرات:</Text>
            <Text style={styles.body}>{report.structureSummaryAr}</Text>

            <Text style={styles.label}>الدعم والمقاومة:</Text>
            <Text style={styles.body}>{report.supportResistanceAr}</Text>

            {report.smcFindingsAr.length > 0 ? (
              <>
                <Text style={styles.label}>مناطق OB / FVG / Liquidity:</Text>
                {report.smcFindingsAr.map((item, idx) => (
                  <Text key={idx} style={styles.body}>
                    • {item}
                  </Text>
                ))}
              </>
            ) : null}

            <Text style={styles.label}>سيناريو الدخول المحتمل:</Text>
            <Text style={styles.body}>{report.entryScenarioAr}</Text>

            <Text style={styles.label}>شروط الإبطال (Invalidation):</Text>
            <Text style={styles.body}>{report.invalidationAr}</Text>

            <Text style={styles.label}>اعتبارات وقف الخسارة والعائد للمخاطرة:</Text>
            <Text style={styles.body}>{report.stopLossConsiderationsAr}</Text>
            <Text style={styles.body}>{report.riskRewardNoteAr}</Text>

            <Text style={styles.disclaimer}>{report.disclaimerAr}</Text>
          </Card>
        ) : null}

        <CopyrightFooter />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bgPrimary },
  scroll: { padding: SPACING.lg, paddingBottom: SPACING.xxl },
  sectionTitle: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textPrimary,
    textAlign: 'right',
    marginBottom: SPACING.xs,
  },
  pill: {
    backgroundColor: COLORS.bgPrimary,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
    marginRight: SPACING.xs,
  },
  pillActive: {
    backgroundColor: COLORS.electricBlue,
    borderColor: COLORS.electricCyan,
  },
  pillText: { ...TYPOGRAPHY.micro, color: COLORS.textPrimary, fontWeight: '600' },
  tfRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    marginTop: SPACING.sm,
  },
  tfBtn: {
    backgroundColor: COLORS.bgPrimary,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
  },
  primaryBtn: {
    backgroundColor: COLORS.electricBlue,
    borderRadius: RADIUS.md,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: SPACING.md,
  },
  btnText: { ...TYPOGRAPHY.caption, color: '#FFFFFF', fontWeight: '700' },
  rowBetween: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  scenarioBadge: {
    ...TYPOGRAPHY.micro,
    fontWeight: '800',
    paddingHorizontal: SPACING.md,
    paddingVertical: 4,
    borderRadius: RADIUS.full,
    overflow: 'hidden',
  },
  buyBadge: { backgroundColor: COLORS.bullishSoft, color: COLORS.bullish },
  sellBadge: { backgroundColor: COLORS.bearishSoft, color: COLORS.bearish },
  waitBadge: { backgroundColor: COLORS.warningSoft, color: COLORS.warning },
  label: {
    ...TYPOGRAPHY.caption,
    color: COLORS.electricCyan,
    fontWeight: '700',
    textAlign: 'right',
    marginTop: SPACING.sm,
  },
  body: { ...TYPOGRAPHY.body, color: COLORS.textSecondary, textAlign: 'right' },
  disclaimer: {
    ...TYPOGRAPHY.micro,
    color: COLORS.textMuted,
    textAlign: 'right',
    marginTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSubtle,
    paddingTop: SPACING.sm,
  },
});
