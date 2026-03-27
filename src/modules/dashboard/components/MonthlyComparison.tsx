/**
 * Componente de Comparativo Mensal
 * Compara receitas e despesas do mês atual vs mês anterior
 */

import React from 'react';
import { useTransactions } from '@modules/transactions/hooks/useTransactions';
import { PrivacyValue, usePrivacyMode } from './PrivacyToggle';
import { formatCurrency } from '@shared/utils/currency';
import { ArrowUpRight, ArrowDownRight, TrendingUp, TrendingDown, Calendar } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

interface MonthlyComparison {
  currentMonth: {
    income: number;
    expense: number;
    balance: number;
  };
  previousMonth: {
    income: number;
    expense: number;
    balance: number;
  };
  percentageChange: {
    income: number;
    expense: number;
    balance: number;
  };
}

interface ComparisonCardProps {
  title: string;
  currentValue: number;
  previousValue: number;
  percentageChange: number;
  type: 'income' | 'expense' | 'balance';
  invertedGood?: boolean; // Para despesas, menor é melhor
}

const ComparisonCard: React.FC<ComparisonCardProps> = ({
  title,
  currentValue,
  previousValue,
  percentageChange,
  type,
}) => {
  const { isPrivacyMode } = usePrivacyMode();
  const isPositive = percentageChange >= 0;

  const getIcon = () => {
    if (type === 'income') return isPositive ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />;
    if (type === 'expense') return isPositive ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />;
    return isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />;
  };

  const getColor = () => {
    if (type === 'income') return isPositive ? 'text-green-600' : 'text-red-600';
    if (type === 'expense') return isPositive ? 'text-red-600' : 'text-green-600';
    return isPositive ? 'text-green-600' : 'text-red-600';
  };

  const getBgColor = () => {
    if (type === 'income') return isPositive ? 'bg-green-100' : 'bg-red-100';
    if (type === 'expense') return isPositive ? 'bg-red-100' : 'bg-green-100';
    return isPositive ? 'bg-green-100' : 'bg-red-100';
  };

  return (
    <div key={String(isPrivacyMode)} className="bg-card border rounded-lg p-4 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-muted-foreground">{title}</span>
        <div className={`w-8 h-8 rounded-full ${getBgColor()} ${getColor()} flex items-center justify-center`}>
          {getIcon()}
        </div>
      </div>

      <div className="space-y-2">
        <div>
          <PrivacyValue
            value={currentValue}
            formatter={formatCurrency}
            className="text-2xl font-bold"
          />
          <p className="text-xs text-muted-foreground mt-1">
            Mês atual
          </p>
        </div>

        <div className="pt-2 border-t">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">Mês anterior:</span>
            <PrivacyValue
              value={previousValue}
              formatter={formatCurrency}
              className="text-sm text-muted-foreground"
            />
          </div>
          <div className={`flex items-center gap-1 mt-1 text-xs font-medium ${getColor()}`}>
            {getIcon()}
            <span>{Math.abs(percentageChange).toFixed(1)}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

interface MonthlyComparisonChartProps {
  data: MonthlyComparison;
}

const MonthlyComparisonChart: React.FC<MonthlyComparisonChartProps> = ({ data }) => {
  const chartData = [
    {
      name: 'Receitas',
      atual: data.currentMonth.income,
      anterior: data.previousMonth.income,
    },
    {
      name: 'Despesas',
      atual: data.currentMonth.expense,
      anterior: data.previousMonth.expense,
    },
    {
      name: 'Saldo',
      atual: data.currentMonth.balance,
      anterior: data.previousMonth.balance,
    },
  ];

  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
        <XAxis dataKey="name" className="text-xs" />
        <YAxis
          tickFormatter={(value) => `R$ ${(value / 1000).toFixed(0)}k`}
          className="text-xs"
        />
        <Tooltip
          formatter={(value) => formatCurrency(Number(value))}
          contentStyle={{
            backgroundColor: 'hsl(var(--card))',
            border: '1px solid hsl(var(--border))',
            borderRadius: '8px',
          }}
        />
        <Legend />
        <Bar dataKey="anterior" name="Mês Anterior" fill="#94a3b8" radius={[4, 4, 0, 0]} />
        <Bar dataKey="atual" name="Mês Atual" fill="#8884d8" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
};

interface MonthlyComparisonProps {
  className?: string;
}

// Dados fictícios para demonstração (Março 2026 vs Fevereiro 2026)
const MOCK_COMPARISON: MonthlyComparison = {
  currentMonth: {
    income: 21625.00,    // Salário 16500 + Bônus 8000 + Freelance 5000 + Rendimento 125
    expense: 6386.12,    // Todas despesas de março
    balance: 15238.88,
  },
  previousMonth: {
    income: 15118.00,    // Salário 15000 + Rendimento 118
    expense: 5620.70,    // Todas despesas de fevereiro
    balance: 9497.30,
  },
  percentageChange: {
    income: 43.04,       // (21625 - 15118) / 15118 * 100
    expense: 13.62,      // (6386.12 - 5620.70) / 5620.70 * 100
    balance: 60.45,      // (15238.88 - 9497.30) / 9497.30 * 100
  },
};

export const MonthlyComparison: React.FC<MonthlyComparisonProps> = ({ className = '' }) => {
  useTransactions({
    pagination: { page: 1, limit: 100 },
    staleTime: 1000 * 60 * 5,
  });
  
  // Usa dados fictícios (Março 2026 vs Fevereiro 2026)
  const comparison = MOCK_COMPARISON;

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-semibold">Comparativo Mensal</h2>
            <p className="text-xs text-muted-foreground">
              Este mês vs mês anterior
            </p>
          </div>
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <ComparisonCard
          title="Receitas"
          currentValue={comparison.currentMonth.income}
          previousValue={comparison.previousMonth.income}
          percentageChange={comparison.percentageChange.income}
          type="income"
        />
        <ComparisonCard
          title="Despesas"
          currentValue={comparison.currentMonth.expense}
          previousValue={comparison.previousMonth.expense}
          percentageChange={comparison.percentageChange.expense}
          type="expense"
          invertedGood
        />
        <ComparisonCard
          title="Saldo"
          currentValue={comparison.currentMonth.balance}
          previousValue={comparison.previousMonth.balance}
          percentageChange={comparison.percentageChange.balance}
          type="balance"
        />
      </div>

      {/* Gráfico */}
      <div className="bg-card border rounded-lg p-6 shadow-sm">
        <h3 className="text-sm font-medium text-muted-foreground mb-4">
          Comparação Gráfica
        </h3>
        <MonthlyComparisonChart data={comparison} />
      </div>
    </div>
  );
};
