/**
 * Tipos e Interfaces do Domínio de Transações
 * 
 * Segue princípios de DDD com tipos imutáveis e precisos para operações financeiras.
 * Todos os valores monetários são representados como números inteiros (centavos) 
 * internamente, mas expostos como decimal para consumo da UI.
 */

export type TransactionType = 'income' | 'expense';

export type TransactionStatus = 'pending' | 'completed' | 'cancelled' | 'failed' | 'reconciled';

export type ReconciliationStatus = 'pending' | 'reconciled' | 'discrepancy';

export type TransactionCategory = 
  | 'salary'
  | 'freelance'
  | 'investment'
  | 'transfer'
  | 'housing'
  | 'food'
  | 'transport'
  | 'entertainment'
  | 'health'
  | 'utilities'
  | 'shopping'
  | 'education'
  | 'insurance'
  | 'other';

export type AccountType = 'checking' | 'savings' | 'investment' | 'credit';

export type Currency = 'BRL' | 'USD' | 'EUR';

/**
 * Entidade Transaction - Representa uma transação financeira
 */
export interface Transaction {
  readonly id: string;
  readonly description: string;
  readonly amount: number;
  readonly type: TransactionType;
  readonly category: TransactionCategory;
  readonly date: string;
  readonly status: TransactionStatus;
  readonly accountId?: string;
  readonly tags?: string[];
  readonly notes?: string;
  readonly createdAt: string;
  readonly updatedAt: string;
  // Conciliação Bancária
  readonly reconciliationStatus?: ReconciliationStatus;
  readonly reconciledAt?: string;
  readonly expectedAmount?: number;
  // Recorrência
  readonly isRecurring?: boolean;
  readonly recurrenceId?: string;
  readonly recurrencePattern?: 'daily' | 'weekly' | 'monthly' | 'yearly';
  readonly nextRecurrenceDate?: string;
  // Comprovantes
  readonly receiptUrl?: string;
  readonly receiptImage?: string;
  // Split de Pagamentos
  readonly splitPayments?: SplitPayment[];
  // Metadados para categorização automática
  readonly merchantName?: string;
  readonly autoCategorized?: boolean;
}

/**
 * Split de Pagamentos
 */
export interface SplitPayment {
  readonly id: string;
  readonly recipientId: string;
  readonly recipientName: string;
  readonly amount: number;
  readonly percentage?: number;
  readonly status: 'pending' | 'completed' | 'failed';
}

/**
 * Entidade Account - Representa uma conta bancária
 */
export interface Account {
  readonly id: string;
  readonly name: string;
  readonly type: AccountType;
  readonly number: string;
  readonly agency: string;
  readonly initialBalance: number;
  readonly currency: Currency;
  readonly status: 'active' | 'inactive' | 'blocked';
  readonly createdAt: string;
}

/**
 * Value Object - Balance
 */
export interface Balance {
  readonly accountId: string;
  readonly balance: number;
  readonly availableBalance: number;
  readonly currency: Currency;
  readonly lastUpdated: string;
}

/**
 * DTO - Request para criação de transação
 */
export interface CreateTransactionDTO {
  description: string;
  amount: number;
  type: TransactionType;
  category: TransactionCategory;
  date?: string;
  accountId?: string;
  tags?: string[];
  notes?: string;
}

/**
 * DTO - Request para atualização de transação
 */
export interface UpdateTransactionDTO extends Partial<CreateTransactionDTO> {
  id: string;
}

/**
 * DTO - Filtros para listagem de transações
 */
export interface TransactionFilters {
  type?: TransactionType;
  category?: TransactionCategory;
  startDate?: string;
  endDate?: string;
  search?: string;
  status?: TransactionStatus;
  accountId?: string;
}

/**
 * DTO - Parâmetros de paginação
 */
export interface PaginationParams {
  page: number;
  limit: number;
  sortBy?: keyof Transaction;
  sortOrder?: 'asc' | 'desc';
}

/**
 * DTO - Resposta paginada da API
 */
export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
  filters?: TransactionFilters;
}

/**
 * DTO - Resumo da conta
 */
export interface AccountSummary {
  readonly totalBalance: number;
  readonly monthlyIncome: number;
  readonly monthlyExpense: number;
  readonly netFlow: number;
  readonly currency: Currency;
}

/**
 * Tipo para agrupamento de transações por mês
 */
export interface TransactionGroup {
  month: string;
  year: number;
  transactions: Transaction[];
  income: number;
  expense: number;
  balance: number;
}

/**
 * Tipo para estatísticas de categorias
 */
export interface CategoryStats {
  category: TransactionCategory;
  total: number;
  count: number;
  percentage: number;
  average: number;
}

/**
 * Orçamento (Budget) por categoria
 */
export interface Budget {
  readonly id: string;
  readonly category: TransactionCategory;
  readonly limitAmount: number;
  readonly spentAmount: number;
  readonly period: 'monthly' | 'weekly' | 'yearly';
  readonly startDate: string;
  readonly endDate: string;
  readonly alertThreshold: number; // porcentagem (ex: 80 = 80%)
  readonly status: 'active' | 'completed' | 'exceeded';
  readonly createdAt: string;
  readonly updatedAt: string;
}

/**
 * Alerta de Anomalia
 */
export interface AnomalyAlert {
  readonly id: string;
  readonly type: 'unusual_expense' | 'budget_exceeded' | 'duplicate_transaction' | 'missing_receipt';
  readonly severity: 'low' | 'medium' | 'high';
  readonly message: string;
  readonly transactionId?: string;
  readonly isRead: boolean;
  readonly createdAt: string;
}

/**
 * Projeção de Saldo
 */
export interface BalanceProjection {
  readonly date: string;
  readonly projectedBalance: number;
  readonly expectedIncome: number;
  readonly expectedExpense: number;
  readonly fixedTransactions: FixedTransaction[];
}

/**
 * Transação Fixa (para projeção)
 */
export interface FixedTransaction {
  readonly id: string;
  readonly description: string;
  readonly amount: number;
  readonly type: TransactionType;
  readonly dueDate: number; // dia do mês
  readonly category: TransactionCategory;
}

/**
 * Padrão de Gastos por Merchant (para categorização automática)
 */
export interface MerchantPattern {
  readonly merchantName: string;
  readonly suggestedCategory: TransactionCategory;
  readonly suggestedType: TransactionType;
  readonly confidence: number;
  readonly usageCount: number;
}

/**
 * Configurações de Notificação
 */
export interface NotificationSettings {
  readonly budgetAlerts: boolean;
  readonly anomalyAlerts: boolean;
  readonly recurringTransactionReminders: boolean;
  readonly reconciliationReminders: boolean;
}
