/**
 * Utilitário IndexedDB para cache offline
 * 
 * Fornece uma API simples para armazenar dados em cache no navegador
 * quando a aplicação estiver offline.
 */

const DB_NAME = 'digital-account-db';
const DB_VERSION = 1;

export type StoreName = 'transactions' | 'accounts' | 'user';

interface DbInstance {
  db: IDBDatabase | null;
  opening: Promise<IDBDatabase> | null;
}

const instances: Record<string, DbInstance> = {};

/**
 * Abre uma conexão com o IndexedDB
 */
export function openDB(storeName: string): Promise<IDBDatabase> {
  if (instances[storeName]?.db) {
    return Promise.resolve(instances[storeName].db!);
  }

  if (instances[storeName]?.opening) {
    return instances[storeName].opening;
  }

  instances[storeName] = { db: null, opening: null };

  const request = indexedDB.open(DB_NAME, DB_VERSION);

  request.onupgradeneeded = (event) => {
    const db = (event.target as IDBOpenDBRequest).result;
    
    if (!db.objectStoreNames.contains(storeName)) {
      db.createObjectStore(storeName, { keyPath: 'id' });
    }
  };

  const openingPromise = new Promise<IDBDatabase>((resolve, reject) => {
    request.onsuccess = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      const instance = instances[storeName];
      if (instance) {
        instance.db = db;
        instance.opening = null;
      }
      resolve(db);
    };

    request.onerror = () => {
      const instance = instances[storeName];
      if (instance) {
        instance.opening = null;
      }
      reject(request.error);
    };
  });

  instances[storeName].opening = openingPromise;
  return openingPromise;
}

/**
 * Salva dados no cache
 */
export async function setCache<T extends { id: string }>(
  storeName: StoreName,
  data: T
): Promise<void> {
  const db = await openDB(storeName);
  
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(storeName, 'readwrite');
    const store = transaction.objectStore(storeName);
    const request = store.put(data);

    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

/**
 * Salva múltiplos itens no cache
 */
export async function setCacheMany<T extends { id: string }>(
  storeName: StoreName,
  data: T[]
): Promise<void> {
  const db = await openDB(storeName);
  
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(storeName, 'readwrite');
    const store = transaction.objectStore(storeName);

    data.forEach((item) => {
      store.put(item);
    });

    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
  });
}

/**
 * Recupera dados do cache
 */
export async function getCache<T>(
  storeName: StoreName,
  id: string
): Promise<T | null> {
  const db = await openDB(storeName);
  
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(storeName, 'readonly');
    const store = transaction.objectStore(storeName);
    const request = store.get(id);

    request.onsuccess = () => resolve(request.result || null);
    request.onerror = () => reject(request.error);
  });
}

/**
 * Recupera todos os itens do cache
 */
export async function getAllCache<T>(
  storeName: StoreName
): Promise<T[]> {
  const db = await openDB(storeName);
  
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(storeName, 'readonly');
    const store = transaction.objectStore(storeName);
    const request = store.getAll();

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

/**
 * Remove um item do cache
 */
export async function deleteCache(
  storeName: StoreName,
  id: string
): Promise<void> {
  const db = await openDB(storeName);
  
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(storeName, 'readwrite');
    const store = transaction.objectStore(storeName);
    const request = store.delete(id);

    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

/**
 * Limpa todo o cache de uma store
 */
export async function clearCache(storeName: StoreName): Promise<void> {
  const db = await openDB(storeName);
  
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(storeName, 'readwrite');
    const store = transaction.objectStore(storeName);
    const request = store.clear();

    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

/**
 * Verifica se o navegador suporta IndexedDB
 */
export function isIndexedDBSupported(): boolean {
  return typeof indexedDB !== 'undefined';
}

/**
 * Hook utilitário para usar cache com fallback de rede
 */
export async function fetchWithCache<T>(
  key: string,
  storeName: StoreName,
  fetchFn: () => Promise<T>,
  options?: {
    staleWhileRevalidate?: boolean;
    maxAge?: number; // em segundos
  }
): Promise<{ data: T | null; fromCache: boolean }> {
  const { staleWhileRevalidate = true, maxAge = 300 } = options || {};

  try {
    // Tenta obter do cache primeiro
    const cached = await getCache<{ value: T; timestamp: number }>(storeName, key);
    
    if (cached) {
      const isStale = Date.now() - cached.timestamp > maxAge * 1000;
      
      // Se não estiver stale ou se não quiser revalidar, retorna do cache
      if (!isStale || !staleWhileRevalidate) {
        return { data: cached.value, fromCache: true };
      }
      
      // Se estiver stale, faz revalidação em background
      fetchFn()
        .then((freshData) => {
          setCache(storeName, {
            id: key,
            value: freshData,
            timestamp: Date.now(),
          });
        })
        .catch(console.error);
      
      // Retorna dados stale enquanto revalida
      return { data: cached.value, fromCache: true };
    }
  } catch (error) {
    console.error('[Cache] Erro ao ler cache:', error);
  }

  // Se não tem cache, busca da rede
  try {
    const data = await fetchFn();
    
    // Salva no cache
    await setCache(storeName, {
      id: key,
      value: data,
      timestamp: Date.now(),
    });
    
    return { data, fromCache: false };
  } catch (error) {
    console.error('[Cache] Erro ao buscar dados:', error);
    return { data: null, fromCache: false };
  }
}
