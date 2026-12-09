import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BrandHeader } from '../src/components/BrandHeader';
import { Card } from '../src/components/Card';
import { CopyrightFooter } from '../src/components/CopyrightFooter';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../src/theme/tokens';
import { calculateRiskAndPosition } from '../src/utils/riskCalculator';

export default function CapitalManagementScreen() {
  const router = useRouter();
  const [balance, setBalance] = useState('1000');
  const [riskPct, setRiskPct] = useState('1');
  const [entry, setEntry] = useState('1.1000');
  const [sl, setSl] = useState('1.0950');
  const [tp, setTp] = useState('1.1100');
  const [dailyLimitPct, setDailyLimitPct] = useState('3');
  const [currentDailyLoss, setCurrentDailyLoss] = useState('0');
  const [openExposurePct, setOpenExposurePct] = useState('0');
  const [maxExposurePct, setMaxExposurePct] = useState('4');

  const result = useMemo(
    () =>
      calculateRiskAndPosition({
        accountBalance: parseFloat(balance) || 0,
        riskPercentPerTrade: parseFloat(riskPct) || 0,
        entryPrice: parseFloat(entry) || 0,
        stopLossPrice: parseFloat(sl) || 0,
        takeProfitPrice: parseFloat(tp) || 0,
        dailyLossLimitPercent: parseFloat(dailyLimitPct) || 0,
        currentDailyLossAmount: parseFloat(currentDailyLoss) || 0,
        openTradesExposurePercent: parseFloat(openExposurePct) || 0,
        maxExposurePercent: parseFloat(maxExposurePct) || 0,
      }),
    [balance, riskPct, entry, sl, tp, dailyLimitPct, currentDailyLoss, openExposurePct, maxExposurePct]
  );

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>← رجوع</Text>
        </Pressable>
        <BrandHeader
          titleAr="إدارة رأس المال والمخاطر"
          subtitleAr="حاسبة المخاطرة، حجم الصفقة، وحد الخسارة اليومي"
        />

        <Card>
          <Text style={styles.label}>رصيد الحساب ($)</Text>
          <TextInput style={styles.input} keyboardType="decimal-pad" value={balance} onChangeText={setBalance} />

          <Text style={styles.label}>نسبة المخاطرة لكل صفقة (%)</Text>
          <TextInput style={styles.input} keyboardType="decimal-pad" value={riskPct} onChangeText={setRiskPct} />

          <View style={styles.rowGap}>
            <View style={{ flex: 1 }}>
              <Text style={styles.label}>سعر الدخول</Text>
              <TextInput style={styles.input} keyboardType="decimal-pad" value={entry} onChangeText={setEntry} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.label}>وقف الخسارة (SL)</Text>
              <TextInput style={styles.input} keyboardType="decimal-pad" value={sl} onChangeText={setSl} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.label}>الهدف (TP)</Text>
              <TextInput style={styles.input} keyboardType="decimal-pad" value={tp} onChangeText={setTp} />
            </View>
          </View>

          <View style={styles.rowGap}>
            <View style={{ flex: 1 }}>
              <Text style={styles.label}>حد الخسارة اليومي (%)</Text>
              <TextInput style={styles.input} keyboardType="decimal-pad" value={dailyLimitPct} onChangeText={setDailyLimitPct} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.label}>خسارة اليوم الحالية ($)</Text>
              <TextInput style={styles.input} keyboardType="decimal-pad" value={currentDailyLoss} onChangeText={setCurrentDailyLoss} />
            </View>
          </View>

          <View style={styles.rowGap}>
            <View style={{ flex: 1 }}>
              <Text style={styles.label}>الانكشاف المفتوح (%)</Text>
              <TextInput style={styles.input} keyboardType="decimal-pad" value={openExposurePct} onChangeText={setOpenExposurePct} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.label}>أقصى انكشاف مسموح (%)</Text>
              <TextInput style={styles.input} keyboardType="decimal-pad" value={maxExposurePct} onChangeText={setMaxExposurePct} />
            </View>
          </View>
        </Card>

        <Card highlighted>
          <Text style={styles.cardTitle}>نتائج الحاسبة</Text>
          <Text style={styles.resultLine}>مبلغ المخاطرة: ${result.riskAmount}</Text>
          <Text style={styles.resultLine}>نسبة العائد للمخاطرة (R:R): 1 : {result.riskRewardRatio}</Text>
          <Text style={styles.resultLine}>حجم الوحدات المقترح: {result.suggestedPositionUnits}</Text>

          {result.warningsAr.map((w, idx) => (
            <View key={idx} style={styles.warnBox}>
              <Text style={styles.warnText}>{w}</Text>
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
  backBtn: { alignSelf: 'flex-end', marginBottom: SPACING.sm },
  backText: { ...TYPOGRAPHY.caption, color: COLORS.electricCyan },
  cardTitle: { ...TYPOGRAPHY.h3, color: COLORS.textPrimary, textAlign: 'right', marginBottom: SPACING.sm },
  label: { ...TYPOGRAPHY.micro, color: COLORS.silver, textAlign: 'right', marginTop: SPACING.xs },
  input: {
    backgroundColor: COLORS.bgPrimary,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: 8,
    color: COLORS.textPrimary,
    textAlign: 'right',
    marginTop: 4,
  },
  rowGap: { flexDirection: 'row-reverse', gap: SPACING.sm, marginTop: SPACING.xs },
  resultLine: { ...TYPOGRAPHY.body, color: COLORS.electricCyan, textAlign: 'right', marginTop: 4 },
  warnBox: {
    backgroundColor: COLORS.bearishSoft,
    padding: SPACING.sm,
    borderRadius: RADIUS.sm,
    marginTop: SPACING.sm,
  },
  warnText: { ...TYPOGRAPHY.caption, color: COLORS.bearish, textAlign: 'right' },
});
