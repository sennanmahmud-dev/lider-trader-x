export const COLORS = {
  // Primary dark navy, graphite, charcoal
  bgPrimary: '#070D19',
  bgSecondary: '#0D1526',
  bgCard: '#121C30',
  bgElevated: '#18243C',
  graphite: '#1E293B',
  charcoal: '#0F172A',

  // Borders & dividers
  borderSubtle: '#1E2D4A',
  borderActive: '#2563EB',

  // Metallic silver & typography
  silver: '#C8D1E0',
  textPrimary: '#F1F5F9',
  textSecondary: '#94A3B8',
  textMuted: '#64748B',

  // Electric blue highlights
  electricBlue: '#2563EB',
  electricCyan: '#38BDF8',
  electricGlow: 'rgba(37, 99, 235, 0.18)',

  // Semantic trading & status colors
  bullish: '#10B981',
  bullishSoft: 'rgba(16, 185, 129, 0.15)',
  bearish: '#EF4444',
  bearishSoft: 'rgba(239, 68, 68, 0.15)',
  warning: '#F59E0B',
  warningSoft: 'rgba(245, 158, 11, 0.15)',
  unavailable: '#64748B',
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
} as const;

export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 999,
} as const;

export const TYPOGRAPHY = {
  h1: { fontSize: 24, fontWeight: '700' as const, lineHeight: 34 },
  h2: { fontSize: 20, fontWeight: '700' as const, lineHeight: 30 },
  h3: { fontSize: 17, fontWeight: '600' as const, lineHeight: 26 },
  body: { fontSize: 15, fontWeight: '400' as const, lineHeight: 24 },
  caption: { fontSize: 13, fontWeight: '400' as const, lineHeight: 20 },
  micro: { fontSize: 11, fontWeight: '500' as const, lineHeight: 16 },
} as const;
