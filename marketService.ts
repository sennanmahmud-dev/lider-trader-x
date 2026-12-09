import { MARKET_INSTRUMENTS } from '../data/markets';
import { MarketDataResponse, Timeframe } from '../types/market';
import { apiRequest } from './api';

export async function fetchMarketCandles(
  symbol: string,
  timeframe: Timeframe,
  token?: string | null
): Promise<MarketDataResponse> {
  const instrument = MARKET_INSTRUMENTS.find((m) => m.symbol === symbol);

  // Enforce strict rule: never use OTCFeed for Quotex Global without a verified source
  if (instrument && !instrument.verifiedSourceAvailable) {
    return {
      symbol,
      timeframe,
      status: 'UNAVAILABLE',
      source: instrument.sourceName,
      fetchedAt: null,
      isDelayed: false,
      candles: [],
      errorMessageAr:
        instrument.unavailableReasonAr ||
        'بيانات هذا السوق غير متوفرة حالياً لعدم وجود مصدر موثق.',
    };
  }

  const res = await apiRequest<MarketDataResponse>(
    `/api/market/candles?symbol=${encodeURIComponent(symbol)}&timeframe=${encodeURIComponent(
      timeframe
    )}`,
    { method: 'GET', token }
  );

  if (!res.ok || !res.data || !Array.isArray(res.data.candles)) {
    return {
      symbol,
      timeframe,
      status: 'UNAVAILABLE',
      source: 'OTCFeed (Backend Proxy)',
      fetchedAt: null,
      isDelayed: false,
      candles: [],
      errorMessageAr:
        res.errorAr ||
        'مزود بيانات السوق غير متاح حالياً. لا يتم عرض شموع أو أسعار وهمية.',
    };
  }

  return res.data;
}
