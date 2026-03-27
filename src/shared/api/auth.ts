import { LoginCredentials, RegisterCredentials, User } from '../types/auth';
import { usersDB, isIndexedDBSupported } from '../utils/indexedDBService';

const API_URL = import.meta.env.VITE_API_URL || '/api';

const hasIndexedDB = isIndexedDBSupported();

export const authApi = {
  async login(credentials: LoginCredentials): Promise<User> {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
      credentials: 'include',
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Erro ao fazer login' }));
      throw new Error(error.message || 'Erro ao fazer login');
    }

    const user = await response.json();

    if (hasIndexedDB) {
      await usersDB.create({ id: user.id, name: user.name, email: user.email }).catch(console.error);
    }

    return user;
  },

  async register(data: RegisterCredentials): Promise<User> {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
      credentials: 'include',
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Erro ao registrar' }));
      throw new Error(error.message || 'Erro ao registrar');
    }

    const user = await response.json();

    if (hasIndexedDB) {
      await usersDB.create({ id: user.id, name: user.name, email: user.email }).catch(console.error);
    }

    return user;
  },

  async logout(): Promise<void> {
    await fetch(`${API_URL}/auth/logout`, {
      method: 'POST',
      credentials: 'include',
    });

    if (hasIndexedDB) {
      await usersDB.clear().catch(console.error);
    }
  },

  async getCurrentUser(): Promise<User | null> {
    if (hasIndexedDB) {
      const user = await usersDB.getCurrentUser().catch(() => null);
      if (user) {
        return user as unknown as User;
      }
    }

    try {
      const response = await fetch(`${API_URL}/auth/me`, {
        method: 'GET',
        credentials: 'include',
      });

      if (!response.ok) {
        return null;
      }

      return response.json();
    } catch {
      return null;
    }
  },
};
