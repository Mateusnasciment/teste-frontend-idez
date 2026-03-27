import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { transactionApi } from '../api/transactionApi';
import { queryKeys, PREFETCH_CONFIG } from '@shared/lib/queryClient';
import type { TransactionFilters, PaginationParams, CreateTransactionDTO, UpdateTransactionDTO } from '../types';

interface UseTransactionsOptions {
  filters?: TransactionFilters;
  pagination?: PaginationParams;
  enabled?: boolean;
  staleTime?: number;
}

export const useTransactions = ({
  filters = {},
  pagination = { page: 1, limit: 10, sortBy: 'date', sortOrder: 'desc' },
  enabled = true,
  staleTime = 1000 * 60 * 5,
}: UseTransactionsOptions = {}) => {
  const queryKey = queryKeys.transactions.list({ ...filters, ...pagination });

  return useQuery({
    queryKey,
    queryFn: () => transactionApi.getTransactions({ ...filters, ...pagination }),
    enabled,
    staleTime,
    placeholderData: (previousData) => previousData,
    notifyOnChangeProps: 'all',
  });
};

export const useTransaction = (id: string, enabled = true) => {
  return useQuery({
    queryKey: queryKeys.transactions.detail(id),
    queryFn: () => transactionApi.getTransactionById(id),
    enabled: enabled && !!id,
    staleTime: 1000 * 60 * 10,
    placeholderData: (previousData) => previousData,
  });
};

export const useCreateTransaction = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateTransactionDTO) => transactionApi.createTransaction(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.transactions.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.accounts.summary });
    },
    networkMode: 'online',
  });
};

export const useUpdateTransaction = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: UpdateTransactionDTO) => transactionApi.updateTransaction(data),
    onSuccess: (response, variables) => {
      queryClient.setQueryData(queryKeys.transactions.detail(variables.id), response);
      queryClient.invalidateQueries({ queryKey: queryKeys.transactions.lists() });
      queryClient.invalidateQueries({ queryKey: queryKeys.accounts.summary });
    },
    networkMode: 'online',
  });
};

export const useDeleteTransaction = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => transactionApi.deleteTransaction(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.transactions.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.accounts.summary });
    },
    networkMode: 'online',
  });
};

export const useAccountSummary = () => {
  return useQuery({
    queryKey: queryKeys.accounts.summary,
    queryFn: () => import('../api/accountApi').then(({ accountApi }) => accountApi.getAccountSummary()),
    staleTime: 1000 * 60 * 2,
    refetchInterval: 1000 * 60 * 5,
    placeholderData: (previousData) => previousData,
  });
};

export const usePrefetchTransactions = () => {
  const queryClient = useQueryClient();

  const prefetch = (filters?: TransactionFilters, pagination?: PaginationParams) => {
    const queryKey = queryKeys.transactions.list({ ...filters, ...pagination });
    queryClient.prefetchQuery({
      queryKey,
      queryFn: () => transactionApi.getTransactions({
        ...(filters ?? {}),
        ...(pagination ?? { page: 1, limit: 10, sortBy: 'date', sortOrder: 'desc' })
      }),
      ...PREFETCH_CONFIG,
    });
  };

  return prefetch;
};
