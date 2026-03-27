import * as React from 'react';
import { FormProvider } from 'react-hook-form';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@shared/components/ui/dialog';
import { useTransactionForm } from '../hooks/useTransactionForm';
import { TransactionFormFields, TransactionFormActions } from './TransactionForm';
import type { Transaction } from '../types';

interface TransactionModalProps {
  transaction?: Transaction;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

export const TransactionModal: React.FC<TransactionModalProps> = ({
  transaction,
  open,
  onOpenChange,
  onSuccess,
}) => {
  const isEditing = !!transaction;

  const { form, submitTransaction, isSubmitting, resetForm } = useTransactionForm({
    transaction,
    onSuccess: () => {
      onSuccess?.();
      onOpenChange(false);
      resetForm();
    },
    onError: (error) => {
      console.error('Erro ao salvar transação:', error);
    },
  });

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        onOpenChange(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onOpenChange]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]" aria-describedby="transaction-modal-description">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? 'Editar Transação' : 'Nova Transação'}
          </DialogTitle>
          <DialogDescription id="transaction-modal-description">
            {isEditing
              ? 'Atualize os dados da transação.'
              : 'Preencha os dados para criar uma nova transação.'}
          </DialogDescription>
        </DialogHeader>

        <FormProvider {...form}>
          <form onSubmit={submitTransaction}>
            <TransactionFormFields />
            <TransactionFormActions
              isSubmitting={isSubmitting}
              onCancel={() => {
                resetForm();
                onOpenChange(false);
              }}
              submitLabel={isEditing ? 'Atualizar Transação' : 'Criar Transação'}
            />
          </form>
        </FormProvider>
      </DialogContent>
    </Dialog>
  );
};

export const useTransactionModal = () => {
  const [open, setOpen] = React.useState(false);
  const [editingTransaction, setEditingTransaction] = React.useState<Transaction | undefined>();

  const openModal = React.useCallback((transaction?: Transaction) => {
    setEditingTransaction(transaction);
    setOpen(true);
  }, []);

  const closeModal = React.useCallback(() => {
    setOpen(false);
    setEditingTransaction(undefined);
  }, []);

  return {
    open,
    openModal,
    closeModal,
    editingTransaction,
  };
};
