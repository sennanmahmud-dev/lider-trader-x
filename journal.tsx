import * as ImagePicker from 'expo-image-picker';
import React, { useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BrandHeader } from '../../src/components/BrandHeader';
import { Card } from '../../src/components/Card';
import { CopyrightFooter } from '../../src/components/CopyrightFooter';
import { useApp } from '../../src/context/AppContext';
import { STRATEGIES } from '../../src/data/strategies';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../../src/theme/tokens';
import { EmotionTag } from '../../src/types/mindset';
import { computeJournalStatistics } from '../../src/utils/journalStats';

export default function TradingJournalScreen() {
  const { journalEntries, addJournalEntry } = useApp();

  const [symbol, setSymbol] = useState('EUR/USD');
  const [timeframe, setTimeframe] = useState('15m');
  const [strategyUsed, setStrategyUsed] = useState(STRATEGIES[0].titleAr);
  const [direction, setDirection] = useState<'BUY' | 'SELL'>('BUY');
  const [entryPrice, setEntryPrice] = useState('');
  const [exitPrice, setExitPrice] = useState('');
  const [stopLoss, setStopLoss] = useState('');
  const [takeProfit, setTakeProfit] = useState('');
  const [pnlAmount, setPnlAmount] = useState('');
  const [result, setResult] = useState<'WIN' | 'LOSS' | 'BREAKEVEN'>('WIN');
  const [reasonForEntryAr, setReasonForEntryAr] = useState('');
  const [lessonsLearnedAr, setLessonsLearnedAr] = useState('');
  const [emotionalState, setEmotionalState] = useState<EmotionTag>('CALM');
  const [ruleViolated, setRuleViolated] = useState(false);
  const [screenshotUri, setScreenshotUri] = useState<string | undefined>(undefined);

  const stats = useMemo(() => computeJournalStatistics(journalEntries), [journalEntries]);

  const handlePickScreenshot = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) return;
    const picked = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.7,
    });
    if (!picked.canceled && picked.assets[0]) {
      setScreenshotUri(picked.assets[0].uri);
    }
  };

  const handleSaveEntry = () => {
    const entry = parseFloat(entryPrice) || 0;
    const exit = parseFloat(exitPrice) || 0;
    const sl = parseFloat(stopLoss) || 0;
    const tp = parseFloat(takeProfit) || 0;
    const pnl = parseFloat(pnlAmount) || 0;
    const risk = Math.abs(entry - sl);
    const reward = Math.abs(tp - entry);
    const rr = risk > 0 ? Number((reward / risk).toFixed(2)) : 0;

    addJournalEntry({
      id: `tr-${Date.now()}`,
      symbol: symbol.trim() || 'EUR/USD',
      dateTimeIso: new Date().toISOString(),
      timeframe,
      strategyUsed,
      direction,
      entryPrice: entry,
      exitPrice: exit,
      stopLoss: sl,
      takeProfit: tp,
      result,
      pnlAmount: pnl,
      riskRewardRatio: rr,
      screenshotUri,
      reasonForEntryAr: reasonForEntryAr.trim() || 'غير محدد',
      emotionalState,
      lessonsLearnedAr: lessonsLearnedAr.trim() || 'غير محدد',
      ruleViolated,
    });

    setEntryPrice('');
    setExitPrice('');
    setStopLoss('');
    setTakeProfit('');
    setPnlAmount('');
    setReasonForEntryAr('');
    setLessonsLearnedAr('');
    setScreenshotUri(undefined);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <BrandHeader
          titleAr="سجل التداول الشخصي"
          subtitleAr="توثيق الصفقات والإحصائيات الحقيقية دون أي بيانات مصطنعة"
        />

        {/* Statistics */}
        <Card highlighted>
          <Text style={styles.cardTitle}>إحصائيات الأداء الفعلية</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statBox}>
              <Text style={styles.statVal}>{stats.totalTrades}</Text>
              <Text style={styles.statLbl}>إجمالي الصفقات</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={[styles.statVal, { color: COLORS.bullish }]}>
                {stats.winRatePercent}%
              </Text>
              <Text style={styles.statLbl}>نسبة النجاح</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statVal}>{stats.averageRiskReward}</Text>
              <Text style={styles.statLbl}>متوسط R:R</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={[styles.statVal, { color: COLORS.bearish }]}>
                {stats.ruleViolationsCount}
              </Text>
              <Text style={styles.statLbl}>مخالفات القواعد</Text>
            </View>
          </View>
        </Card>

        {/* New Trade Form */}
        <Card>
          <Text style={styles.cardTitle}>تسجيل صفقة جديدة</Text>
          <TextInput
            style={styles.input}
            placeholder="الرمز (مثال: EUR/USD)"
            placeholderTextColor={COLORS.textMuted}
            value={symbol}
            onChangeText={setSymbol}
          />
          <TextInput
            style={styles.input}
            placeholder="الإطار الزمني (مثال: 15m)"
            placeholderTextColor={COLORS.textMuted}
            value={timeframe}
            onChangeText={setTimeframe}
          />
          <View style={styles.rowGap}>
            {(['BUY', 'SELL'] as const).map((dir) => (
              <Pressable
                key={dir}
                style={[styles.pill, direction === dir && styles.pillActive]}
                onPress={() => setDirection(dir)}
              >
                <Text style={styles.pillText}>{dir}</Text>
              </Pressable>
            ))}
            {(['WIN', 'LOSS', 'BREAKEVEN'] as const).map((r) => (
              <Pressable
                key={r}
                style={[styles.pill, result === r && styles.pillActive]}
                onPress={() => setResult(r)}
              >
                <Text style={styles.pillText}>{r}</Text>
              </Pressable>
            ))}
          </View>

          <View style={styles.rowGap}>
            <TextInput
              style={[styles.input, { flex: 1 }]}
              placeholder="سعر الدخول"
              placeholderTextColor={COLORS.textMuted}
              keyboardType="decimal-pad"
              value={entryPrice}
              onChangeText={setEntryPrice}
            />
            <TextInput
              style={[styles.input, { flex: 1 }]}
              placeholder="سعر الخروج"
              placeholderTextColor={COLORS.textMuted}
              keyboardType="decimal-pad"
              value={exitPrice}
              onChangeText={setExitPrice}
            />
          </View>

          <View style={styles.rowGap}>
            <TextInput
              style={[styles.input, { flex: 1 }]}
              placeholder="وقف الخسارة (SL)"
              placeholderTextColor={COLORS.textMuted}
              keyboardType="decimal-pad"
              value={stopLoss}
              onChangeText={setStopLoss}
            />
            <TextInput
              style={[styles.input, { flex: 1 }]}
              placeholder="جني الأرباح (TP)"
              placeholderTextColor={COLORS.textMuted}
              keyboardType="decimal-pad"
              value={takeProfit}
              onChangeText={setTakeProfit}
            />
          </View>

          <TextInput
            style={styles.input}
            placeholder="الربح / الخسارة ($)"
            placeholderTextColor={COLORS.textMuted}
            keyboardType="decimal-pad"
            value={pnlAmount}
            onChangeText={setPnlAmount}
          />
          <TextInput
            style={styles.input}
            placeholder="سبب الدخول الفني"
            placeholderTextColor={COLORS.textMuted}
            value={reasonForEntryAr}
            onChangeText={setReasonForEntryAr}
          />
          <TextInput
            style={styles.input}
            placeholder="الدروس المستفادة"
            placeholderTextColor={COLORS.textMuted}
            value={lessonsLearnedAr}
            onChangeText={setLessonsLearnedAr}
          />

          <View style={styles.switchRow}>
            <Switch value={ruleViolated} onValueChange={setRuleViolated} />
            <Text style={styles.switchLabel}>هل حدثت مخالفة لقواعد الخطة؟</Text>
          </View>

          <Pressable style={styles.secondaryBtn} onPress={handlePickScreenshot}>
            <Text style={styles.secondaryBtnText}>
              {screenshotUri ? 'تم إرفاق لقطة شاشة ✓' : 'إرفاق لقطة شاشة للشارت'}
            </Text>
          </Pressable>

          <Pressable style={styles.primaryBtn} onPress={handleSaveEntry}>
            <Text style={styles.btnText}>حفظ الصفقة في السجل</Text>
          </Pressable>
        </Card>

        {/* Saved Entries */}
        {journalEntries.length === 0 ? (
          <Card>
            <Text style={styles.emptyText}>
              لا توجد صفقات مسجلة بعد. أضف أول صفقة حقيقية لبدء حساب الإحصائيات.
            </Text>
          </Card>
        ) : (
          journalEntries.map((item) => (
            <Card key={item.id}>
              <View style={styles.rowBetween}>
                <Text
                  style={[
                    styles.resultText,
                    item.result === 'WIN'
                      ? { color: COLORS.bullish }
                      : item.result === 'LOSS'
                      ? { color: COLORS.bearish }
                      : { color: COLORS.warning },
                  ]}
                >
                  {item.result} ({item.pnlAmount >= 0 ? `+${item.pnlAmount}` : item.pnlAmount})
                </Text>
                <Text style={styles.cardTitle}>
                  {item.symbol} • {item.direction} ({item.timeframe})
                </Text>
              </View>
              <Text style={styles.metaText}>الاستراتيجية: {item.strategyUsed}</Text>
              <Text style={styles.metaText}>السبب: {item.reasonForEntryAr}</Text>
              <Text style={styles.metaText}>الدرس المستفاد: {item.lessonsLearnedAr}</Text>
            </Card>
          ))
        )}

        <CopyrightFooter />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bgPrimary },
  scroll: { padding: SPACING.lg, paddingBottom: SPACING.xxl },
  cardTitle: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textPrimary,
    textAlign: 'right',
    marginBottom: SPACING.xs,
  },
  statsGrid: {
    flexDirection: 'row-reverse',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginTop: SPACING.xs,
  },
  statBox: {
    width: '48%',
    backgroundColor: COLORS.bgPrimary,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    alignItems: 'center',
  },
  statVal: { ...TYPOGRAPHY.h2, color: COLORS.electricCyan },
  statLbl: { ...TYPOGRAPHY.micro, color: COLORS.textSecondary, marginTop: 2 },
  input: {
    backgroundColor: COLORS.bgPrimary,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: 10,
    color: COLORS.textPrimary,
    textAlign: 'right',
    marginTop: SPACING.xs,
  },
  rowGap: {
    flexDirection: 'row-reverse',
    flexWrap: 'wrap',
    gap: SPACING.xs,
    marginTop: SPACING.xs,
  },
  pill: {
    backgroundColor: COLORS.bgPrimary,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
  },
  pillActive: {
    backgroundColor: COLORS.electricBlue,
    borderColor: COLORS.electricCyan,
  },
  pillText: { ...TYPOGRAPHY.micro, color: COLORS.textPrimary, fontWeight: '700' },
  switchRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
  switchLabel: { ...TYPOGRAPHY.caption, color: COLORS.textPrimary },
  primaryBtn: {
    backgroundColor: COLORS.electricBlue,
    borderRadius: RADIUS.md,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
  btnText: { ...TYPOGRAPHY.caption, color: '#FFFFFF', fontWeight: '700' },
  secondaryBtn: {
    backgroundColor: COLORS.bgElevated,
    borderWidth: 1,
    borderColor: COLORS.borderActive,
    borderRadius: RADIUS.md,
    paddingVertical: 10,
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
  secondaryBtnText: { ...TYPOGRAPHY.caption, color: COLORS.electricCyan, fontWeight: '600' },
  emptyText: { ...TYPOGRAPHY.body, color: COLORS.textSecondary, textAlign: 'center' },
  rowBetween: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  resultText: { ...TYPOGRAPHY.caption, fontWeight: '800' },
  metaText: { ...TYPOGRAPHY.caption, color: COLORS.textSecondary, textAlign: 'right', marginTop: 2 },
});
