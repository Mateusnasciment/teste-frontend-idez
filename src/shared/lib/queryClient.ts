import { QueryClient, DefaultOptions } from '@tanstack/react-query';

const QUERY_CONFIG = {
  retries: 3,
  retryDelay: (attemptIndex: number) => Math.min(1000 * 2 ** attemptIndex, 30000),
  staleTime: 1000 * 60 * 5,
  gcTime: 1000 * 60 * 30,
  refetchOnWindowFocus: false,
  refetchOnReconnect: true,
  suspense: false,
  throwOnError: false,
} as const;

const defaultOptions: DefaultOptions = {
  queries: {
    ...QUERY_CONFIG,
    throwOnError: false,
    refetchOnMount: 'always',
    notifyOnChangeProps: 'all',
    placeholderData: (previousData: unknown) => previousData,
  },
  mutations: {
    retry: 1,
    retryDelay: 1000,
    networkMode: 'online',
  },
};

export const queryClient = new QueryClient({ defaultOptions });

export const queryKeys = {
  transactions: {
    all: ['transactions'] as const,
    lists: () => [...queryKeys.transactions.all, 'list'] as const,
    list: (filters: Record<string, unknown>) => [...queryKeys.transactions.lists(), filters] as const,
    details: () => [...queryKeys.transactions.all, 'detail'] as const,
    detail: (id: string) => [...queryKeys.transactions.details(), id] as const,
  },
  accounts: {
    all: ['accounts'] as const,
    lists: () => [...queryKeys.accounts.all, 'list'] as const,
    details: () => [...queryKeys.accounts.all, 'detail'] as const,
    detail: (id: string) => [...queryKeys.accounts.details(), id] as const,
    balances: () => [...queryKeys.accounts.all, 'balance'] as const,
    balance: (id: string) => [...queryKeys.accounts.balances(), id] as const,
    summary: ['accounts', 'summary'] as const,
  },
  auth: {
    all: ['auth'] as const,
    me: ['auth', 'me'] as const,
  },
} as const;

export class ApiError extends Error {
  constructor(
    message: string,
    public code: string,
    public status: number,
    public details?: Record<string, unknown>
  ) {
    super(message);
    this.name = 'ApiError';
  }

  static isApiError(error: unknown): error is ApiError {
    return error instanceof ApiError;
  }
}

export const handleFetchError = async (response: Response): Promise<never> => {
  let errorData: { error?: string; code?: string; details?: Record<string, unknown> } = {};

  try {
    errorData = await response.json();
  } catch {
    errorData = { error: response.statusText };
  }

  throw new ApiError(
    errorData.error || 'Erro na requisição',
    errorData.code || 'UNKNOWN_ERROR',
    response.status,
    errorData.details
  );
};

export const OPTIMISTIC_UPDATE_CONFIG = {
  optimisticStaleTime: 1000 * 60 * 2,
  optimisticRetries: 1,
} as const;

export const PREFETCH_CONFIG = {
  staleTime: 1000 * 60 * 10,
  gcTime: 1000 * 60 * 5,
} as const;
