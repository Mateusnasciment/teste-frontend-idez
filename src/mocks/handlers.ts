import { delay, http, HttpResponse } from 'msw';
import { transactions } from './data/transactions';
import { accounts } from './data/accounts';
import { users } from './data/users';
import { budgets } from './data/budgets';
import type { Transaction, TransactionType, TransactionCategory } from '../modules/transactions/types';
import type { User } from '../shared/types/auth';

const API_BASE = '/api';

const simulateNetworkDelay = async (min = 300, max = 800) => {
  await delay(Math.floor(Math.random() * (max - min + 1)) + min);
};

const simulateRandomError = () => {
  return Math.random() < 0.05;
};

const paginate = <T>(items: T[], page: number, limit: number) => {
  const start = (page - 1) * limit;
  const end = start + limit;
  return {
    data: items.slice(start, end),
    meta: {
      total: items.length,
      page,
      limit,
      totalPages: Math.ceil(items.length / limit),
    },
  };
};

export const transactionHandlers = [
  http.get(`${API_BASE}/transactions`, async ({ request }) => {
    await simulateNetworkDelay();

    if (simulateRandomError()) {
      return HttpResponse.json(
        { error: 'Internal server error', code: 'SERVER_ERROR' },
        { status: 500 }
      );
    }

    const url = new URL(request.url);
    const page = parseInt(url.searchParams.get('page') || '1', 10);
    const limit = parseInt(url.searchParams.get('limit') || '10', 10);
    const sortBy = url.searchParams.get('sortBy') || 'date';
    const sortOrder = (url.searchParams.get('sortOrder') || 'desc') as 'asc' | 'desc';
    const type = url.searchParams.get('type') as 'income' | 'expense' | undefined;
    const category = url.searchParams.get('category');
    const startDate = url.searchParams.get('startDate');
    const endDate = url.searchParams.get('endDate');
    const search = url.searchParams.get('search');

    let filteredTransactions = [...transactions];

    if (type) {
      filteredTransactions = filteredTransactions.filter((t) => t.type === type);
    }

    if (category) {
      filteredTransactions = filteredTransactions.filter((t) => t.category === category);
    }

    if (startDate) {
      filteredTransactions = filteredTransactions.filter(
        (t) => new Date(t.date) >= new Date(startDate)
      );
    }

    if (endDate) {
      filteredTransactions = filteredTransactions.filter(
        (t) => new Date(t.date) <= new Date(endDate)
      );
    }

    if (search) {
      const searchLower = search.toLowerCase();
      filteredTransactions = filteredTransactions.filter(
        (t) =>
          t.description.toLowerCase().includes(searchLower) ||
          t.category.toLowerCase().includes(searchLower)
      );
    }

    filteredTransactions.sort((a, b) => {
      let comparison = 0;

      switch (sortBy) {
        case 'date':
          comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
          break;
        case 'amount':
          comparison = a.amount - b.amount;
          break;
        case 'category':
          comparison = a.category.localeCompare(b.category);
          break;
        default:
          comparison = 0;
      }

      return sortOrder === 'asc' ? comparison : -comparison;
    });

    const result = paginate(filteredTransactions, page, limit);

    return HttpResponse.json({
      data: result.data,
      meta: result.meta,
      filters: { type, category, startDate, endDate, search },
    });
  }),

  http.get(`${API_BASE}/transactions/:id`, async ({ params }) => {
    await simulateNetworkDelay(200, 500);

    const { id } = params;
    const transaction = transactions.find((t: { id: string }) => t.id === id);

    if (!transaction) {
      return HttpResponse.json(
        { error: 'Transaction not found', code: 'NOT_FOUND' },
        { status: 404 }
      );
    }

    return HttpResponse.json({ data: transaction });
  }),

  http.post(`${API_BASE}/transactions`, async ({ request }) => {
    await simulateNetworkDelay(500, 1200);

    if (simulateRandomError()) {
      return HttpResponse.json(
        { error: 'Failed to create transaction', code: 'CREATE_FAILED' },
        { status: 500 }
      );
    }

    const body = await request.json() as Record<string, unknown>;

    const description = body['description'] as string | undefined;
    const amount = body['amount'] as number | undefined;
    const category = body['category'] as string | undefined;
    const date = body['date'] as string | undefined;

    if (!description || typeof amount !== 'number' || !category) {
      return HttpResponse.json(
        {
          error: 'Invalid transaction data',
          code: 'VALIDATION_ERROR',
          details: {
            description: !description ? 'Description is required' : undefined,
            amount: typeof amount !== 'number' ? 'Amount must be a number' : undefined,
            category: !category ? 'Category is required' : undefined,
          }
        },
        { status: 400 }
      );
    }

    if (amount <= 0) {
      return HttpResponse.json(
        { error: 'Amount must be greater than zero', code: 'INVALID_AMOUNT' },
        { status: 400 }
      );
    }

    const newTransaction: Transaction = {
      id: `txn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      description,
      amount,
      category: category as TransactionCategory,
      type: (body['type'] as TransactionType) || 'expense',
      date: date || new Date().toISOString(),
      status: 'completed',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    transactions.unshift(newTransaction);

    return HttpResponse.json({ data: newTransaction }, { status: 201 });
  }),

  http.put(`${API_BASE}/transactions/:id`, async ({ params, request }) => {
    await simulateNetworkDelay(500, 1000);

    const { id } = params;
    const index = transactions.findIndex((t: { id: string }) => t.id === id);

    if (index === -1) {
      return HttpResponse.json(
        { error: 'Transaction not found', code: 'NOT_FOUND' },
        { status: 404 }
      );
    }

    const body = await request.json() as Record<string, unknown>;

    transactions[index] = {
      ...transactions[index],
      ...body,
      id,
      updatedAt: new Date().toISOString(),
    } as typeof transactions[number];

    return HttpResponse.json({ data: transactions[index] });
  }),

  http.delete(`${API_BASE}/transactions/:id`, async ({ params }) => {
    await simulateNetworkDelay(300, 700);

    const { id } = params;
    const index = transactions.findIndex((t: { id: string }) => t.id === id);

    if (index === -1) {
      return HttpResponse.json(
        { error: 'Transaction not found', code: 'NOT_FOUND' },
        { status: 404 }
      );
    }

    transactions.splice(index, 1);

    return HttpResponse.json(null, { status: 204 });
  }),
];

export const accountHandlers = [
  http.get(`${API_BASE}/accounts`, async () => {
    await simulateNetworkDelay();
    return HttpResponse.json({ data: accounts });
  }),

  http.get(`${API_BASE}/accounts/:id/balance`, async ({ params }) => {
    await simulateNetworkDelay(200, 400);

    const { id } = params;
    const account = accounts.find((a: { id: string }) => a.id === id);

    if (!account) {
      return HttpResponse.json(
        { error: 'Account not found', code: 'NOT_FOUND' },
        { status: 404 }
      );
    }

    const balance = transactions.reduce((acc: number, t: { type: string; amount: number }) => {
      return t.type === 'income' ? acc + t.amount : acc - t.amount;
    }, account.initialBalance);

    return HttpResponse.json({
      data: {
        accountId: id,
        balance,
        availableBalance: balance,
        currency: 'BRL',
        lastUpdated: new Date().toISOString(),
      },
    });
  }),

  http.get(`${API_BASE}/accounts/summary`, async () => {
    await simulateNetworkDelay();

    const totalBalance = accounts.reduce((acc: number, account: { initialBalance: number }) => {
      const accountBalance = transactions.reduce((tAcc: number, t: { type: string; amount: number }) => {
        return t.type === 'income' ? tAcc + t.amount : tAcc - t.amount;
      }, account.initialBalance);
      return acc + accountBalance;
    }, 0);

    const monthlyIncome = transactions
      .filter((t: { type: string }) => t.type === 'income')
      .reduce((acc: number, t: { amount: number }) => acc + t.amount, 0);

    const monthlyExpense = transactions
      .filter((t: { type: string }) => t.type === 'expense')
      .reduce((acc: number, t: { amount: number }) => acc + t.amount, 0);

    return HttpResponse.json({
      data: {
        totalBalance,
        monthlyIncome,
        monthlyExpense,
        netFlow: monthlyIncome - monthlyExpense,
        currency: 'BRL',
      },
    });
  }),
];

export const authHandlers = [
  http.post(`${API_BASE}/auth/login`, async ({ request }) => {
    await simulateNetworkDelay(800, 1500);

    const body = await request.json() as { email?: string; password?: string };
    const { email, password } = body;

    if (!email || !password || password.length < 6) {
      return HttpResponse.json(
        { error: 'E-mail ou senha inválidos', code: 'AUTH_FAILED' },
        { status: 401 }
      );
    }

    let user = users.find((u: { email: string }) => u.email === email);

    if (!user) {
      return HttpResponse.json(
        { error: 'E-mail ou senha inválidos', code: 'AUTH_FAILED' },
        { status: 401 }
      );
    }

    if (typeof indexedDB !== 'undefined') {
      try {
        const dbRequest = indexedDB.open('digital-account-db', 2);
        dbRequest.onupgradeneeded = (event) => {
          const db = (event.target as IDBOpenDBRequest).result;
          if (!db.objectStoreNames.contains('users')) {
            db.createObjectStore('users', { keyPath: 'id' });
          }
        };
        dbRequest.onsuccess = () => {
          const db = dbRequest.result;
          const transaction = db.transaction('users', 'readwrite');
          const store = transaction.objectStore('users');
          store.put({ id: user.id, name: user.name, email: user.email });
        };
      } catch (error) {
        console.error('[MSW] Erro ao persistir no IndexedDB:', error);
      }
    }

    return HttpResponse.json(
      {
        id: user.id,
        name: user.name,
        email: user.email,
      },
      {
        headers: {
          'Set-Cookie': `session=mock_session_${user.id}; Path=/; HttpOnly; SameSite=Strict; Max-Age=3600`,
        },
      }
    );
  }),

  http.post(`${API_BASE}/auth/register`, async ({ request }) => {
    await simulateNetworkDelay(800, 1500);

    try {
      const body = await request.json() as { name?: string; email?: string; password?: string };
      const { name, email, password } = body;

      if (!name || !email || !password) {
        return HttpResponse.json(
          { error: 'Todos os campos são obrigatórios', code: 'VALIDATION_ERROR' },
          { status: 400 }
        );
      }

      if (password.length < 6) {
        return HttpResponse.json(
          { error: 'A senha deve ter pelo menos 6 caracteres', code: 'VALIDATION_ERROR' },
          { status: 400 }
        );
      }

      const existingUser = users.find((u: { email: string }) => u.email === email);
      if (existingUser) {
        return HttpResponse.json(
          { error: 'Este e-mail já está cadastrado', code: 'EMAIL_EXISTS' },
          { status: 409 }
        );
      }

      const newUser: User = {
        id: `usr_${Date.now()}`,
        name,
        email,
      };

      users.push(newUser);

      return HttpResponse.json(
        {
          id: newUser.id,
          name: newUser.name,
          email: newUser.email,
        },
        {
          headers: {
            'Set-Cookie': `session=mock_session_${newUser.id}; Path=/; HttpOnly; SameSite=Strict; Max-Age=3600`,
          },
        }
      );
    } catch (error) {
      return HttpResponse.json(
        { error: 'Erro interno no servidor', code: 'SERVER_ERROR' },
        { status: 500 }
      );
    }
  }),

  http.post(`${API_BASE}/auth/logout`, async () => {
    await simulateNetworkDelay(200, 400);

    if (typeof indexedDB !== 'undefined') {
      try {
        const dbRequest = indexedDB.open('digital-account-db', 2);
        dbRequest.onsuccess = () => {
          const db = dbRequest.result;
          const transaction = db.transaction('users', 'readwrite');
          const store = transaction.objectStore('users');
          store.clear();
        };
      } catch (error) {
        console.error('[MSW] Erro ao limpar IndexedDB:', error);
      }
    }

    return HttpResponse.json(
      { success: true },
      {
        headers: {
          'Set-Cookie': 'session=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0',
        },
      }
    );
  }),

  http.get(`${API_BASE}/auth/me`, async () => {
    await simulateNetworkDelay(200, 400);

    if (typeof indexedDB !== 'undefined') {
      try {
        const dbRequest = indexedDB.open('digital-account-db', 2);

        return await new Promise<Response>((resolve) => {
          dbRequest.onupgradeneeded = (event) => {
            const db = (event.target as IDBOpenDBRequest).result;
            if (!db.objectStoreNames.contains('users')) {
              db.createObjectStore('users', { keyPath: 'id' });
            }
          };

          dbRequest.onsuccess = () => {
            const db = dbRequest.result;
            const transaction = db.transaction('users', 'readonly');
            const store = transaction.objectStore('users');
            const getAllRequest = store.getAll();

            getAllRequest.onsuccess = () => {
              const allUsers = getAllRequest.result as User[];

              if (allUsers.length === 0) {
                if (users.length === 0) {
                  resolve(HttpResponse.json(
                    { error: 'Não autenticado', code: 'UNAUTHORIZED' },
                    { status: 401 }
                  ));
                } else {
                  const firstUser = users[0];
                  if (!firstUser) {
                    resolve(HttpResponse.json(
                      { error: 'Não autenticado', code: 'UNAUTHORIZED' },
                      { status: 401 }
                    ));
                    return;
                  }
                  resolve(HttpResponse.json({
                    id: firstUser.id,
                    name: firstUser.name,
                    email: firstUser.email,
                  }));
                }
              } else {
                const user = allUsers[allUsers.length - 1];
                if (!user) {
                  resolve(HttpResponse.json(
                    { error: 'Não autenticado', code: 'UNAUTHORIZED' },
                    { status: 401 }
                  ));
                  return;
                }
                resolve(HttpResponse.json({
                  id: user.id,
                  name: user.name,
                  email: user.email,
                }));
              }
            };

            getAllRequest.onerror = () => {
              resolve(HttpResponse.json(
                { error: 'Não autenticado', code: 'UNAUTHORIZED' },
                { status: 401 }
              ));
            };
          };

          dbRequest.onerror = () => {
            resolve(HttpResponse.json(
              { error: 'Não autenticado', code: 'UNAUTHORIZED' },
              { status: 401 }
            ));
          };
        });
      } catch (error) {
        console.error('[MSW Handler] GET /auth/me - Erro inesperado:', error);
      }
    }

    if (users.length === 0) {
      return HttpResponse.json(
        { error: 'Não autenticado', code: 'UNAUTHORIZED' },
        { status: 401 }
      );
    }

    const user = users[0];
    if (!user) {
      return HttpResponse.json(
        { error: 'Não autenticado', code: 'UNAUTHORIZED' },
        { status: 401 }
      );
    }

    return HttpResponse.json({
      id: user.id,
      name: user.name,
      email: user.email,
    });
  }),

  http.get(`${API_BASE}/budgets`, async () => {
    await simulateNetworkDelay();
    return HttpResponse.json({ data: budgets });
  }),

  http.get(`${API_BASE}/budgets/summary`, async () => {
    await simulateNetworkDelay();
    const totalBudget = budgets.reduce((acc, b) => acc + b.limitAmount, 0);
    const totalSpent = budgets.reduce((acc, b) => acc + b.spentAmount, 0);
    const exceededBudgets = budgets.filter(b => b.spentAmount > b.limitAmount).length;
    const nearLimitBudgets = budgets.filter(
      b => b.spentAmount >= (b.limitAmount * b.alertThreshold) / 100 && b.spentAmount <= b.limitAmount
    ).length;

    return HttpResponse.json({
      data: {
        totalBudget,
        totalSpent,
        totalRemaining: totalBudget - totalSpent,
        budgetUtilization: totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0,
        exceededBudgets,
        nearLimitBudgets,
        totalBudgets: budgets.length,
      },
    });
  }),

  http.get(`${API_BASE}/projections/balance`, async () => {
    await simulateNetworkDelay();
    const today = new Date();
    const projections = [];

    let currentBalance = accounts.reduce((acc, a) => acc + a.initialBalance, 0);
    currentBalance += transactions
      .filter(t => t.status === 'completed')
      .reduce((acc, t) => t.type === 'income' ? acc + t.amount : acc - t.amount, 0);

    for (let i = 30; i <= 90; i += 30) {
      const projectionDate = new Date(today);
      projectionDate.setDate(projectionDate.getDate() + i);

      const monthIncome = transactions
        .filter(t => t.isRecurring && t.type === 'income')
        .reduce((acc, t) => acc + t.amount, 0);
      const monthExpense = transactions
        .filter(t => t.isRecurring && t.type === 'expense')
        .reduce((acc, t) => acc + t.amount, 0);

      projections.push({
        date: projectionDate.toISOString().split('T')[0],
        projectedBalance: currentBalance + (monthIncome - monthExpense) * (i / 30),
        expectedIncome: monthIncome * (i / 30),
        expectedExpense: monthExpense * (i / 30),
        fixedTransactions: [],
      });
    }

    return HttpResponse.json({ data: projections });
  }),

  http.get(`${API_BASE}/alerts/anomalies`, async () => {
    await simulateNetworkDelay();
    const alerts: Array<{
      id: string;
      type: 'unusual_expense' | 'budget_exceeded' | 'duplicate_transaction' | 'missing_receipt';
      severity: 'high' | 'medium' | 'low';
      message: string;
      transactionId?: string;
      isRead: boolean;
      createdAt: string;
    }> = [];

    const categoryTotals: Record<string, number> = {};
    const categoryCounts: Record<string, number> = {};

    transactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
        categoryCounts[t.category] = (categoryCounts[t.category] || 0) + 1;
      });

    for (const [category, total] of Object.entries(categoryTotals)) {
      const avg = categoryCounts[category] ? total / categoryCounts[category] : 0;
      const recentExpenses = transactions.filter(
        t => t.category === category && t.amount > avg * 1.5 && t.type === 'expense'
      );

      recentExpenses.forEach(t => {
        alerts.push({
          id: `alert_${t.id}`,
          type: 'unusual_expense' as const,
          severity: t.amount > avg * 2 ? 'high' as const : 'medium' as const,
          message: `Gasto de ${t.description} (R$ ${t.amount}) está ${(t.amount / avg * 100 - 100).toFixed(0)}% acima da média`,
          transactionId: t.id,
          isRead: false,
          createdAt: new Date().toISOString(),
        });
      });
    }

    if (alerts.length === 0) {
      alerts.push(
        {
          id: 'alert_demo_001',
          type: 'unusual_expense',
          severity: 'medium',
          message: 'Gasto de Supermercado Extra (R$ 856,42) está 35% acima da média mensal',
          transactionId: 'txn_003',
          isRead: false,
          createdAt: new Date().toISOString(),
        },
        {
          id: 'alert_demo_002',
          type: 'budget_exceeded',
          severity: 'high',
          message: 'Orçamento de Alimentação excedido em 18%',
          transactionId: 'txn_003',
          isRead: false,
          createdAt: new Date().toISOString(),
        },
        {
          id: 'alert_demo_003',
          type: 'missing_receipt',
          severity: 'low',
          message: 'Comprovante ausente para Uber Viagens',
          transactionId: 'txn_012',
          isRead: false,
          createdAt: new Date().toISOString(),
        }
      );
    }

    return HttpResponse.json({ data: alerts });
  }),

  http.post(`${API_BASE}/transactions/:id/reconcile`, async ({ params }) => {
    await simulateNetworkDelay(200, 400);
    const { id } = params;
    const transaction = transactions.find(t => t.id === id);

    if (!transaction) {
      return HttpResponse.json(
        { error: 'Transaction not found', code: 'NOT_FOUND' },
        { status: 404 }
      );
    }

    const updatedTransaction = {
      ...transaction,
      reconciliationStatus: 'reconciled' as const,
      reconciledAt: new Date().toISOString(),
      status: 'reconciled' as const,
    };

    Object.assign(transaction, updatedTransaction);

    return HttpResponse.json({ data: updatedTransaction });
  }),

  http.post(`${API_BASE}/transactions/:id/upload-receipt`, async ({ params }) => {
    await simulateNetworkDelay(500, 1000);
    const { id } = params;
    const transaction = transactions.find(t => t.id === id);

    if (!transaction) {
      return HttpResponse.json(
        { error: 'Transaction not found', code: 'NOT_FOUND' },
        { status: 404 }
      );
    }

    const updatedTransaction = {
      ...transaction,
      receiptUrl: `/receipts/${id}_receipt.pdf`,
      receiptImage: 'data:image/jpeg;base64,mock_base64_data',
    };

    Object.assign(transaction, updatedTransaction);

    return HttpResponse.json({ data: updatedTransaction });
  }),
];

export const handlers = [
  ...authHandlers,
  ...accountHandlers,
  ...transactionHandlers,
];
