import { Account, Balance, AccountSummary } from '@modules/transactions/types';
import { API_ENDPOINTS } from '@shared/constants';
import { accountsDB, isIndexedDBSupported } from '@shared/utils/indexedDBService';

const API_BASE = API_ENDPOINTS.accounts;
const hasIndexedDB = isIndexedDBSupported();

async function fetchApi<T>(url: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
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

export const getAccounts = async (): Promise<{ data: Account[] }> => {
  if (hasIndexedDB) {
    try {
      const accounts = await accountsDB.getAll('current') as unknown as Account[];
      if (accounts.length > 0) {
        return { data: accounts };
      }
    } catch (error) {
      console.error('[AccountAPI] Erro ao buscar do IndexedDB, fallback para API:', error);
    }
  }

  return fetchApi<{ data: Account[] }>(API_BASE);
};

export const getAccountBalance = async (id: string): Promise<{ data: Balance }> => {
  return fetchApi<{ data: Balance }>(`${API_BASE}/${id}/balance`);
};

export const getAccountSummary = async (): Promise<{ data: AccountSummary }> => {
  return fetchApi<{ data: AccountSummary }>(`${API_BASE}/summary`);
};

export const accountApi = {
  getAccounts,
  getAccountBalance,
  getAccountSummary,
};
