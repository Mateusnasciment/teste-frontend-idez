import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type { Budget } from '@modules/transactions/types';

const API_BASE = '/api';

export const useBudgets = () => {
  return useQuery({
    queryKey: ['budgets'],
    queryFn: async () => {
      const response = await fetch(`${API_BASE}/budgets`);
      if (!response.ok) throw new Error('Failed to fetch budgets');
      return response.json();
    },
  });
};

export const useBudgetSummary = () => {
  return useQuery({
    queryKey: ['budgets', 'summary'],
    queryFn: async () => {
      const response = await fetch(`${API_BASE}/budgets/summary`);
      if (!response.ok) throw new Error('Failed to fetch budget summary');
      return response.json();
    },
  });
};

export const useCreateBudget = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (budget: Partial<Budget>) => {
      const response = await fetch(`${API_BASE}/budgets`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(budget),
      });
      if (!response.ok) throw new Error('Failed to create budget');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['budgets'] });
    },
  });
};

export const useUpdateBudget = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: Partial<Budget> }) => {
      const response = await fetch(`${API_BASE}/budgets/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error('Failed to update budget');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['budgets'] });
    },
  });
};

export const useDeleteBudget = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const response = await fetch(`${API_BASE}/budgets/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error('Failed to delete budget');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['budgets'] });
    },
  });
};

export const useBalanceProjections = () => {
  return useQuery({
    queryKey: ['projections', 'balance'],
    queryFn: async () => {
      const response = await fetch(`${API_BASE}/projections/balance`);
      if (!response.ok) throw new Error('Failed to fetch balance projections');
      return response.json();
    },
  });
};

export const useAnomalyAlerts = () => {
  return useQuery({
    queryKey: ['alerts', 'anomalies'],
    queryFn: async () => {
      const response = await fetch(`${API_BASE}/alerts/anomalies`);
      if (!response.ok) throw new Error('Failed to fetch anomaly alerts');
      return response.json();
    },
  });
};

export const useReconcileTransaction = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (transactionId: string) => {
      const response = await fetch(`${API_BASE}/transactions/${transactionId}/reconcile`, {
        method: 'POST',
      });
      if (!response.ok) throw new Error('Failed to reconcile transaction');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
    },
  });
};

export const useUploadReceipt = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ transactionId, file }: { transactionId: string; file: File }) => {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch(`${API_BASE}/transactions/${transactionId}/upload-receipt`, {
        method: 'POST',
        body: formData,
      });
      if (!response.ok) throw new Error('Failed to upload receipt');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
    },
  });
};
