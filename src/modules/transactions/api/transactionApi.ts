import {
  Transaction,
  CreateTransactionDTO,
  UpdateTransactionDTO,
  TransactionFilters,
  PaginationParams,
  PaginatedResponse,
} from '../types';
import { API_ENDPOINTS } from '@shared/constants';
import { transactionsDB, isIndexedDBSupported } from '@shared/utils/indexedDBService';

const API_BASE = API_ENDPOINTS.transactions;
const hasIndexedDB = isIndexedDBSupported();

const buildQueryString = (params: Record<string, string | number | undefined>): string => {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.append(key, String(value));
    }
  });

  const queryString = searchParams.toString();
  return queryString ? `?${queryString}` : '';
};

async function fetchApi<T>(
  url: string,
  options: RequestInit = {}
): Promise<T> {
  const defaultHeaders: HeadersInit = {
    'Content-Type': 'application/json',
  };

  const response = await fetch(url, {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `HTTP ${response.status}: ${response.statusText}`);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json();
}

export const getTransactions = async (
  filters: TransactionFilters & PaginationParams
): Promise<PaginatedResponse<Transaction>> => {
  const queryParams: Record<string, string | number | undefined> = {
    page: filters.page,
    limit: filters.limit,
    sortBy: filters.sortBy,
    sortOrder: filters.sortOrder,
    type: filters.type,
    category: filters.category,
    startDate: filters.startDate,
    endDate: filters.endDate,
    search: filters.search,
  };
  const queryString = buildQueryString(queryParams);

  if (hasIndexedDB && !filters.search && !filters.startDate && !filters.endDate) {
    try {
      const allTransactions = await transactionsDB.getAll('current') as unknown as Transaction[];

      let filtered = allTransactions;

      if (filters.type) {
        filtered = filtered.filter((t) => t.type === filters.type);
      }

      if (filters.category) {
        filtered = filtered.filter((t) => t.category === filters.category);
      }

      const sortBy = filters.sortBy || 'date';
      const sortOrder = filters.sortOrder || 'desc';

      filtered.sort((a, b) => {
        let comparison = 0;
        switch (sortBy) {
          case 'date':
            comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
            break;
          case 'amount':
            comparison = a.amount - b.amount;
            break;
          case 'category':
            comparison = a.category.localeCompare(b.category);
            break;
          default:
            comparison = 0;
        }
        return sortOrder === 'asc' ? comparison : -comparison;
      });

      const page = filters.page || 1;
      const limit = filters.limit || 10;
      const start = (page - 1) * limit;
      const end = start + limit;

      return {
        data: filtered.slice(start, end),
        meta: {
          total: filtered.length,
          page,
          limit,
          totalPages: Math.ceil(filtered.length / limit),
        },
      };
    } catch (error) {
      console.error('[TransactionAPI] Erro ao buscar do IndexedDB, fallback para API:', error);
    }
  }

  return fetchApi<PaginatedResponse<Transaction>>(`${API_BASE}${queryString}`);
};

export const getTransactionById = async (id: string): Promise<{ data: Transaction }> => {
  return fetchApi<{ data: Transaction }>(`${API_BASE}/${id}`);
};

export const createTransaction = async (
  data: CreateTransactionDTO
): Promise<{ data: Transaction }> => {
  const response = await fetchApi<{ data: Transaction }>(API_BASE, {
    method: 'POST',
    body: JSON.stringify(data),
  });

  if (hasIndexedDB && response.data) {
    await transactionsDB.create('current', response.data as unknown as { id: string } & Record<string, unknown>).catch(console.error);
  }

  return response;
};

export const updateTransaction = async (
  data: UpdateTransactionDTO
): Promise<{ data: Transaction }> => {
  const { id, ...updateData } = data;
  const response = await fetchApi<{ data: Transaction }>(`${API_BASE}/${id}`, {
    method: 'PUT',
    body: JSON.stringify(updateData),
  });

  if (hasIndexedDB && response.data) {
    await transactionsDB.update('current', response.data as unknown as { id: string } & Record<string, unknown>).catch(console.error);
  }

  return response;
};

export const deleteTransaction = async (id: string): Promise<void> => {
  await fetchApi<void>(`${API_BASE}/${id}`, {
    method: 'DELETE',
  });

  if (hasIndexedDB) {
    await transactionsDB.delete('current', id).catch(console.error);
  }
};

export const transactionApi = {
  getTransactions,
  getTransactionById,
  createTransaction,
  updateTransaction,
  deleteTransaction,
};
