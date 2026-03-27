import * as React from 'react';
import { Plus, Wallet, TrendingUp, TrendingDown, LogOut } from 'lucide-react';

import { useTransactions, useAccountSummary } from '@modules/transactions/hooks/useTransactions';
import { TransactionTable } from '@modules/transactions/components/TransactionTable';
import { TransactionModal, useTransactionModal } from '@modules/transactions/components/TransactionModal';
import type { TransactionFilters } from '@modules/transactions/types';
import { Button } from '@shared/components/ui/button';
import { Skeleton } from '@shared/components/ui/skeleton';
import { formatCurrency } from '@shared/utils/currency';
import { formatMonthYear } from '@shared/utils/date';
import { useAuth } from '../../../contexts/AuthContext';

import {
  PrivacyToggle,
  PrivacyValue,
  usePrivacyMode,
  ThemeToggle,
  BudgetCards,
  BudgetSummaryContainer,
  BalanceProjection,
  MonthlyComparison,
  GlobalSearch,
  AnomalyAlerts,
  ReconciliationPanel,
  ExportButton,
} from './index';

const SummaryCard = ({
  title,
  value,
  icon,
  type = 'default',
  isLoading = false,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
  type?: 'default' | 'positive' | 'negative';
  isLoading?: boolean;
}) => {
  const { isPrivacyMode } = usePrivacyMode();

  if (isLoading) {
    return (
      <div className="rounded-lg border bg-card p-6">
        <Skeleton className="h-4 w-32 mb-2" />
        <Skeleton className="h-8 w-48" />
      </div>
    );
  }

  const valueClass =
    type === 'positive' ? 'text-success' :
    type === 'negative' ? 'text-destructive' :
    'text-foreground';

  return (
    <div className="rounded-lg border bg-card p-6">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-muted-foreground">{title}</span>
        <span className="text-muted-foreground">{icon}</span>
      </div>
      <div className={`mt-2 text-2xl font-bold ${valueClass}`}>
        <PrivacyValue key={String(isPrivacyMode)} value={value} formatter={formatCurrency} />
      </div>
    </div>
  );
};

export const Dashboard: React.FC = () => {
  const { open: modalOpen, openModal, closeModal } = useTransactionModal();
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = React.useState<'overview' | 'budgets' | 'reconciliation' | 'analytics'>('overview');
  const [filters, setFilters] = React.useState<TransactionFilters>({});

  const {
    data: transactionsData,
    isLoading: isLoadingTransactions,
    refetch
  } = useTransactions({
    filters,
    pagination: { page: 1, limit: 50, sortBy: 'date', sortOrder: 'desc' },
    staleTime: 1000 * 60 * 2,
  });

  const {
    data: summaryData,
    isLoading: isLoadingSummary
  } = useAccountSummary();

  const transactions = transactionsData?.data || [];
  const transactionsTotal = transactionsData?.meta?.total || 0;
  const summary = summaryData?.data;

  const handleLogout = React.useCallback(async () => {
    await logout();
  }, [logout]);

  const tabs = React.useMemo(() => [
    { id: 'overview', label: 'Visão Geral' },
    { id: 'budgets', label: 'Orçamentos' },
    { id: 'reconciliation', label: 'Conciliação' },
    { id: 'analytics', label: 'Analytics' },
  ] as const, []);

  const handleTabChange = React.useCallback((tab: typeof activeTab) => {
    setActiveTab(tab);
  }, []);

  const netFlowType = React.useMemo(() => {
    const netFlow = summary?.netFlow || 0;
    return netFlow >= 0 ? 'positive' as const : 'negative' as const;
  }, [summary?.netFlow]);

  const netFlowIcon = React.useMemo(() => {
    const netFlow = summary?.netFlow || 0;
    return netFlow >= 0 ? (
      <TrendingUp className="h-5 w-5 text-success" />
    ) : (
      <TrendingDown className="h-5 w-5 text-destructive" />
    );
  }, [summary?.netFlow]);

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Olá, {user?.name || 'Usuário'}
          </h1>
          <p className="text-muted-foreground">
            {formatMonthYear(new Date())}
          </p>
        </div>
        <div className="flex items-center gap-4">
          <ThemeToggle />
          <GlobalSearch className="w-64" />
          <PrivacyToggle />
          <ExportButton />
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            Sair
          </Button>
          <Button onClick={() => openModal()}>
            <Plus className="mr-2 h-4 w-4" />
            Nova Transação
          </Button>
        </div>
      </div>

      <div className="flex gap-2 mb-6 border-b">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleTabChange(tab.id)}
            className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 ${
              activeTab === tab.id
                ? 'border-primary text-primary'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
            <SummaryCard
              title="Saldo Total"
              value={summary?.totalBalance || 0}
              icon={<Wallet className="h-5 w-5" />}
              isLoading={isLoadingSummary}
            />
            <SummaryCard
              title="Receitas (Mês)"
              value={summary?.monthlyIncome || 0}
              icon={<TrendingUp className="h-5 w-5 text-success" />}
              type="positive"
              isLoading={isLoadingSummary}
            />
            <SummaryCard
              title="Despesas (Mês)"
              value={summary?.monthlyExpense || 0}
              icon={<TrendingDown className="h-5 w-5 text-destructive" />}
              type="negative"
              isLoading={isLoadingSummary}
            />
            <SummaryCard
              title="Fluxo Líquido"
              value={summary?.netFlow || 0}
              icon={netFlowIcon}
              type={netFlowType}
              isLoading={isLoadingSummary}
            />
          </div>

          <AnomalyAlerts className="mb-8" />

          <div className="rounded-lg border bg-card">
            <div className="p-6 border-b">
              <h2 className="text-lg font-semibold">Transações Recentes</h2>
              <p className="text-sm text-muted-foreground">
                Gerencie suas entradas e saídas
              </p>
            </div>
            <div className="p-6">
              <TransactionTable
                transactions={transactions}
                isLoading={isLoadingTransactions}
                total={transactionsTotal}
                page={1}
                limit={10}
                onFiltersChange={setFilters}
                onRowClick={(transaction) => openModal(transaction)}
              />
            </div>
          </div>
        </>
      )}

      {activeTab === 'budgets' && (
        <div className="space-y-8">
          <BudgetSummaryContainer />
          <BudgetCards />
        </div>
      )}

      {activeTab === 'reconciliation' && (
        <ReconciliationPanel transactions={transactions} />
      )}

      {activeTab === 'analytics' && (
        <div className="space-y-8">
          <MonthlyComparison />
          <BalanceProjection />
        </div>
      )}

      <TransactionModal
        open={modalOpen}
        onOpenChange={closeModal}
        onSuccess={() => {
          refetch();
        }}
      />
    </div>
  );
};
