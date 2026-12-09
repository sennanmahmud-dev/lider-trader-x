import { MarketDataResponse, SMCOverlayId, Timeframe } from '../types/market';
import { calculateEMA, calculateRSI } from '../utils/indicators';
import { analyzeMarketStructure } from '../utils/smcAnalysis';

export interface LiderAIAnalysisReport {
  canAnalyze: boolean;
  symbol: string;
  timeframe: Timeframe;
  scenario: 'BUY' | 'SELL' | 'WAIT' | 'UNAVAILABLE';
  directionAr: string;
  structureSummaryAr: string;
  supportResistanceAr: string;
  smcFindingsAr: string[];
  entryScenarioAr: string;
  invalidationAr: string;
  stopLossConsiderationsAr: string;
  riskRewardNoteAr: string;
  disclaimerAr: string;
}

const ALL_SMC = new Set<SMCOverlayId>([
  'ORDER_BLOCKS',
  'FVG',
  'LIQUIDITY_ZONES',
  'EQUAL_HIGHS_LOWS',
  'LIQUIDITY_SWEEPS',
  'BOS',
  'CHOCH',
  'PREMIUM_DISCOUNT',
]);

export function generateLiderAIAnalysis(
  marketData: MarketDataResponse
): LiderAIAnalysisReport {
  const disclaimerAr =
    'هذا التحليل تعليمي مبني فقط على البيانات المتاحة وقواعد الهيكل السعري، ولا يضمن أي أرباح ولا ينفذ صفقات تلقائياً.';

  if (marketData.status === 'UNAVAILABLE' || marketData.candles.length < 20) {
    return {
      canAnalyze: false,
      symbol: marketData.symbol,
      timeframe: marketData.timeframe,
      scenario: 'UNAVAILABLE',
      directionAr: 'غير متاح',
      structureSummaryAr:
        'لا يمكن إتمام التحليل بشكل موثوق لأن بيانات السوق الفعلية غير متاحة أو غير مكتملة حالياً.',
      supportResistanceAr: 'غير متاح بدون بيانات شارت حقيقية.',
      smcFindingsAr: [],
      entryScenarioAr: 'الانتظار حتى تتوفر بيانات موثقة من المزود.',
      invalidationAr: 'لا ينطبق لعدم وجود بيانات.',
      stopLossConsiderationsAr: 'لا تدخل أي صفقة بناءً على تخمين أو بيانات منقطعة.',
      riskRewardNoteAr: 'غير متاح.',
      disclaimerAr,
    };
  }

  const candles = marketData.candles;
  const closes = candles.map((c) => c.close);
  const ema50 = calculateEMA(closes, Math.min(50, Math.floor(candles.length / 2)));
  const rsi = calculateRSI(candles, 14);
  const lastPrice = closes[closes.length - 1];
  const lastEma = ema50[ema50.length - 1];
  const lastRsi = rsi[rsi.length - 1];

  const smcZones = analyzeMarketStructure(candles, ALL_SMC);
  const bosBull = smcZones.some((z) => z.type === 'BOS' && z.direction === 'BULLISH');
  const chochBear = smcZones.some((z) => z.type === 'CHOCH' && z.direction === 'BEARISH');
  const recentHigh = Math.max(...candles.slice(-20).map((c) => c.high));
  const recentLow = Math.min(...candles.slice(-20).map((c) => c.low));

  const trendBullish = lastEma !== null && lastPrice > lastEma;
  let scenario: 'BUY' | 'SELL' | 'WAIT' = 'WAIT';

  if (trendBullish && bosBull && (lastRsi === null || lastRsi < 70)) {
    scenario = 'BUY';
  } else if (!trendBullish && chochBear && (lastRsi === null || lastRsi > 30)) {
    scenario = 'SELL';
  }

  return {
    canAnalyze: true,
    symbol: marketData.symbol,
    timeframe: marketData.timeframe,
    scenario,
    directionAr:
      scenario === 'BUY'
        ? 'ميل صاعد (BUY مشروط)'
        : scenario === 'SELL'
        ? 'ميل هابط (SELL مشروط)'
        : 'انتظار (WAIT) — عدم اكتمال شروط الدخول',
    structureSummaryAr: `السعر الحالي ${lastPrice.toFixed(5)} مقارنة بمتوسط EMA (${
      lastEma ? lastEma.toFixed(5) : 'N/A'
    }) ومؤشر RSI (${lastRsi ? lastRsi.toFixed(1) : 'N/A'}).`,
    supportResistanceAr: `أقرب مقاومة في آخر 20 شمعة: ${recentHigh.toFixed(
      5
    )} | أقرب دعم: ${recentLow.toFixed(5)}.`,
    smcFindingsAr:
      smcZones.length > 0
        ? smcZones.slice(0, 5).map((z) => `${z.titleAr}: ${z.ruleExplanationAr}`)
        : ['لم تُرصد مناطق OB أو FVG نشطة وفق القواعد الصارمة في النطاق الحالي.'],
    entryScenarioAr:
      scenario === 'BUY'
        ? 'سيناريو شراء تعليمي فقط عند إعادة اختبار منطقة دعم أو FVG صاعدة مع إغلاق تأكيدي.'
        : scenario === 'SELL'
        ? 'سيناريو بيع تعليمي فقط عند إعادة اختبار منطقة عرض/مقاومة مع إغلاق تأكيدي هابط.'
        : 'الانتظار (WAIT): الشروط الحالية لا توفر أفضلية واضحة أو السعر في منتصف النطاق.',
    invalidationAr:
      scenario === 'BUY'
        ? `يُبطَل السيناريو بإغلاق شمعة كاملة أسفل الدعم ${recentLow.toFixed(5)}.`
        : `يُبطَل السيناريو بإغلاق شمعة كاملة أعلى المقاومة ${recentHigh.toFixed(5)}.`,
    stopLossConsiderationsAr:
      'يُوضع وقف الخسارة خلف آخر نقطة إبطال هيكلية مع الالتزام بنسبة مخاطرة لا تتجاوز 1%-2%.',
    riskRewardNoteAr: 'استهدف نسبة عائد للمخاطرة لا تقل عن 1:2 قبل التفكير في أي دخول.',
    disclaimerAr,
  };
}
