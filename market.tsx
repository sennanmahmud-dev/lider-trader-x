import { useLocalSearchParams } from 'expo-router';
import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BrandHeader } from '../../src/components/BrandHeader';
import { CandlestickChart } from '../../src/components/CandlestickChart';
import { Card } from '../../src/components/Card';
import { CopyrightFooter } from '../../src/components/CopyrightFooter';
import { StatusBadge } from '../../src/components/StatusBadge';
import { useApp } from '../../src/context/AppContext';
import { MARKET_INSTRUMENTS } from '../../src/data/markets';
import { fetchMarketCandles } from '../../src/services/marketService';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../../src/theme/tokens';
import {
  ChartDrawing,
  DrawingToolType,
  IndicatorId,
  MarketCategory,
  MarketDataResponse,
  SMCOverlayId,
  SMCZone,
  Timeframe,
} from '../../src/types/market';
import { analyzeMarketStructure } from '../../src/utils/smcAnalysis';

const TIMEFRAMES: Timeframe[] = ['1m', '5m', '15m', '30m', '1h', '4h'];
const CATEGORIES: MarketCategory[] = [
  'Forex',
  'Quotex OTC',
  'Quotex Global',
  'Cryptocurrency',
  'Stocks',
  'Commodities',
  'Indices',
];

const INDICATORS: { id: IndicatorId; label: string }[] = [
  { id: 'RSI', label: 'RSI' },
  { id: 'MACD', label: 'MACD' },
  { id: 'BOLLINGER', label: 'Bollinger' },
  { id: 'SMA_20', label: 'SMA 20' },
];

const SMC_OVERLAYS: { id: SMCOverlayId; label: string }[] = [
  { id: 'ORDER_BLOCKS', label: 'Order Blocks' },
  { id: 'FVG', label: 'FVG' },
  { id: 'LIQUIDITY_ZONES', label: 'Liquidity' },
  { id: 'EQUAL_HIGHS_LOWS', label: 'EQH / EQL' },
  { id: 'LIQUIDITY_SWEEPS', label: 'Sweeps' },
  { id: 'BOS', label: 'BOS' },
  { id: 'CHOCH', label: 'CHoCH' },
  { id: 'PREMIUM_DISCOUNT', label: 'Premium/Discount' },
  { id: 'SUPPLY_DEMAND', label: 'Supply/Demand' },
];

const DRAWING_TOOLS: { id: DrawingToolType; label: string }[] = [
  { id: 'NONE', label: 'مؤشر' },
  { id: 'HORIZONTAL_LINE', label: 'خط أفقي' },
  { id: 'TRENDLINE', label: 'خط اتجاه' },
  { id: 'RECTANGLE', label: 'منطقة' },
  { id: 'SUPPORT_RESISTANCE', label: 'دعم/مقاومة' },
];

export default function LiveMarketScreen() {
  const params = useLocalSearchParams<{ symbol?: string }>();
  const { watchlist, toggleWatchlist, addRecentMarket } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<MarketCategory | 'ALL'>('ALL');
  const [selectedSymbol, setSelectedSymbol] = useState<string>(params.symbol || 'EUR/USD');
  const [timeframe, setTimeframe] = useState<Timeframe>('15m');
  const [loading, setLoading] = useState(false);
  const [marketData, setMarketData] = useState<MarketDataResponse | null>(null);

  const [enabledIndicators, setEnabledIndicators] = useState<Set<IndicatorId>>(new Set(['SMA_20']));
  const [enabledSMC, setEnabledSMC] = useState<Set<SMCOverlayId>>(new Set(['ORDER_BLOCKS', 'FVG']));
  const [activeTool, setActiveTool] = useState<DrawingToolType>('NONE');
  const [drawings, setDrawings] = useState<ChartDrawing[]>([]);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [selectedZone, setSelectedZone] = useState<SMCZone | null>(null);

  useEffect(() => {
    if (params.symbol) setSelectedSymbol(params.symbol);
  }, [params.symbol]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    addRecentMarket(selectedSymbol);
    fetchMarketCandles(selectedSymbol, timeframe)
      .then((res) => {
        if (active) setMarketData(res);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [selectedSymbol, timeframe]);

  const filteredInstruments = useMemo(() => {
    return MARKET_INSTRUMENTS.filter((item) => {
      const matchCat = selectedCategory === 'ALL' || item.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchQuery =
        !q ||
        item.symbol.toLowerCase().includes(q) ||
        item.displayName.toLowerCase().includes(q) ||
        item.displayNameAr.includes(searchQuery.trim());
      return matchCat && matchQuery;
    });
  }, [selectedCategory, searchQuery]);

  const smcZones = useMemo(() => {
    if (!marketData || marketData.candles.length === 0) return [];
    return analyzeMarketStructure(marketData.candles, enabledSMC);
  }, [marketData, enabledSMC]);

  const toggleIndicator = (id: IndicatorId) => {
    setEnabledIndicators((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSMC = (id: SMCOverlayId) => {
    setEnabledSMC((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const isFav = watchlist.includes(selectedSymbol);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <BrandHeader
          titleAr="تحليل السوق المباشر"
          subtitleAr="شموع يابانية، مؤشرات فنية، وتحليل هيكل السوق"
        />

        {/* Search & Category Filter */}
        <Card>
          <TextInput
            style={styles.input}
            placeholder="ابحث عن رمز السوق (مثال: EUR/USD أو XAU)..."
            placeholderTextColor={COLORS.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.rowScroll}>
            <Pressable
              style={[styles.pill, selectedCategory === 'ALL' && styles.pillActive]}
              onPress={() => setSelectedCategory('ALL')}
            >
              <Text style={styles.pillText}>الكل</Text>
            </Pressable>
            {CATEGORIES.map((cat) => (
              <Pressable
                key={cat}
                style={[styles.pill, selectedCategory === cat && styles.pillActive]}
                onPress={() => setSelectedCategory(cat)}
              >
                <Text style={styles.pillText}>{cat}</Text>
              </Pressable>
            ))}
          </ScrollView>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.rowScroll}>
            {filteredInstruments.map((inst) => (
              <Pressable
                key={inst.symbol}
                style={[
                  styles.pill,
                  selectedSymbol === inst.symbol && styles.pillActive,
                ]}
                onPress={() => setSelectedSymbol(inst.symbol)}
              >
                <Text style={styles.pillText}>{inst.displayName}</Text>
              </Pressable>
            ))}
          </ScrollView>
        </Card>

        {/* Active Market Header + Source & Timestamp */}
        <Card highlighted>
          <View style={styles.rowBetween}>
            <Pressable
              style={styles.favBtn}
              onPress={() => toggleWatchlist(selectedSymbol)}
            >
              <Text style={styles.favBtnText}>{isFav ? '★ في المفضلة' : '☆ أضف للمفضلة'}</Text>
            </Pressable>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.symbolTitle}>{selectedSymbol}</Text>
              {marketData ? <StatusBadge status={marketData.status} /> : null}
            </View>
          </View>
          <Text style={styles.metaText}>
            المصدر: {marketData?.source || 'OTCFeed'} | التوقيت:{' '}
            {marketData?.fetchedAt || 'غير متاح'}
          </Text>
          {marketData?.errorMessageAr ? (
            <Text style={styles.errorText}>{marketData.errorMessageAr}</Text>
          ) : null}

          {/* Timeframe selector */}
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
        </Card>

        {/* Chart */}
        {loading ? (
          <Card>
            <ActivityIndicator color={COLORS.electricCyan} />
            <Text style={styles.loadingText}>جارٍ جلب بيانات السوق...</Text>
          </Card>
        ) : (
          <CandlestickChart
            candles={marketData?.candles || []}
            enabledIndicators={enabledIndicators}
            smcZones={smcZones}
            activeTool={activeTool}
            drawings={drawings}
            onAddDrawing={(d) => setDrawings((prev) => [...prev, d])}
            onSelectZone={setSelectedZone}
            isFullscreen={isFullscreen}
            onToggleFullscreen={() => setIsFullscreen((v) => !v)}
          />
        )}

        {/* Drawing Tools */}
        <Card style={{ marginTop: SPACING.md }}>
          <View style={styles.rowBetween}>
            <Pressable onPress={() => setDrawings([])}>
              <Text style={styles.clearText}>مسح الرسومات</Text>
            </Pressable>
            <Text style={styles.sectionTitle}>أدوات الرسم</Text>
          </View>
          <View style={styles.wrapRow}>
            {DRAWING_TOOLS.map((tool) => (
              <Pressable
                key={tool.id}
                style={[styles.pill, activeTool === tool.id && styles.pillActive]}
                onPress={() => setActiveTool(tool.id)}
              >
                <Text style={styles.pillText}>{tool.label}</Text>
              </Pressable>
            ))}
          </View>
        </Card>

        {/* Technical Indicators */}
        <Card>
          <Text style={styles.sectionTitle}>المؤشرات الفنية</Text>
          <View style={styles.wrapRow}>
            {INDICATORS.map((ind) => (
              <Pressable
                key={ind.id}
                style={[styles.pill, enabledIndicators.has(ind.id) && styles.pillActive]}
                onPress={() => toggleIndicator(ind.id)}
              >
                <Text style={styles.pillText}>{ind.label}</Text>
              </Pressable>
            ))}
          </View>
        </Card>

        {/* Automatic Market Structure (SMC) Toggles */}
        <Card>
          <Text style={styles.sectionTitle}>تحليل هيكل السوق التلقائي (اضغط لشرح القاعدة)</Text>
          <View style={styles.wrapRow}>
            {SMC_OVERLAYS.map((ov) => (
              <Pressable
                key={ov.id}
                style={[styles.pill, enabledSMC.has(ov.id) && styles.pillActive]}
                onPress={() => toggleSMC(ov.id)}
              >
                <Text style={styles.pillText}>{ov.label}</Text>
              </Pressable>
            ))}
          </View>
          {smcZones.map((zone) => (
            <Pressable
              key={zone.id}
              style={styles.zoneRow}
              onPress={() => setSelectedZone(zone)}
            >
              <Text style={styles.zoneTitle}>{zone.titleAr}</Text>
              <Text style={styles.zoneDesc}>{zone.ruleExplanationAr}</Text>
            </Pressable>
          ))}
        </Card>

        <CopyrightFooter />
      </ScrollView>

      {/* Zone Explanation Modal */}
      <Modal visible={Boolean(selectedZone)} transparent animationType="fade">
        <View style={styles.modalBackdrop}>
          <View style={styles.modalBox}>
            <Text style={styles.sectionTitle}>{selectedZone?.titleAr}</Text>
            <Text style={styles.metaText}>{selectedZone?.ruleExplanationAr}</Text>
            <Text style={[styles.metaText, { color: COLORS.electricCyan, marginTop: 8 }]}>
              {selectedZone?.ruleExplanationEn}
            </Text>
            <Pressable
              style={styles.closeModalBtn}
              onPress={() => setSelectedZone(null)}
            >
              <Text style={styles.pillText}>إغلاق</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bgPrimary },
  scroll: { padding: SPACING.lg, paddingBottom: SPACING.xxl },
  input: {
    backgroundColor: COLORS.bgPrimary,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: 10,
    color: COLORS.textPrimary,
    textAlign: 'right',
    marginBottom: SPACING.sm,
  },
  rowScroll: { marginTop: SPACING.xs },
  wrapRow: {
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
    marginRight: SPACING.xs,
  },
  pillActive: {
    backgroundColor: COLORS.electricBlue,
    borderColor: COLORS.electricCyan,
  },
  pillText: { ...TYPOGRAPHY.micro, color: COLORS.textPrimary, fontWeight: '600' },
  rowBetween: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  symbolTitle: { ...TYPOGRAPHY.h2, color: COLORS.textPrimary, marginBottom: 4 },
  favBtn: {
    backgroundColor: COLORS.bgPrimary,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
  },
  favBtnText: { ...TYPOGRAPHY.caption, color: COLORS.warning },
  metaText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    textAlign: 'right',
    marginTop: SPACING.xs,
  },
  errorText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.bearish,
    textAlign: 'right',
    marginTop: SPACING.xs,
  },
  tfRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    marginTop: SPACING.md,
  },
  tfBtn: {
    backgroundColor: COLORS.bgPrimary,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
  },
  loadingText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.silver,
    textAlign: 'center',
    marginTop: SPACING.sm,
  },
  sectionTitle: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textPrimary,
    textAlign: 'right',
    marginBottom: SPACING.xs,
  },
  clearText: { ...TYPOGRAPHY.caption, color: COLORS.bearish },
  zoneRow: {
    marginTop: SPACING.sm,
    padding: SPACING.sm,
    backgroundColor: COLORS.bgPrimary,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
  },
  zoneTitle: { ...TYPOGRAPHY.caption, color: COLORS.electricCyan, fontWeight: '700', textAlign: 'right' },
  zoneDesc: { ...TYPOGRAPHY.micro, color: COLORS.textSecondary, textAlign: 'right', marginTop: 2 },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    justifyContent: 'center',
    padding: SPACING.lg,
  },
  modalBox: {
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.electricBlue,
    padding: SPACING.lg,
  },
  closeModalBtn: {
    marginTop: SPACING.lg,
    backgroundColor: COLORS.electricBlue,
    borderRadius: RADIUS.md,
    paddingVertical: 10,
    alignItems: 'center',
  },
});
