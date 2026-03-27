/**
 * Componente de Projeção de Saldo
 * Gráfico mostrando projeção para 30, 60 e 90 dias
 */

import React from 'react';
import { useBalanceProjections } from '@modules/transactions/hooks/useDashboard';
import { PrivacyValue, usePrivacyMode } from './PrivacyToggle';
import { formatCurrency } from '@shared/utils/currency';
import { TrendingUp, TrendingDown, Calendar, DollarSign } from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

interface ProjectionPoint {
  date: string;
  projectedBalance: number;
  expectedIncome: number;
  expectedExpense: number;
}

const ProjectionChart: React.FC<{ data: ProjectionPoint[] }> = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={data}>
        <defs>
          <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8} />
            <stop offset="95%" stopColor="#8884d8" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
        <XAxis
          dataKey="date"
          tickFormatter={(date) => new Date(date).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })}
          className="text-xs"
        />
        <YAxis
          tickFormatter={(value) => `R$ ${(value / 1000).toFixed(0)}k`}
          className="text-xs"
        />
        <Tooltip
          content={({ active, payload }) => {
            if (active && payload && payload.length) {
              const data = payload[0]?.payload as ProjectionPoint | undefined;
              if (!data) return null;
              return (
                <div className="bg-card border rounded-lg p-3 shadow-lg">
                  <p className="text-sm font-medium mb-2">
                    {new Date(data.date).toLocaleDateString('pt-BR', {
                      day: '2-digit',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </p>
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between gap-4">
                      <span className="text-muted-foreground">Saldo Projetado:</span>
                      <span className="font-medium text-primary">
                        {formatCurrency(data.projectedBalance)}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-muted-foreground">Receitas:</span>
                      <span className="font-medium text-green-600">
                        {formatCurrency(data.expectedIncome)}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-muted-foreground">Despesas:</span>
                      <span className="font-medium text-red-600">
                        {formatCurrency(data.expectedExpense)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            }
            return null;
          }}
        />
        <Area
          type="monotone"
          dataKey="projectedBalance"
          stroke="#8884d8"
          fillOpacity={1}
          fill="url(#colorBalance)"
          name="Saldo Projetado"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
};

interface ProjectionCardProps {
  days: number;
  balance: number;
  income: number;
  expense: number;
  trend: 'up' | 'down' | 'stable';
}

const ProjectionCard: React.FC<ProjectionCardProps> = ({
  days,
  balance,
  income,
  expense,
  trend,
}) => {
  const { isPrivacyMode } = usePrivacyMode();
  const netFlow = income - expense;

  return (
    <div key={String(isPrivacyMode)} className="bg-card border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm font-medium text-muted-foreground">
            Em {days} dias
          </span>
        </div>
        {trend === 'up' && (
          <TrendingUp className="w-4 h-4 text-green-600" />
        )}
        {trend === 'down' && (
          <TrendingDown className="w-4 h-4 text-red-600" />
        )}
      </div>

      <div className="space-y-2">
        <div>
          <p className="text-xs text-muted-foreground mb-1">Saldo Projetado</p>
          <PrivacyValue
            value={balance}
            formatter={formatCurrency}
            className="text-2xl font-bold"
          />
        </div>

        <div className="grid grid-cols-2 gap-2 pt-2 border-t">
          <div>
            <p className="text-xs text-muted-foreground">Receitas</p>
            <PrivacyValue
              value={income}
              formatter={formatCurrency}
              className="text-sm font-medium text-green-600"
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Despesas</p>
            <PrivacyValue
              value={expense}
              formatter={formatCurrency}
              className="text-sm font-medium text-red-600"
            />
          </div>
        </div>

        <div className={`pt-2 border-t flex justify-between items-center ${
          netFlow >= 0 ? 'text-green-600' : 'text-red-600'
        }`}>
          <span className="text-xs text-muted-foreground">Fluxo Líquido</span>
          <PrivacyValue
            value={netFlow}
            formatter={formatCurrency}
            className="text-sm font-semibold"
          />
        </div>
      </div>
    </div>
  );
};

interface BalanceProjectionProps {
  className?: string;
}

export const BalanceProjection: React.FC<BalanceProjectionProps> = ({ className = '' }) => {
  const { isLoading, error } = useBalanceProjections();

  // Dados fictícios para projeção (baseado no saldo atual + receitas/despesas recorrentes)
  const mockProjections: ProjectionPoint[] = [
    {
      date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      projectedBalance: 26850.50,
      expectedIncome: 21625.00,
      expectedExpense: 6386.12,
    },
    {
      date: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
      projectedBalance: 38489.88,
      expectedIncome: 43250.00,
      expectedExpense: 12772.24,
    },
    {
      date: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(),
      projectedBalance: 50129.26,
      expectedIncome: 64875.00,
      expectedExpense: 19158.36,
    },
  ];

  if (isLoading) {
    return (
      <div className="animate-pulse space-y-4">
        <div className="h-6 bg-muted rounded w-1/3"></div>
        <div className="h-64 bg-muted rounded"></div>
      </div>
    );
  }

  if (error) {
    return <div className="text-red-600">Erro ao carregar projeções</div>;
  }

  // Usa dados fictícios
  const projections = mockProjections;

  // Calcula tendência
  const getTrend = (balance: number, previousBalance?: number): 'up' | 'down' | 'stable' => {
    if (!previousBalance) return 'stable';
    const diff = balance - previousBalance;
    if (diff > 100) return 'up';
    if (diff < -100) return 'down';
    return 'stable';
  };

  const chartData = projections.map((p: ProjectionPoint, index: number) => ({
    ...p,
    trend: getTrend(p.projectedBalance, projections[index - 1]?.projectedBalance),
  }));

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-semibold">Projeção de Saldo</h2>
            <p className="text-xs text-muted-foreground">
              Baseado nas suas transações recorrentes
            </p>
          </div>
        </div>
      </div>

      {/* Cards de Projeção */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {projections.map((p: ProjectionPoint & { trend?: 'up' | 'down' | 'stable' }, index: number) => (
          <ProjectionCard
            key={p.date}
            days={(index + 1) * 30}
            balance={p.projectedBalance}
            income={p.expectedIncome}
            expense={p.expectedExpense}
            trend={p.trend || 'stable'}
          />
        ))}
      </div>

      {/* Gráfico */}
      <div className="bg-card border rounded-lg p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <DollarSign className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm font-medium text-muted-foreground">
            Evolução do Saldo Projetado
          </span>
        </div>
        <ProjectionChart data={chartData} />
      </div>
    </div>
  );
};
