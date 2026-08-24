export const colors = {
  background: '#F4F7FA',
  surface: '#FFFFFF',
  primary: '#123B5D',
  primarySoft: '#EAF1F6',
  accent: '#48D597',
  accentSoft: '#E7FAF1',
  income: '#20B875',
  incomeSoft: '#E8F8F1',
  expense: '#F0646E',
  expenseSoft: '#FFF0F1',
  warning: '#F4B942',
  text: '#172033',
  muted: '#758095',
  border: '#E4EAF0',
  white: '#FFFFFF',
  black: '#0D1726',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const radius = {
  sm: 10,
  md: 14,
  lg: 20,
  xl: 28,
  pill: 999,
} as const;

export const shadow = {
  shadowColor: '#24445E',
  shadowOffset: { width: 0, height: 6 },
  shadowOpacity: 0.08,
  shadowRadius: 18,
  elevation: 3,
} as const;
