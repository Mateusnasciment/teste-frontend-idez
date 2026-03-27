import { useForm, UseFormReturn } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useCreateTransaction, useUpdateTransaction } from '../hooks/useTransactions';
import {
  createTransactionSchema,
  CreateTransactionInput,
} from '../schemas/transaction.schema';
import type { Transaction, CreateTransactionDTO } from '../types';

interface UseTransactionFormOptions {
  transaction?: Transaction;
  onSuccess?: () => void;
  onError?: (error: Error) => void;
  defaultValues?: Partial<CreateTransactionInput>;
}

interface UseTransactionFormReturn {
  form: UseFormReturn<CreateTransactionInput>;
  submitTransaction: () => void;
  isSubmitting: boolean;
  submitError: Error | null;
  resetForm: () => void;
  validateAmount: (value: number) => boolean;
  formatAmount: (value: number) => string;
}

export const useTransactionForm = ({
  transaction,
  onSuccess,
  onError,
  defaultValues,
}: UseTransactionFormOptions = {}): UseTransactionFormReturn => {
  const isEditing = !!transaction;

  const createMutation = useCreateTransaction();
  const updateMutation = useUpdateTransaction();

  const form = useForm<CreateTransactionInput>({
    resolver: zodResolver(createTransactionSchema),
    defaultValues: {
      description: '',
      amount: 0,
      type: 'expense',
      category: 'other',
      date: new Date().toISOString(),
      ...defaultValues,
      ...(transaction && {
        description: transaction.description,
        amount: transaction.amount,
        type: transaction.type,
        category: transaction.category,
        date: transaction.date,
        notes: transaction.notes,
      }),
    },
    mode: 'onChange',
    reValidateMode: 'onChange',
  });

  const validateAmount = (value: number): boolean => {
    return value > 0 && value <= 999999999.99;
  };

  const formatAmount = (value: number): string => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  const submitTransaction = form.handleSubmit(
    async (data: CreateTransactionInput) => {
      try {
        const payload: CreateTransactionDTO = {
          description: data.description.trim(),
          amount: Math.round(data.amount * 100) / 100,
          type: data.type,
          category: data.category,
          date: data.date,
          accountId: data.accountId,
          tags: data.tags,
          notes: data.notes?.trim(),
        };

        if (isEditing && transaction) {
          await updateMutation.mutateAsync({
            id: transaction.id,
            ...payload,
          });
        } else {
          await createMutation.mutateAsync(payload);
        }

        onSuccess?.();
        form.reset();
      } catch (error) {
        const err = error instanceof Error ? error : new Error('Erro ao salvar transação');
        onError?.(err);
        throw err;
      }
    },
    (errors) => {
      console.warn('Validation errors:', errors);
    }
  );

  const resetForm = () => {
    form.reset({
      description: '',
      amount: 0,
      type: 'expense',
      category: 'other',
      date: new Date().toISOString(),
      tags: [],
      notes: '',
    });
  };

  return {
    form,
    submitTransaction,
    isSubmitting: createMutation.isPending || updateMutation.isPending,
    submitError: createMutation.error || updateMutation.error || null,
    resetForm,
    validateAmount,
    formatAmount,
  };
};

export const useCreateTransactionForm = (
  options: Omit<UseTransactionFormOptions, 'transaction'> = {}
) => {
  return useTransactionForm({ ...options, transaction: undefined });
};

export const useEditTransactionForm = (
  transaction: Transaction,
  options: Omit<UseTransactionFormOptions, 'transaction'> = {}
) => {
  return useTransactionForm({ ...options, transaction });
};
