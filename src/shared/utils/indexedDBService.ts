const DB_NAME = 'digital-account-db';
const DB_VERSION = 2;

export type StoreName = 'transactions' | 'accounts' | 'users' | 'settings';

interface DbInstance {
  db: IDBDatabase | null;
  opening: Promise<IDBDatabase> | null;
}

const instances: Record<string, DbInstance> = {};

export const isIndexedDBSupported = (): boolean => {
  return typeof indexedDB !== 'undefined';
};

const INITIAL_TRANSACTIONS = [
  {
    id: 'txn_001',
    description: 'Salário Mensal',
    amount: 15000.00,
    type: 'income',
    category: 'salary',
    date: '2024-11-01T10:00:00Z',
    status: 'completed',
    createdAt: '2024-11-01T10:00:00Z',
    updatedAt: '2024-11-01T10:00:00Z',
    reconciliationStatus: 'reconciled',
    reconciledAt: '2024-11-01T12:00:00Z',
    isRecurring: true,
    recurrencePattern: 'monthly',
    nextRecurrenceDate: '2024-12-01T10:00:00Z',
    merchantName: 'Empresa XYZ',
    autoCategorized: false,
  },
  {
    id: 'txn_002',
    description: 'Aluguel Apartamento',
    amount: 3500.00,
    type: 'expense',
    category: 'housing',
    date: '2024-11-05T09:00:00Z',
    status: 'completed',
    createdAt: '2024-11-05T09:00:00Z',
    updatedAt: '2024-11-05T09:00:00Z',
    reconciliationStatus: 'reconciled',
    reconciledAt: '2024-11-05T10:00:00Z',
    isRecurring: true,
    recurrencePattern: 'monthly',
    nextRecurrenceDate: '2024-12-05T09:00:00Z',
    receiptUrl: '/receipts/aluguel_nov2024.pdf',
    merchantName: 'Imobiliária ABC',
    autoCategorized: false,
  },
];

const INITIAL_ACCOUNTS = [
  {
    id: 'acc_001',
    name: 'Conta Corrente',
    type: 'checking',
    balance: 12500.00,
    currency: 'BRL',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-11-15T10:00:00Z',
  },
  {
    id: 'acc_002',
    name: 'Poupança',
    type: 'savings',
    balance: 50000.00,
    currency: 'BRL',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-11-01T10:00:00Z',
  },
];

const openDB = (userId: string): Promise<IDBDatabase> => {
  if (!instances[userId]) {
    instances[userId] = { db: null, opening: null };
  }

  if (instances[userId].db) {
    return Promise.resolve(instances[userId].db);
  }

  if (!instances[userId].opening) {
    instances[userId].opening = new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        if (instances[userId]) {
          instances[userId].db = request.result;
        }
        resolve(request.result);
      };

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;

        if (!db.objectStoreNames.contains('transactions')) {
          const transactionStore = db.createObjectStore('transactions', { keyPath: 'id' });
          transactionStore.createIndex('userId', 'userId', { unique: false });
          transactionStore.createIndex('date', 'date', { unique: false });
          transactionStore.createIndex('category', 'category', { unique: false });
          transactionStore.createIndex('type', 'type', { unique: false });
        }

        if (!db.objectStoreNames.contains('accounts')) {
          const accountStore = db.createObjectStore('accounts', { keyPath: 'id' });
          accountStore.createIndex('userId', 'userId', { unique: false });
        }

        if (!db.objectStoreNames.contains('users')) {
          db.createObjectStore('users', { keyPath: 'id' });
        }

        if (!db.objectStoreNames.contains('settings')) {
          db.createObjectStore('settings', { keyPath: 'key' });
        }
      };
    });
  }

  return instances[userId].opening!;
};

export const initializeDB = async (userId: string): Promise<void> => {
  const db = await openDB(userId);

  const initializeStore = async (storeName: StoreName, data: any[]) => {
    return new Promise<void>((resolve, reject) => {
      const transaction = db.transaction(storeName, 'readwrite');
      const store = transaction.objectStore(storeName);

      const countRequest = store.count();
      countRequest.onsuccess = () => {
        if (countRequest.result === 0) {
          const dataWithUserId = data.map(item => ({ ...item, userId }));
          dataWithUserId.forEach(item => {
            store.put(item);
          });
        }
        resolve();
      };
      countRequest.onerror = () => reject(countRequest.error);
    });
  };

  try {
    await initializeStore('transactions', INITIAL_TRANSACTIONS);
    await initializeStore('accounts', INITIAL_ACCOUNTS);
  } catch (error) {
    console.error('[IndexedDB] Erro ao inicializar:', error);
  }
};

export const dbOperations = {
  async getAll<T>(storeName: StoreName, userId: string): Promise<T[]> {
    const db = await openDB(userId);
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(storeName, 'readonly');
      const store = transaction.objectStore(storeName);
      const index = store.index('userId');
      const request = index.getAll(userId);

      request.onsuccess = () => resolve(request.result as T[]);
      request.onerror = () => reject(request.error);
    });
  },

  async getById<T>(storeName: StoreName, userId: string, id: string): Promise<T | null> {
    const db = await openDB(userId);
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(storeName, 'readonly');
      const store = transaction.objectStore(storeName);
      const request = store.get(id);

      request.onsuccess = () => {
        const result = request.result as T;
        resolve(result && (result as any).userId === userId ? result : null);
      };
      request.onerror = () => reject(request.error);
    });
  },

  async create<T extends { id: string; userId?: string }>(
    storeName: StoreName,
    userId: string,
    data: T
  ): Promise<T> {
    const db = await openDB(userId);
    const item = { ...data, userId };

    return new Promise((resolve, reject) => {
      const transaction = db.transaction(storeName, 'readwrite');
      const store = transaction.objectStore(storeName);
      const request = store.put(item);

      request.onsuccess = () => resolve(item);
      request.onerror = () => reject(request.error);
    });
  },

  async update<T extends { id: string; userId?: string }>(
    storeName: StoreName,
    userId: string,
    data: T
  ): Promise<T> {
    const db = await openDB(userId);

    return new Promise((resolve, reject) => {
      const transaction = db.transaction(storeName, 'readwrite');
      const store = transaction.objectStore(storeName);
      const request = store.put({ ...data, userId });

      request.onsuccess = () => resolve(data);
      request.onerror = () => reject(request.error);
    });
  },

  async delete(storeName: StoreName, userId: string, id: string): Promise<void> {
    const db = await openDB(userId);

    return new Promise((resolve, reject) => {
      const transaction = db.transaction(storeName, 'readwrite');
      const store = transaction.objectStore(storeName);
      const request = store.delete(id);

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  },

  async bulkCreate<T extends { id: string; userId?: string }>(
    storeName: StoreName,
    userId: string,
    data: T[]
  ): Promise<T[]> {
    const db = await openDB(userId);
    const items = data.map(item => ({ ...item, userId }));

    return new Promise((resolve, reject) => {
      const transaction = db.transaction(storeName, 'readwrite');
      const store = transaction.objectStore(storeName);

      items.forEach(item => store.put(item));

      transaction.oncomplete = () => resolve(items);
      transaction.onerror = () => reject(transaction.error);
    });
  },

  async clear(storeName: StoreName, userId: string): Promise<void> {
    const db = await openDB(userId);

    return new Promise((resolve, reject) => {
      const transaction = db.transaction(storeName, 'readwrite');
      const store = transaction.objectStore(storeName);
      const index = store.index('userId');
      const request = index.getAllKeys(userId);

      request.onsuccess = () => {
        const keys = request.result as string[];
        const deleteTransaction = db.transaction(storeName, 'readwrite');
        const deleteStore = deleteTransaction.objectStore(storeName);

        keys.forEach(key => deleteStore.delete(key));

        deleteTransaction.oncomplete = () => resolve();
        deleteTransaction.onerror = () => reject(deleteTransaction.error);
      };
      request.onerror = () => reject(request.error);
    });
  },
};

export const usersDB = {
  async create(user: { id: string; name: string; email: string }): Promise<void> {
    const db = await openDB('current');
    return new Promise((resolve, reject) => {
      const tx = db.transaction('users', 'readwrite');
      const store = tx.objectStore('users');
      const request = store.put(user);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  },
  async getCurrentUser(): Promise<unknown | null> {
    const db = await openDB('current');
    return new Promise((resolve, reject) => {
      const tx = db.transaction('users', 'readonly');
      const store = tx.objectStore('users');
      const request = store.getAll();
      request.onsuccess = () => {
        const users = request.result as unknown[];
        resolve(users.length > 0 ? users[users.length - 1] : null);
      };
      request.onerror = () => reject(request.error);
    });
  },
  async clear(): Promise<void> {
    const db = await openDB('current');
    return new Promise((resolve, reject) => {
      const tx = db.transaction('users', 'readwrite');
      const store = tx.objectStore('users');
      const request = store.clear();
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  },
};

export const accountsDB = {
  async getAll(userId: string) {
    return dbOperations.getAll('accounts', userId);
  },
  async getById(userId: string, id: string) {
    return dbOperations.getById('accounts', userId, id);
  },
  async create(userId: string, data: { id: string } & Record<string, unknown>) {
    return dbOperations.create('accounts', userId, data);
  },
};

export const transactionsDB = {
  async getAll(userId: string) {
    return dbOperations.getAll('transactions', userId);
  },
  async getById(userId: string, id: string) {
    return dbOperations.getById('transactions', userId, id);
  },
  async create(userId: string, data: { id: string } & Record<string, unknown>) {
    return dbOperations.create('transactions', userId, data);
  },
  async update(userId: string, data: { id: string } & Record<string, unknown>) {
    return dbOperations.update('transactions', userId, data);
  },
  async delete(userId: string, id: string) {
    return dbOperations.delete('transactions', userId, id);
  },
};
