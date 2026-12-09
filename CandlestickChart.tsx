import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Line, Rect, Text as SvgText } from 'react-native-svg';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme/tokens';
import {
  Candle,
  ChartDrawing,
  DrawingToolType,
  IndicatorId,
  SMCZone,
} from '../types/market';
import {
  calculateBollingerBands,
  calculateMACD,
  calculateRSI,
  calculateSMA,
} from '../utils/indicators';

interface CandlestickChartProps {
  candles: Candle[];
  enabledIndicators: Set<IndicatorId>;
  smcZones: SMCZone[];
  activeTool: DrawingToolType;
  drawings: ChartDrawing[];
  onAddDrawing: (drawing: ChartDrawing) => void;
  onSelectZone: (zone: SMCZone) => void;
  isFullscreen?: boolean;
  onToggleFullscreen?: () => void;
}

export function CandlestickChart({
  candles,
  enabledIndicators,
  smcZones,
  activeTool,
  drawings,
  onAddDrawing,
  onSelectZone,
  isFullscreen = false,
  onToggleFullscreen,
}: CandlestickChartProps) {
  const [zoomCount, setZoomCount] = useState(40);
  const [panOffset, setPanOffset] = useState(0);
  const [crosshairIdx, setCrosshairIdx] = useState<number | null>(null);
  const [pendingPoint, setPendingPoint] = useState<{ index: number; price: number } | null>(
    null
  );

  const chartWidth = 340;
  const chartHeight = isFullscreen ? 380 : 240;
  const padTop = 16;
  const padBottom = 20;

  const visibleStart = Math.max(0, candles.length - zoomCount - panOffset);
  const visibleEnd = Math.max(visibleStart + 1, candles.length - panOffset);
  const visibleCandles = candles.slice(visibleStart, visibleEnd);

  const { minPrice, maxPrice } = useMemo(() => {
    if (visibleCandles.length === 0) return { minPrice: 0, maxPrice: 1 };
    let min = Infinity;
    let max = -Infinity;
    for (const c of visibleCandles) {
      if (c.low < min) min = c.low;
      if (c.high > max) max = c.high;
    }
    const pad = (max - min) * 0.08 || 0.001;
    return { minPrice: min - pad, maxPrice: max + pad };
  }, [visibleCandles]);

  const sma20 = useMemo(
    () =>
      enabledIndicators.has('SMA_20')
        ? calculateSMA(
            candles.map((c) => c.close),
            20
          )
        : [],
    [candles, enabledIndicators]
  );

  const bollinger = useMemo(
    () =>
      enabledIndicators.has('BOLLINGER')
        ? calculateBollingerBands(candles, 20, 2)
        : [],
    [candles, enabledIndicators]
  );

  const rsi = useMemo(
    () => (enabledIndicators.has('RSI') ? calculateRSI(candles, 14) : []),
    [candles, enabledIndicators]
  );

  const macd = useMemo(
    () => (enabledIndicators.has('MACD') ? calculateMACD(candles) : []),
    [candles, enabledIndicators]
  );

  if (candles.length === 0) {
    return (
      <View style={styles.emptyBox}>
        <Text style={styles.emptyTitle}>بيانات الرسم البياني غير متاحة</Text>
        <Text style={styles.emptySub}>
          لا يتم عرض شموع وهمية عند انقطاع المزود أو عدم توفر مصدر موثق.
        </Text>
      </View>
    );
  }

  const priceToY = (price: number) => {
    const ratio = (price - minPrice) / (maxPrice - minPrice || 1);
    return chartHeight - padBottom - ratio * (chartHeight - padTop - padBottom);
  };

  const stepX = chartWidth / Math.max(visibleCandles.length, 1);
  const candleWidth = Math.max(3, stepX * 0.65);

  const handleTapCandle = (localIdx: number) => {
    const globalIdx = visibleStart + localIdx;
    const candle = candles[globalIdx];
    if (!candle) return;
    setCrosshairIdx(globalIdx);

    if (activeTool === 'NONE') return;

    if (activeTool === 'HORIZONTAL_LINE' || activeTool === 'SUPPORT_RESISTANCE') {
      onAddDrawing({
        id: `draw-${Date.now()}`,
        type: activeTool,
        startIndex: 0,
        endIndex: candles.length - 1,
        startPrice: candle.close,
        endPrice: candle.close,
        label: activeTool === 'SUPPORT_RESISTANCE' ? 'SNR' : 'H-Line',
      });
      return;
    }

    if (!pendingPoint) {
      setPendingPoint({ index: globalIdx, price: candle.close });
    } else {
      onAddDrawing({
        id: `draw-${Date.now()}`,
        type: activeTool,
        startIndex: pendingPoint.index,
        endIndex: globalIdx,
        startPrice: pendingPoint.price,
        endPrice: candle.close,
      });
      setPendingPoint(null);
    }
  };

  const selectedCandle = crosshairIdx !== null ? candles[crosshairIdx] : null;
  const lastRsi = rsi[rsi.length - 1];
  const lastMacd = macd[macd.length - 1];

  return (
    <View style={styles.container}>
      {/* Toolbar: Zoom, Pan, Fullscreen */}
      <View style={styles.toolbar}>
        <Pressable
          style={styles.toolBtn}
          onPress={() => setZoomCount((z) => Math.max(15, z - 10))}
        >
          <Text style={styles.toolBtnText}>+ تقريب</Text>
        </Pressable>
        <Pressable
          style={styles.toolBtn}
          onPress={() => setZoomCount((z) => Math.min(120, z + 10))}
        >
          <Text style={styles.toolBtnText}>- تبعيد</Text>
        </Pressable>
        <Pressable
          style={styles.toolBtn}
          onPress={() => setPanOffset((p) => Math.min(Math.max(0, candles.length - 15), p + 5))}
        >
          <Text style={styles.toolBtnText}>السابق</Text>
        </Pressable>
        <Pressable
          style={styles.toolBtn}
          onPress={() => setPanOffset((p) => Math.max(0, p - 5))}
        >
          <Text style={styles.toolBtnText}>الأحدث</Text>
        </Pressable>
        {onToggleFullscreen ? (
          <Pressable style={styles.toolBtn} onPress={onToggleFullscreen}>
            <Text style={styles.toolBtnText}>
              {isFullscreen ? 'تصغير' : 'ملء الشاشة'}
            </Text>
          </Pressable>
        ) : null}
      </View>

      {/* Crosshair Readout */}
      {selectedCandle ? (
        <View style={styles.crosshairBar}>
          <Text style={styles.crosshairText}>
            O: {selectedCandle.open.toFixed(4)} | H: {selectedCandle.high.toFixed(4)} | L:{' '}
            {selectedCandle.low.toFixed(4)} | C: {selectedCandle.close.toFixed(4)}
          </Text>
        </View>
      ) : null}

      {/* SVG Candlestick Canvas */}
      <Svg width="100%" height={chartHeight} viewBox={`0 0 ${chartWidth} ${chartHeight}`}>
        {/* SMC Zones */}
        {smcZones.map((zone) => {
          const x1 = Math.max(0, (zone.startIndex - visibleStart) * stepX);
          const x2 = Math.min(chartWidth, (zone.endIndex - visibleStart + 1) * stepX);
          if (x2 <= 0 || x1 >= chartWidth) return null;
          const yTop = priceToY(zone.priceHigh);
          const yBot = priceToY(zone.priceLow);
          const color =
            zone.direction === 'BULLISH'
              ? 'rgba(16, 185, 129, 0.18)'
              : zone.direction === 'BEARISH'
              ? 'rgba(239, 68, 68, 0.18)'
              : 'rgba(56, 189, 248, 0.18)';

          return (
            <Rect
              key={zone.id}
              x={x1}
              y={Math.min(yTop, yBot)}
              width={Math.max(4, x2 - x1)}
              height={Math.max(2, Math.abs(yBot - yTop))}
              fill={color}
              stroke={
                zone.direction === 'BULLISH' ? COLORS.bullish : COLORS.bearish
              }
              strokeWidth={0.8}
              onPress={() => onSelectZone(zone)}
            />
          );
        })}

        {/* User Drawings */}
        {drawings.map((d) => {
          const y1 = priceToY(d.startPrice);
          const y2 = priceToY(d.endPrice);
          if (d.type === 'HORIZONTAL_LINE' || d.type === 'SUPPORT_RESISTANCE') {
            return (
              <Line
                key={d.id}
                x1={0}
                y1={y1}
                x2={chartWidth}
                y2={y1}
                stroke={
                  d.type === 'SUPPORT_RESISTANCE' ? COLORS.warning : COLORS.electricCyan
                }
                strokeWidth={1.5}
                strokeDasharray="4,3"
              />
            );
          }
          const x1 = (d.startIndex - visibleStart) * stepX;
          const x2 = (d.endIndex - visibleStart) * stepX;
          if (d.type === 'RECTANGLE') {
            return (
              <Rect
                key={d.id}
                x={Math.min(x1, x2)}
                y={Math.min(y1, y2)}
                width={Math.max(4, Math.abs(x2 - x1))}
                height={Math.max(4, Math.abs(y2 - y1))}
                fill="rgba(37, 99, 235, 0.2)"
                stroke={COLORS.electricCyan}
                strokeWidth={1}
              />
            );
          }
          return (
            <Line
              key={d.id}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={COLORS.electricCyan}
              strokeWidth={1.5}
            />
          );
        })}

        {/* Candlesticks + Indicators */}
        {visibleCandles.map((c, idx) => {
          const globalIdx = visibleStart + idx;
          const xCenter = idx * stepX + stepX / 2;
          const isBull = c.close >= c.open;
          const color = isBull ? COLORS.bullish : COLORS.bearish;
          const yHigh = priceToY(c.high);
          const yLow = priceToY(c.low);
          const yOpen = priceToY(c.open);
          const yClose = priceToY(c.close);
          const bodyTop = Math.min(yOpen, yClose);
          const bodyHeight = Math.max(2, Math.abs(yOpen - yClose));

          return (
            <React.Fragment key={c.timestamp}>
              <Line
                x1={xCenter}
                y1={yHigh}
                x2={xCenter}
                y2={yLow}
                stroke={color}
                strokeWidth={1.2}
              />
              <Rect
                x={xCenter - candleWidth / 2}
                y={bodyTop}
                width={candleWidth}
                height={bodyHeight}
                fill={color}
                onPress={() => handleTapCandle(idx)}
              />
              {enabledIndicators.has('SMA_20') &&
              idx > 0 &&
              sma20[globalIdx] !== null &&
              sma20[globalIdx - 1] !== null ? (
                <Line
                  x1={(idx - 1) * stepX + stepX / 2}
                  y1={priceToY(sma20[globalIdx - 1] as number)}
                  x2={xCenter}
                  y2={priceToY(sma20[globalIdx] as number)}
                  stroke={COLORS.warning}
                  strokeWidth={1.2}
                />
              ) : null}
              {enabledIndicators.has('BOLLINGER') &&
              idx > 0 &&
              bollinger[globalIdx]?.upper !== null &&
              bollinger[globalIdx - 1]?.upper !== null ? (
                <>
                  <Line
                    x1={(idx - 1) * stepX + stepX / 2}
                    y1={priceToY(bollinger[globalIdx - 1].upper as number)}
                    x2={xCenter}
                    y2={priceToY(bollinger[globalIdx].upper as number)}
                    stroke={COLORS.electricCyan}
                    strokeWidth={0.9}
                  />
                  <Line
                    x1={(idx - 1) * stepX + stepX / 2}
                    y1={priceToY(bollinger[globalIdx - 1].lower as number)}
                    x2={xCenter}
                    y2={priceToY(bollinger[globalIdx].lower as number)}
                    stroke={COLORS.electricCyan}
                    strokeWidth={0.9}
                  />
                </>
              ) : null}
            </React.Fragment>
          );
        })}

        {/* Crosshair Line */}
        {crosshairIdx !== null &&
        crosshairIdx >= visibleStart &&
        crosshairIdx < visibleEnd ? (
          <Line
            x1={(crosshairIdx - visibleStart) * stepX + stepX / 2}
            y1={0}
            x2={(crosshairIdx - visibleStart) * stepX + stepX / 2}
            y2={chartHeight}
            stroke={COLORS.silver}
            strokeWidth={0.8}
            strokeDasharray="3,3"
          />
        ) : null}

        <SvgText x={6} y={14} fill={COLORS.textMuted} fontSize={10}>
          {maxPrice.toFixed(4)}
        </SvgText>
        <SvgText x={6} y={chartHeight - 6} fill={COLORS.textMuted} fontSize={10}>
          {minPrice.toFixed(4)}
        </SvgText>
      </Svg>

      {/* Oscillator Summary */}
      {(enabledIndicators.has('RSI') || enabledIndicators.has('MACD')) && (
        <View style={styles.oscRow}>
          {enabledIndicators.has('RSI') ? (
            <Text style={styles.oscText}>
              RSI (14): {lastRsi !== null && lastRsi !== undefined ? lastRsi.toFixed(2) : 'N/A'}
            </Text>
          ) : null}
          {enabledIndicators.has('MACD') ? (
            <Text style={styles.oscText}>
              MACD: {lastMacd?.macd !== null && lastMacd?.macd !== undefined ? lastMacd.macd.toFixed(5) : 'N/A'}
            </Text>
          ) : null}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.charcoal,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    padding: SPACING.sm,
  },
  toolbar: {
    flexDirection: 'row-reverse',
    flexWrap: 'wrap',
    gap: SPACING.xs,
    marginBottom: SPACING.sm,
  },
  toolBtn: {
    backgroundColor: COLORS.bgElevated,
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
  },
  toolBtnText: {
    ...TYPOGRAPHY.micro,
    color: COLORS.silver,
  },
  crosshairBar: {
    backgroundColor: COLORS.bgPrimary,
    padding: 6,
    borderRadius: RADIUS.sm,
    marginBottom: SPACING.xs,
  },
  crosshairText: {
    ...TYPOGRAPHY.micro,
    color: COLORS.electricCyan,
    textAlign: 'center',
  },
  oscRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-around',
    paddingTop: SPACING.xs,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSubtle,
  },
  oscText: {
    ...TYPOGRAPHY.micro,
    color: COLORS.silver,
  },
  emptyBox: {
    padding: SPACING.xl,
    alignItems: 'center',
    backgroundColor: COLORS.charcoal,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
  },
  emptyTitle: {
    ...TYPOGRAPHY.h3,
    color: COLORS.bearish,
    marginBottom: SPACING.xs,
  },
  emptySub: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
});
