export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
};

export const formatCurrencyCompact = (value: number): string => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    notation: 'compact',
    compactDisplay: 'short',
    maximumFractionDigits: 1,
  }).format(value);
};

export const parseCurrency = (value: string): number => {
  const cleaned = value
    .replace('R$', '')
    .replace(/\./g, '')
    .replace(',', '.')
    .trim();

  const parsed = parseFloat(cleaned);
  return Number.isNaN(parsed) ? 0 : parsed;
};

export const centsToUnits = (cents: number): number => {
  return Math.round(cents) / 100;
};

export const unitsToCents = (units: number): number => {
  return Math.round(units * 100);
};

export const safeSum = (...values: number[]): number => {
  const sum = values.reduce((acc, val) => {
    return acc + Math.round(val * 100);
  }, 0);

  return sum / 100;
};

export const safeSubtract = (minuend: number, subtrahend: number): number => {
  return safeSum(minuend, -subtrahend);
};

export const calculatePercentage = (value: number, percentage: number): number => {
  const result = (value * percentage) / 100;
  return Math.round(result * 100) / 100;
};

export const isValidMonetaryValue = (value: unknown): value is number => {
  if (typeof value !== 'number') return false;
  if (!Number.isFinite(value)) return false;
  if (value < 0) return false;
  if (value > 999999999.99) return false;

  const parts = value.toString().split('.');
  if (parts[1] && parts[1].length > 2) return false;

  return true;
};

export const formatPercentage = (value: number): string => {
  const formatted = new Intl.NumberFormat('pt-BR', {
    style: 'percent',
    minimumFractionDigits: 1,
    maximumFractionDigits: 2,
  }).format(value / 100);

  return value >= 0 ? `+${formatted}` : formatted;
};

export const getMonetaryValueClass = (value: number): string => {
  if (value > 0) return 'text-success';
  if (value < 0) return 'text-destructive';
  return 'text-muted-foreground';
};
