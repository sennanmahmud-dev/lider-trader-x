export type Timeframe = '1m' | '5m' | '15m' | '30m' | '1h' | '4h';

export type MarketCategory =
  | 'Forex'
  | 'Quotex OTC'
  | 'Quotex Global'
  | 'Cryptocurrency'
  | 'Stocks'
  | 'Commodities'
  | 'Indices';

export type DataFeedStatus = 'LIVE' | 'DELAYED' | 'UNAVAILABLE';

export interface Candle {
  timestamp: number; // Unix ms
  open: number;
  high: number;
  low: number;
  close: number;
  volume?: number;
}

export interface MarketInstrument {
  symbol: string;
  displayName: string;
  displayNameAr: string;
  category: MarketCategory;
  supportsOTCFeed: boolean;
  verifiedSourceAvailable: boolean;
  sourceName: string;
  unavailableReasonAr?: string;
}

export interface MarketDataResponse {
  symbol: string;
  timeframe: Timeframe;
  status: DataFeedStatus;
  source: string;
  fetchedAt: string | null; // ISO timestamp
  isDelayed: boolean;
  candles: Candle[];
  errorMessageAr?: string;
}

export type IndicatorId = 'RSI' | 'MACD' | 'BOLLINGER' | 'SMA_20' | 'EMA_50';

export type SMCOverlayId =
  | 'ORDER_BLOCKS'
  | 'FVG'
  | 'LIQUIDITY_ZONES'
  | 'EQUAL_HIGHS_LOWS'
  | 'LIQUIDITY_SWEEPS'
  | 'BOS'
  | 'CHOCH'
  | 'PREMIUM_DISCOUNT'
  | 'SUPPLY_DEMAND';

export interface SMCZone {
  id: string;
  type: SMCOverlayId;
  direction: 'BULLISH' | 'BEARISH' | 'NEUTRAL';
  startIndex: number;
  endIndex: number;
  priceHigh: number;
  priceLow: number;
  mitigationStatus?: 'UNMITIGATED' | 'PARTIAL' | 'FULL';
  titleAr: string;
  ruleExplanationAr: string;
  ruleExplanationEn: string;
}

export type DrawingToolType =
  | 'NONE'
  | 'HORIZONTAL_LINE'
  | 'TRENDLINE'
  | 'RECTANGLE'
  | 'SUPPORT_RESISTANCE';

export interface ChartDrawing {
  id: string;
  type: Exclude<DrawingToolType, 'NONE'>;
  startIndex: number;
  endIndex: number;
  startPrice: number;
  endPrice: number;
  label?: string;
}
