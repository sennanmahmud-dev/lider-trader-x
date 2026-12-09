import { MarketInstrument } from '../types/market';

export const MARKET_INSTRUMENTS: MarketInstrument[] = [
  // Forex
  {
    symbol: 'EUR/USD',
    displayName: 'EUR/USD',
    displayNameAr: 'اليورو / الدولار الأمريكي',
    category: 'Forex',
    supportsOTCFeed: true,
    verifiedSourceAvailable: true,
    sourceName: 'OTCFeed (Backend Proxy)',
  },
  {
    symbol: 'GBP/USD',
    displayName: 'GBP/USD',
    displayNameAr: 'الجنيه الإسترليني / الدولار الأمريكي',
    category: 'Forex',
    supportsOTCFeed: true,
    verifiedSourceAvailable: true,
    sourceName: 'OTCFeed (Backend Proxy)',
  },
  {
    symbol: 'USD/JPY',
    displayName: 'USD/JPY',
    displayNameAr: 'الدولار الأمريكي / الين الياباني',
    category: 'Forex',
    supportsOTCFeed: true,
    verifiedSourceAvailable: true,
    sourceName: 'OTCFeed (Backend Proxy)',
  },
  // Quotex OTC
  {
    symbol: 'EURUSD_OTC',
    displayName: 'EUR/USD (OTC)',
    displayNameAr: 'يورو / دولار (Quotex OTC)',
    category: 'Quotex OTC',
    supportsOTCFeed: true,
    verifiedSourceAvailable: true,
    sourceName: 'OTCFeed (Backend Proxy)',
  },
  {
    symbol: 'GBPUSD_OTC',
    displayName: 'GBP/USD (OTC)',
    displayNameAr: 'إسترليني / دولار (Quotex OTC)',
    category: 'Quotex OTC',
    supportsOTCFeed: true,
    verifiedSourceAvailable: true,
    sourceName: 'OTCFeed (Backend Proxy)',
  },
  // Quotex Global — ONLY when a verified source exists (currently unverified/unavailable)
  {
    symbol: 'EURUSD_QUOTEX_GLOBAL',
    displayName: 'EUR/USD (Quotex Global)',
    displayNameAr: 'يورو / دولار (Quotex Global)',
    category: 'Quotex Global',
    supportsOTCFeed: false,
    verifiedSourceAvailable: false,
    sourceName: 'Unverified',
    unavailableReasonAr:
      'بيانات Quotex Global غير متاحة حالياً لعدم توفر مصدر موثق ومعتمد. لا يتم استخدام مزود OTC كبديل.',
  },
  // Cryptocurrency
  {
    symbol: 'BTC/USD',
    displayName: 'BTC/USD',
    displayNameAr: 'بيتكوين / الدولار الأمريكي',
    category: 'Cryptocurrency',
    supportsOTCFeed: true,
    verifiedSourceAvailable: true,
    sourceName: 'OTCFeed (Backend Proxy)',
  },
  {
    symbol: 'ETH/USD',
    displayName: 'ETH/USD',
    displayNameAr: 'إيثريوم / الدولار الأمريكي',
    category: 'Cryptocurrency',
    supportsOTCFeed: true,
    verifiedSourceAvailable: true,
    sourceName: 'OTCFeed (Backend Proxy)',
  },
  // Stocks
  {
    symbol: 'AAPL',
    displayName: 'AAPL (Apple)',
    displayNameAr: 'سهم أبل (Apple)',
    category: 'Stocks',
    supportsOTCFeed: true,
    verifiedSourceAvailable: true,
    sourceName: 'OTCFeed (Backend Proxy)',
  },
  // Commodities
  {
    symbol: 'XAU/USD',
    displayName: 'XAU/USD (Gold)',
    displayNameAr: 'الذهب / الدولار الأمريكي',
    category: 'Commodities',
    supportsOTCFeed: true,
    verifiedSourceAvailable: true,
    sourceName: 'OTCFeed (Backend Proxy)',
  },
  // Indices
  {
    symbol: 'US100',
    displayName: 'US100 (Nasdaq)',
    displayNameAr: 'مؤشر ناسداك 100',
    category: 'Indices',
    supportsOTCFeed: true,
    verifiedSourceAvailable: true,
    sourceName: 'OTCFeed (Backend Proxy)',
  },
];
