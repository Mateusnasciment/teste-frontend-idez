/**
 * Componente de Conciliação Bancária
 * Permite marcar transações como reconciliadas
 */

import React, { useState } from 'react';
import { useReconcileTransaction } from '@modules/transactions/hooks/useDashboard';
import { CheckCircle, Circle, AlertCircle, Upload, FileCheck } from 'lucide-react';
import type { Transaction, ReconciliationStatus } from '@modules/transactions/types';

interface ReconciliationBadgeProps {
  status: ReconciliationStatus | undefined;
}

const ReconciliationBadge: React.FC<ReconciliationBadgeProps> = ({ status }) => {
  switch (status) {
    case 'reconciled':
      return (
        <span className="flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-green-100 text-green-600">
          <CheckCircle className="w-3 h-3" />
          Reconciliado
        </span>
      );
    case 'discrepancy':
      return (
        <span className="flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-red-100 text-red-600">
          <AlertCircle className="w-3 h-3" />
          Divergência
        </span>
      );
    case 'pending':
    default:
      return (
        <span className="flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-yellow-100 text-yellow-600">
          <Circle className="w-3 h-3" />
          Pendente
        </span>
      );
  }
};

interface TransactionRowProps {
  transaction: Transaction;
  onReconcile: (id: string) => void;
  onUploadReceipt: (id: string, file: File) => void;
}

const TransactionRow: React.FC<TransactionRowProps> = ({
  transaction,
  onReconcile,
  onUploadReceipt,
}) => {
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsUploading(true);
      onUploadReceipt(transaction.id, file);
    }
  };

  return (
    <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors">
      <div className="flex items-center gap-3 flex-1">
        <button
          onClick={() => onReconcile(transaction.id)}
          className="flex-shrink-0"
          title={
            transaction.reconciliationStatus === 'reconciled'
              ? 'Já reconciliado'
              : 'Marcar como reconciliado'
          }
        >
          {transaction.reconciliationStatus === 'reconciled' ? (
            <CheckCircle className="w-5 h-5 text-green-600" />
          ) : (
            <Circle className="w-5 h-5 text-muted-foreground hover:text-primary" />
          )}
        </button>
        <div className="flex-1 min-w-0">
          <p className="font-medium truncate">{transaction.description}</p>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>{transaction.category}</span>
            <span>•</span>
            <span>{new Date(transaction.date).toLocaleDateString('pt-BR')}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Upload de Comprovante */}
        <div className="relative">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*,.pdf"
            onChange={handleFileSelect}
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
            className={`p-2 rounded transition-colors ${
              transaction.receiptUrl
                ? 'text-green-600 bg-green-50'
                : 'text-muted-foreground hover:bg-muted'
            }`}
            title={transaction.receiptUrl ? 'Comprovante anexado' : 'Anexar comprovante'}
          >
            {isUploading ? (
              <AlertCircle className="w-4 h-4 animate-pulse" />
            ) : transaction.receiptUrl ? (
              <FileCheck className="w-4 h-4" />
            ) : (
              <Upload className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Valor */}
        <div className="text-right">
          <p className={`font-semibold ${
            transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
          }`}>
            {transaction.type === 'income' ? '+' : '-'} R$ {transaction.amount.toFixed(2)}
          </p>
          <ReconciliationBadge status={transaction.reconciliationStatus} />
        </div>
      </div>
    </div>
  );
};

interface ReconciliationPanelProps {
  transactions: Transaction[];
  className?: string;
}

export const ReconciliationPanel: React.FC<ReconciliationPanelProps> = ({
  transactions,
  className = '',
}) => {
  const reconcileMutation = useReconcileTransaction();
  const [filter, setFilter] = useState<'all' | 'pending' | 'reconciled'>('pending');

  const filteredTransactions = transactions.filter(t => {
    if (filter === 'pending') return t.reconciliationStatus !== 'reconciled';
    if (filter === 'reconciled') return t.reconciliationStatus === 'reconciled';
    return true;
  });

  const handleReconcile = (id: string) => {
    reconcileMutation.mutate(id);
  };

  const handleUploadReceipt = (id: string, file: File) => {
    // Em produção, faria o upload real
    console.log('Upload receipt for transaction:', id, file);
    setTimeout(() => {
      // Simula sucesso
    }, 1000);
  };

  const stats = {
    total: transactions.length,
    pending: transactions.filter(t => t.reconciliationStatus !== 'reconciled').length,
    reconciled: transactions.filter(t => t.reconciliationStatus === 'reconciled').length,
  };

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Conciliação Bancária</h2>
        <div className="flex items-center gap-2">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as typeof filter)}
            className="text-sm border rounded-lg px-3 py-1.5 bg-background"
          >
            <option value="pending">Pendentes ({stats.pending})</option>
            <option value="reconciled">Reconciliados ({stats.reconciled})</option>
            <option value="all">Todos ({stats.total})</option>
          </select>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-card border rounded-lg p-3 text-center">
          <p className="text-2xl font-bold">{stats.total}</p>
          <p className="text-xs text-muted-foreground">Total</p>
        </div>
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-center">
          <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
          <p className="text-xs text-yellow-600">Pendentes</p>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-center">
          <p className="text-2xl font-bold text-green-600">{stats.reconciled}</p>
          <p className="text-xs text-green-600">Reconciliados</p>
        </div>
      </div>

      {/* Lista de Transações */}
      <div className="space-y-2 max-h-96 overflow-y-auto">
        {filteredTransactions.map(transaction => (
          <TransactionRow
            key={transaction.id}
            transaction={transaction}
            onReconcile={handleReconcile}
            onUploadReceipt={handleUploadReceipt}
          />
        ))}
      </div>
    </div>
  );
};

export { ReconciliationBadge };
