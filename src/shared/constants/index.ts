/**
 * Constantes da Aplicação
 */

export const APP_CONFIG = {
  name: 'Conta Digital',
  version: '1.0.0',
  apiBaseUrl: '/api/v1',
  environment: 'development' as const,
} as const;

export const TRANSACTION_CATEGORIES = [
  { value: 'salary', label: 'Salário', type: 'income' as const },
  { value: 'freelance', label: 'Freelance', type: 'income' as const },
  { value: 'investment', label: 'Investimento', type: 'income' as const },
  { value: 'transfer', label: 'Transferência', type: 'income' as const },
  { value: 'housing', label: 'Moradia', type: 'expense' as const },
  { value: 'food', label: 'Alimentação', type: 'expense' as const },
  { value: 'transport', label: 'Transporte', type: 'expense' as const },
  { value: 'entertainment', label: 'Entretenimento', type: 'expense' as const },
  { value: 'health', label: 'Saúde', type: 'expense' as const },
  { value: 'utilities', label: 'Utilidades', type: 'expense' as const },
  { value: 'shopping', label: 'Compras', type: 'expense' as const },
  { value: 'education', label: 'Educação', type: 'expense' as const },
  { value: 'insurance', label: 'Seguros', type: 'expense' as const },
  { value: 'other', label: 'Outros', type: 'expense' as const },
] as const;

export const PAGINATION_DEFAULTS = {
  page: 1,
  limit: 10,
  sortBy: 'date' as const,
  sortOrder: 'desc' as const,
} as const;

export const DATE_FORMATS = {
  display: 'dd/MM/yyyy',
  displayWithTime: "dd/MM/yyyy 'às' HH:mm",
  iso: "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'",
  input: 'yyyy-MM-dd',
} as const;

export const CURRENCY_CONFIG = {
  code: 'BRL',
  symbol: 'R$',
  locale: 'pt-BR',
  minFractionDigits: 2,
  maxFractionDigits: 2,
} as const;

export const API_ENDPOINTS = {
  transactions: '/api/transactions',
  accounts: '/api/accounts',
  auth: '/api/auth',
  summary: '/api/accounts/summary',
} as const;

export const QUERY_KEYS = {
  transactions: {
    all: ['transactions'] as const,
    lists: () => [...QUERY_KEYS.transactions.all, 'list'] as const,
    list: (filters: Record<string, unknown>) => [...QUERY_KEYS.transactions.lists(), filters] as const,
    details: () => [...QUERY_KEYS.transactions.all, 'detail'] as const,
    detail: (id: string) => [...QUERY_KEYS.transactions.details(), id] as const,
  },
  accounts: {
    all: ['accounts'] as const,
    lists: () => [...QUERY_KEYS.accounts.all, 'list'] as const,
    details: () => [...QUERY_KEYS.accounts.all, 'detail'] as const,
    detail: (id: string) => [...QUERY_KEYS.accounts.details(), id] as const,
    balances: () => [...QUERY_KEYS.accounts.all, 'balance'] as const,
    balance: (id: string) => [...QUERY_KEYS.accounts.balances(), id] as const,
    summary: ['accounts', 'summary'] as const,
  },
  auth: {
    all: ['auth'] as const,
    me: ['auth', 'me'] as const,
  },
} as const;

export const TOAST_DURATIONS = {
  short: 2000,
  medium: 4000,
  long: 6000,
} as const;

export const ANIMATION_DELAYS = {
  fast: 150,
  normal: 300,
  slow: 500,
} as const;
