import { TransactionTable } from "../TransactionTable";
import { Meta } from "@ladle/react";
import type { Transaction } from "../../types";

export default {
  title: "Transactions / TransactionTable",
  description: "Tabela de transações com filtros, ordenação e paginação.",
} as Meta;

const mockTransactions: Transaction[] = [
  {
    id: "txn_001",
    description: "Salário Mensal",
    amount: 5000,
    type: "income",
    category: "salary",
    date: "2024-11-01T10:00:00Z",
    status: "completed",
    createdAt: "2024-11-01T10:00:00Z",
    updatedAt: "2024-11-01T10:00:00Z",
  },
  {
    id: "txn_002",
    description: "Aluguel Apartamento",
    amount: 1500,
    type: "expense",
    category: "housing",
    date: "2024-11-05T09:00:00Z",
    status: "completed",
    createdAt: "2024-11-05T09:00:00Z",
    updatedAt: "2024-11-05T09:00:00Z",
  },
  {
    id: "txn_003",
    description: "Supermercado Extra",
    amount: 856.42,
    type: "expense",
    category: "food",
    date: "2024-11-08T18:30:00Z",
    status: "completed",
    createdAt: "2024-11-08T18:30:00Z",
    updatedAt: "2024-11-08T18:30:00Z",
  },
  {
    id: "txn_004",
    description: "Uber Viagem",
    amount: 45.90,
    type: "expense",
    category: "transport",
    date: "2024-11-10T08:15:00Z",
    status: "completed",
    createdAt: "2024-11-10T08:15:00Z",
    updatedAt: "2024-11-10T08:15:00Z",
  },
  {
    id: "txn_005",
    description: "Freelance Projeto Web",
    amount: 2500,
    type: "income",
    category: "freelance",
    date: "2024-11-12T14:00:00Z",
    status: "completed",
    createdAt: "2024-11-12T14:00:00Z",
    updatedAt: "2024-11-12T14:00:00Z",
  },
];

export const Default = () => {
  return (
    <div className="p-4">
      <TransactionTable
        transactions={mockTransactions}
        isLoading={false}
        total={mockTransactions.length}
      />
    </div>
  );
};

export const Loading = () => {
  return (
    <div className="p-4">
      <TransactionTable
        transactions={[]}
        isLoading={true}
        total={0}
      />
    </div>
  );
};

export const EmptyState = () => {
  return (
    <div className="p-4">
      <TransactionTable
        transactions={[]}
        isLoading={false}
        total={0}
      />
    </div>
  );
};

export const WithPagination = () => {
  const manyTransactions = Array.from({ length: 25 }, (_, i) => ({
    ...mockTransactions[i % mockTransactions.length],
    id: `txn_${i}`,
    description: `${mockTransactions[i % mockTransactions.length]?.description ?? 'Transação'} ${i + 1}`,
    amount: mockTransactions[i % mockTransactions.length]?.amount ?? 100,
    type: mockTransactions[i % mockTransactions.length]?.type ?? 'expense' as const,
    category: mockTransactions[i % mockTransactions.length]?.category ?? 'other' as const,
    date: mockTransactions[i % mockTransactions.length]?.date ?? new Date().toISOString(),
    status: mockTransactions[i % mockTransactions.length]?.status ?? 'completed' as const,
    createdAt: mockTransactions[i % mockTransactions.length]?.createdAt ?? new Date().toISOString(),
    updatedAt: mockTransactions[i % mockTransactions.length]?.updatedAt ?? new Date().toISOString(),
  }));

  return (
    <div className="p-4">
      <TransactionTable
        transactions={manyTransactions.slice(0, 10)}
        isLoading={false}
        page={1}
        limit={10}
        total={25}
      />
    </div>
  );
};

export const IncomeOnly = () => {
  const incomeTransactions = mockTransactions.filter(t => t.type === "income");

  return (
    <div className="p-4">
      <TransactionTable
        transactions={incomeTransactions}
        isLoading={false}
        total={incomeTransactions.length}
      />
    </div>
  );
};

export const ExpenseOnly = () => {
  const expenseTransactions = mockTransactions.filter(t => t.type === "expense");

  return (
    <div className="p-4">
      <TransactionTable
        transactions={expenseTransactions}
        isLoading={false}
        total={expenseTransactions.length}
      />
    </div>
  );
};

export const ByCategory = () => {
  const foodTransactions = mockTransactions.filter(t => t.category === "food");

  return (
    <div className="p-4">
      <TransactionTable
        transactions={foodTransactions}
        isLoading={false}
        total={foodTransactions.length}
      />
    </div>
  );
};
