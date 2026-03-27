import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import { fetchWithCache, getAllCache, setCacheMany, isIndexedDBSupported } from '../utils/db';

const hasIndexedDB = isIndexedDBSupported();

export function useCachedQuery<T>(
  queryKey: string[],
  fetchFn: () => Promise<T>,
  storeName: 'transactions' | 'accounts',
  options?: Omit<UseQueryOptions<T, Error, T, string[]>, 'queryKey' | 'queryFn'>
) {
  return useQuery<T, Error, T, string[]>({
    queryKey,
    queryFn: async () => {
      const cacheKey = queryKey.join(':');

      if (!hasIndexedDB) {
        return fetchFn();
      }

      const result = await fetchWithCache<T>(
        cacheKey,
        storeName,
        fetchFn,
        { staleWhileRevalidate: true, maxAge: 300 }
      );

      if (result.data === null) {
        throw new Error('Falha ao buscar dados');
      }

      return result.data;
    },
    ...options,
  });
}

export function useOfflineTransactions() {
  const cacheTransactions = async (transactions: Array<{ id: string } & Record<string, unknown>>) => {
    if (!hasIndexedDB) return;

    try {
      await setCacheMany('transactions', transactions);
    } catch (error) {
      console.error('[Offline] Erro ao cachear transações:', error);
    }
  };

  const getCachedTransactions = async () => {
    if (!hasIndexedDB) return [];

    try {
      return await getAllCache('transactions');
    } catch (error) {
      console.error('[Offline] Erro ao ler transações em cache:', error);
      return [];
    }
  };

  return { cacheTransactions, getCachedTransactions };
}

export function useOfflineAccounts() {
  const cacheAccounts = async (accounts: Array<{ id: string } & Record<string, unknown>>) => {
    if (!hasIndexedDB) return;

    try {
      await setCacheMany('accounts', accounts);
    } catch (error) {
      console.error('[Offline] Erro ao cachear contas:', error);
    }
  };

  const getCachedAccounts = async () => {
    if (!hasIndexedDB) return [];

    try {
      return await getAllCache('accounts');
    } catch (error) {
      console.error('[Offline] Erro ao ler contas em cache:', error);
      return [];
    }
  };

  return { cacheAccounts, getCachedAccounts };
}
