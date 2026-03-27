/**
 * Cards de Orçamento (Budgets)
 * Exibe metas de gastos por categoria com alerta de 80%
 */

import React from 'react';
import { useBudgets, useBudgetSummary } from '@modules/transactions/hooks/useDashboard';
import { PrivacyValue, usePrivacyMode } from './PrivacyToggle';
import { formatCurrency } from '@shared/utils/currency';
import { AlertTriangle, CheckCircle, TrendingUp, DollarSign } from 'lucide-react';
import { TRANSACTION_CATEGORIES } from '@shared/constants';

interface BudgetCardProps {
  category: string;
  limitAmount: number;
  spentAmount: number;
  alertThreshold: number;
}

const BudgetCard: React.FC<BudgetCardProps> = ({
  category,
  limitAmount,
  spentAmount,
  alertThreshold,
}) => {
  const { isPrivacyMode } = usePrivacyMode();
  const percentage = (spentAmount / limitAmount) * 100;
  const remaining = limitAmount - spentAmount;
  const isNearLimit = percentage >= alertThreshold && percentage < 100;
  const isExceeded = percentage >= 100;

  const categoryInfo = TRANSACTION_CATEGORIES.find(c => c.value === category);

  return (
    <div key={String(isPrivacyMode)} className="bg-card border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
            isExceeded ? 'bg-red-100 text-red-600' :
            isNearLimit ? 'bg-yellow-100 text-yellow-600' :
            'bg-green-100 text-green-600'
          }`}>
            {isExceeded ? <AlertTriangle className="w-5 h-5" /> :
             isNearLimit ? <AlertTriangle className="w-5 h-5" /> :
             <CheckCircle className="w-5 h-5" />}
          </div>
          <div>
            <h3 className="font-semibold text-card-foreground">
              {categoryInfo?.label || category}
            </h3>
            <p className="text-xs text-muted-foreground">
              {percentage.toFixed(0)}% utilizado
            </p>
          </div>
        </div>
        {isExceeded && (
          <span className="text-xs font-medium text-red-600 bg-red-100 px-2 py-1 rounded-full">
            Excedido
          </span>
        )}
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Gasto:</span>
          <PrivacyValue
            value={spentAmount}
            formatter={formatCurrency}
            className="font-medium"
          />
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Limite:</span>
          <PrivacyValue
            value={limitAmount}
            formatter={formatCurrency}
            className="font-medium"
          />
        </div>
        <div className={`flex justify-between text-sm font-medium ${
          remaining >= 0 ? 'text-green-600' : 'text-red-600'
        }`}>
          <span>Restante:</span>
          <PrivacyValue
            value={Math.abs(remaining)}
            formatter={formatCurrency}
          />
        </div>
      </div>

      {/* Barra de Progresso */}
      <div className="mt-3 h-2 bg-muted rounded-full overflow-hidden">
        <div
          className={`h-full transition-all duration-500 ${
            isExceeded ? 'bg-red-500' :
            isNearLimit ? 'bg-yellow-500' :
            'bg-green-500'
          }`}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>

      {/* Alerta */}
      {isNearLimit && (
        <div className="mt-3 flex items-center gap-2 text-xs text-yellow-600 bg-yellow-50 p-2 rounded">
          <AlertTriangle className="w-3 h-3" />
          <span>Você atingiu {percentage.toFixed(0)}% do orçamento</span>
        </div>
      )}
    </div>
  );
};

interface BudgetSummaryProps {
  totalBudget: number;
  totalSpent: number;
  totalRemaining: number;
  budgetUtilization: number;
  exceededBudgets: number;
  nearLimitBudgets: number;
  totalBudgets: number;
}

export const BudgetSummaryCard: React.FC<BudgetSummaryProps> = ({
  totalBudget,
  totalSpent,
  totalRemaining,
  budgetUtilization,
  exceededBudgets,
  nearLimitBudgets,
  totalBudgets,
}) => {
  return (
    <div className="bg-card border rounded-lg p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-card-foreground">Resumo de Orçamentos</h3>
            <p className="text-xs text-muted-foreground">{totalBudgets} categorias</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground">Total Orçado</p>
          <PrivacyValue
            value={totalBudget}
            formatter={formatCurrency}
            className="text-lg font-semibold"
          />
        </div>
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground">Total Gasto</p>
          <PrivacyValue
            value={totalSpent}
            formatter={formatCurrency}
            className="text-lg font-semibold"
          />
        </div>
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground">Restante</p>
          <PrivacyValue
            value={totalRemaining}
            formatter={formatCurrency}
            className={`text-lg font-semibold ${
              totalRemaining >= 0 ? 'text-green-600' : 'text-red-600'
            }`}
          />
        </div>
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground">Utilização</p>
          <div className="flex items-center gap-2">
            <PrivacyValue
              value={`${budgetUtilization.toFixed(1)}%`}
              className="text-lg font-semibold"
            />
          </div>
        </div>
      </div>

      {/* Alertas */}
      {(exceededBudgets > 0 || nearLimitBudgets > 0) && (
        <div className="mt-4 pt-4 border-t space-y-2">
          {exceededBudgets > 0 && (
            <div className="flex items-center gap-2 text-sm text-red-600">
              <AlertTriangle className="w-4 h-4" />
              <span>{exceededBudgets} orçamento(s) excedido(s)</span>
            </div>
          )}
          {nearLimitBudgets > 0 && (
            <div className="flex items-center gap-2 text-sm text-yellow-600">
              <AlertTriangle className="w-4 h-4" />
              <span>{nearLimitBudgets} orçamento(s) próximo(s) do limite</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

interface BudgetCardsProps {
  className?: string;
}

export const BudgetCards: React.FC<BudgetCardsProps> = ({ className = '' }) => {
  const { data: budgetsData, isLoading, error } = useBudgets();

  if (isLoading) {
    return <div className="animate-pulse space-y-4">Carregando orçamentos...</div>;
  }

  if (error) {
    return <div className="text-red-600">Erro ao carregar orçamentos</div>;
  }

  const budgets = budgetsData?.data || [];

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Orçamentos</h2>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <DollarSign className="w-4 h-4" />
          <span>Metas mensais por categoria</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {budgets.map((budget: any) => (
          <BudgetCard
            key={budget.id}
            category={budget.category}
            limitAmount={budget.limitAmount}
            spentAmount={budget.spentAmount}
            alertThreshold={budget.alertThreshold}
          />
        ))}
      </div>
    </div>
  );
};

export const BudgetSummaryContainer: React.FC = () => {
  const { data: summaryData, isLoading, error } = useBudgetSummary();

  if (isLoading) {
    return <div className="animate-pulse">Carregando resumo...</div>;
  }

  if (error) {
    return <div className="text-red-600">Erro ao carregar resumo</div>;
  }

  const summary = summaryData?.data || {};

  return (
    <BudgetSummaryCard
      totalBudget={summary.totalBudget || 0}
      totalSpent={summary.totalSpent || 0}
      totalRemaining={summary.totalRemaining || 0}
      budgetUtilization={summary.budgetUtilization || 0}
      exceededBudgets={summary.exceededBudgets || 0}
      nearLimitBudgets={summary.nearLimitBudgets || 0}
      totalBudgets={summary.totalBudgets || 0}
    />
  );
};
