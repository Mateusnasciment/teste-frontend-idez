import type { Account } from '../../modules/transactions/types';

export const accounts: Account[] = [
  {
    id: 'acc_001',
    name: 'Conta Corrente Principal',
    type: 'checking',
    number: '0001234-5',
    agency: '0001',
    initialBalance: 5000.00,
    currency: 'BRL',
    status: 'active',
    createdAt: '2024-01-15T00:00:00Z',
  },
  {
    id: 'acc_002',
    name: 'Conta Poupança',
    type: 'savings',
    number: '0005678-9',
    agency: '0001',
    initialBalance: 10000.00,
    currency: 'BRL',
    status: 'active',
    createdAt: '2024-01-15T00:00:00Z',
  },
];
