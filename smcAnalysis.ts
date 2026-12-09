import { Candle, SMCOverlayId, SMCZone } from '../types/market';

/**
 * Rule-based Smart Money Concepts (SMC) & Market Structure detector.
 * Every detected zone includes an explicit Arabic & English explanation of the exact rule
 * that triggered it, so no automatic analysis is presented without transparent criteria.
 */
export function analyzeMarketStructure(
  candles: Candle[],
  enabledOverlays: Set<SMCOverlayId>
): SMCZone[] {
  if (candles.length < 5) return [];
  const zones: SMCZone[] = [];

  // 1. Swing Highs & Swing Lows (3-bar fractal)
  const swingHighs: { index: number; price: number }[] = [];
  const swingLows: { index: number; price: number }[] = [];

  for (let i = 1; i < candles.length - 1; i++) {
    if (candles[i].high > candles[i - 1].high && candles[i].high > candles[i + 1].high) {
      swingHighs.push({ index: i, price: candles[i].high });
    }
    if (candles[i].low < candles[i - 1].low && candles[i].low < candles[i + 1].low) {
      swingLows.push({ index: i, price: candles[i].low });
    }
  }

  // 2. Fair Value Gaps (FVG) — 3-candle imbalance
  if (enabledOverlays.has('FVG')) {
    for (let i = 2; i < candles.length; i++) {
      const c1 = candles[i - 2];
      const c3 = candles[i];

      // Bullish FVG: c1.high < c3.low
      if (c1.high < c3.low) {
        const subsequentLows = candles.slice(i + 1).map((c) => c.low);
        const minAfter = subsequentLows.length > 0 ? Math.min(...subsequentLows) : Infinity;
        const mitigationStatus =
          minAfter <= c1.high ? 'FULL' : minAfter < c3.low ? 'PARTIAL' : 'UNMITIGATED';

        zones.push({
          id: `fvg-bull-${i}`,
          type: 'FVG',
          direction: 'BULLISH',
          startIndex: i - 2,
          endIndex: candles.length - 1,
          priceHigh: c3.low,
          priceLow: c1.high,
          mitigationStatus,
          titleAr: 'فجوة قيمة عادلة صاعدة (Bullish FVG)',
          ruleExplanationAr:
            'تم رصد اختلال سعري من 3 شموع: قمة الشمعة الأولى أقل من قاع الشمعة الثالثة، مما يترك فجوة سيولة صاعدة.',
          ruleExplanationEn:
            '3-candle imbalance: Candle 1 high is strictly below Candle 3 low.',
        });
      }

      // Bearish FVG: c1.low > c3.high
      if (c1.low > c3.high) {
        const subsequentHighs = candles.slice(i + 1).map((c) => c.high);
        const maxAfter = subsequentHighs.length > 0 ? Math.max(...subsequentHighs) : -Infinity;
        const mitigationStatus =
          maxAfter >= c1.low ? 'FULL' : maxAfter > c3.high ? 'PARTIAL' : 'UNMITIGATED';

        zones.push({
          id: `fvg-bear-${i}`,
          type: 'FVG',
          direction: 'BEARISH',
          startIndex: i - 2,
          endIndex: candles.length - 1,
          priceHigh: c1.low,
          priceLow: c3.high,
          mitigationStatus,
          titleAr: 'فجوة قيمة عادلة هابطة (Bearish FVG)',
          ruleExplanationAr:
            'تم رصد اختلال سعري من 3 شموع: قاع الشمعة الأولى أعلى من قمة الشمعة الثالثة، مما يترك فجوة سيولة هابطة.',
          ruleExplanationEn:
            '3-candle imbalance: Candle 1 low is strictly above Candle 3 high.',
        });
      }
    }
  }

  // 3. Order Blocks (OB) & Supply/Demand
  if (enabledOverlays.has('ORDER_BLOCKS') || enabledOverlays.has('SUPPLY_DEMAND')) {
    for (let i = 1; i < candles.length - 2; i++) {
      const prev = candles[i];
      const next = candles[i + 1];
      const next2 = candles[i + 2];

      const isBearishPrev = prev.close < prev.open;
      const isStrongBullishImpulse =
        next.close > next.open && next2.close > next2.open && next2.close > prev.high;

      if (isBearishPrev && isStrongBullishImpulse) {
        if (enabledOverlays.has('ORDER_BLOCKS')) {
          zones.push({
            id: `ob-bull-${i}`,
            type: 'ORDER_BLOCKS',
            direction: 'BULLISH',
            startIndex: i,
            endIndex: candles.length - 1,
            priceHigh: prev.high,
            priceLow: prev.low,
            titleAr: 'أوردر بلوك صاعد (Bullish Order Block)',
            ruleExplanationAr:
              'آخر شمعة هابطة قبل اندفاع صاعد قوي كسر قمتها وأغلق أعلاها.',
            ruleExplanationEn:
              'Last bearish candle before a strong bullish displacement closing above its high.',
          });
        }
        if (enabledOverlays.has('SUPPLY_DEMAND')) {
          zones.push({
            id: `demand-${i}`,
            type: 'SUPPLY_DEMAND',
            direction: 'BULLISH',
            startIndex: i,
            endIndex: candles.length - 1,
            priceHigh: prev.open,
            priceLow: prev.low,
            titleAr: 'منطقة طلب (Demand Zone)',
            ruleExplanationAr:
              'منطقة تجميع شرائي انطلق منها السعر بزخم صعودي واضح.',
            ruleExplanationEn: 'Demand base preceding strong upward price expansion.',
          });
        }
      }

      const isBullishPrev = prev.close > prev.open;
      const isStrongBearishImpulse =
        next.close < next.open && next2.close < next2.open && next2.close < prev.low;

      if (isBullishPrev && isStrongBearishImpulse) {
        if (enabledOverlays.has('ORDER_BLOCKS')) {
          zones.push({
            id: `ob-bear-${i}`,
            type: 'ORDER_BLOCKS',
            direction: 'BEARISH',
            startIndex: i,
            endIndex: candles.length - 1,
            priceHigh: prev.high,
            priceLow: prev.low,
            titleAr: 'أوردر بلوك هابط (Bearish Order Block)',
            ruleExplanationAr:
              'آخر شمعة صاعدة قبل هبوط اندفاعي قوي كسر قاعها وأغلق أسفله.',
            ruleExplanationEn:
              'Last bullish candle before a strong bearish displacement closing below its low.',
          });
        }
        if (enabledOverlays.has('SUPPLY_DEMAND')) {
          zones.push({
            id: `supply-${i}`,
            type: 'SUPPLY_DEMAND',
            direction: 'BEARISH',
            startIndex: i,
            endIndex: candles.length - 1,
            priceHigh: prev.high,
            priceLow: prev.open,
            titleAr: 'منطقة عرض (Supply Zone)',
            ruleExplanationAr:
              'منطقة تصريف بيعي هبط منها السعر بزخم هبوطي واضح.',
            ruleExplanationEn: 'Supply base preceding strong downward price expansion.',
          });
        }
      }
    }
  }

  // 4. Equal Highs / Equal Lows & Liquidity Zones
  if (enabledOverlays.has('EQUAL_HIGHS_LOWS') || enabledOverlays.has('LIQUIDITY_ZONES')) {
    const toleranceRatio = 0.0008;
    for (let i = 0; i < swingHighs.length - 1; i++) {
      const a = swingHighs[i];
      const b = swingHighs[i + 1];
      if (Math.abs(a.price - b.price) / a.price <= toleranceRatio) {
        zones.push({
          id: `eqh-${a.index}-${b.index}`,
          type: enabledOverlays.has('EQUAL_HIGHS_LOWS') ? 'EQUAL_HIGHS_LOWS' : 'LIQUIDITY_ZONES',
          direction: 'BEARISH',
          startIndex: a.index,
          endIndex: candles.length - 1,
          priceHigh: Math.max(a.price, b.price),
          priceLow: Math.min(a.price, b.price),
          titleAr: 'قمم متساوية / سيولة شرائية (Equal Highs / BSL)',
          ruleExplanationAr:
            'قمتان متقاربتان سعرياً تتجمع فوقهما أوامر وقف الخسارة (Buy-Side Liquidity).',
          ruleExplanationEn:
            'Two swing highs within 0.08% tolerance indicating resting buy-side liquidity.',
        });
      }
    }

    for (let i = 0; i < swingLows.length - 1; i++) {
      const a = swingLows[i];
      const b = swingLows[i + 1];
      if (Math.abs(a.price - b.price) / a.price <= toleranceRatio) {
        zones.push({
          id: `eql-${a.index}-${b.index}`,
          type: enabledOverlays.has('EQUAL_HIGHS_LOWS') ? 'EQUAL_HIGHS_LOWS' : 'LIQUIDITY_ZONES',
          direction: 'BULLISH',
          startIndex: a.index,
          endIndex: candles.length - 1,
          priceHigh: Math.max(a.price, b.price),
          priceLow: Math.min(a.price, b.price),
          titleAr: 'قيعان متساوية / سيولة بيعية (Equal Lows / SSL)',
          ruleExplanationAr:
            'قاعان متقاربان سعرياً تتجمع أسفلهما أوامر وقف الخسارة (Sell-Side Liquidity).',
          ruleExplanationEn:
            'Two swing lows within 0.08% tolerance indicating resting sell-side liquidity.',
        });
      }
    }
  }

  // 5. Liquidity Sweeps
  if (enabledOverlays.has('LIQUIDITY_SWEEPS')) {
    for (const sh of swingHighs) {
      for (let j = sh.index + 1; j < candles.length; j++) {
        if (candles[j].high > sh.price && candles[j].close < sh.price) {
          zones.push({
            id: `sweep-h-${sh.index}-${j}`,
            type: 'LIQUIDITY_SWEEPS',
            direction: 'BEARISH',
            startIndex: sh.index,
            endIndex: j,
            priceHigh: candles[j].high,
            priceLow: sh.price,
            titleAr: 'سحب سيولة علوي (Buy-Side Liquidity Sweep)',
            ruleExplanationAr:
              'تجاوز الذيل العلوي للشمعة القمة السابقة ثم عاد الإغلاق أسفلها، مما يشير إلى سحب سيولة.',
            ruleExplanationEn:
              'Wick pierced above prior swing high while candle body closed back below it.',
          });
          break;
        }
      }
    }
  }

  // 6. BOS & CHoCH
  if (enabledOverlays.has('BOS') || enabledOverlays.has('CHOCH')) {
    if (swingHighs.length >= 2 && swingLows.length >= 2) {
      const lastHigh = swingHighs[swingHighs.length - 1];
      const prevHigh = swingHighs[swingHighs.length - 2];
      const lastLow = swingLows[swingLows.length - 1];
      const lastCandle = candles[candles.length - 1];

      if (enabledOverlays.has('BOS') && lastCandle.close > lastHigh.price && lastHigh.price > prevHigh.price) {
        zones.push({
          id: `bos-bull-${lastHigh.index}`,
          type: 'BOS',
          direction: 'BULLISH',
          startIndex: lastHigh.index,
          endIndex: candles.length - 1,
          priceHigh: lastHigh.price,
          priceLow: lastHigh.price,
          titleAr: 'كسر هيكل صاعد (Bullish BOS)',
          ruleExplanationAr:
            'إغلاق شمعة أعلى آخر قمة هيكلية في اتجاه صاعد يؤكد استمرار الهيكل الصاعد.',
          ruleExplanationEn:
            'Candle close above the latest higher swing high confirming bullish continuation.',
        });
      }

      if (enabledOverlays.has('CHOCH') && lastCandle.close < lastLow.price && lastHigh.price > prevHigh.price) {
        zones.push({
          id: `choch-bear-${lastLow.index}`,
          type: 'CHOCH',
          direction: 'BEARISH',
          startIndex: lastLow.index,
          endIndex: candles.length - 1,
          priceHigh: lastLow.price,
          priceLow: lastLow.price,
          titleAr: 'تغير شخصية الاتجاه (Bearish CHoCH)',
          ruleExplanationAr:
            'كسر وإغلاق أسفل آخر قاع هيكلي صاعد، مما ينبه لاحتمال تغير الاتجاه.',
          ruleExplanationEn:
            'Close below the last protected higher low signaling potential structural shift.',
        });
      }
    }
  }

  // 7. Premium & Discount (50% Equilibrium of visible range)
  if (enabledOverlays.has('PREMIUM_DISCOUNT')) {
    const high = Math.max(...candles.map((c) => c.high));
    const low = Math.min(...candles.map((c) => c.low));
    const equilibrium = (high + low) / 2;
    zones.push({
      id: 'premium-zone',
      type: 'PREMIUM_DISCOUNT',
      direction: 'BEARISH',
      startIndex: 0,
      endIndex: candles.length - 1,
      priceHigh: high,
      priceLow: equilibrium,
      titleAr: 'منطقة البريميوم (Premium Zone > 50%)',
      ruleExplanationAr:
        'النصف العلوي من النطاق السعري (أعلى من 50% توازن)، وتُفضّل فيه صفقات البيع وفق هيكل السوق.',
      ruleExplanationEn: 'Upper 50% of dealing range above equilibrium.',
    });
    zones.push({
      id: 'discount-zone',
      type: 'PREMIUM_DISCOUNT',
      direction: 'BULLISH',
      startIndex: 0,
      endIndex: candles.length - 1,
      priceHigh: equilibrium,
      priceLow: low,
      titleAr: 'منطقة الديسكاونت (Discount Zone < 50%)',
      ruleExplanationAr:
        'النصف السفلي من النطاق السعري (أدنى من 50% توازن)، وتُفضّل فيه صفقات الشراء وفق هيكل السوق.',
      ruleExplanationEn: 'Lower 50% of dealing range below equilibrium.',
    });
  }

  return zones;
}
