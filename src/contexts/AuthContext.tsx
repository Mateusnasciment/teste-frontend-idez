import { createContext, useContext, useEffect, useState, type ReactNode, useCallback, useMemo, useTransition } from 'react';
import { authApi } from '../shared/api/auth';
import type { AuthState } from '../shared/types/auth';

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  isPending: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true,
  });

  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    authApi
      .getCurrentUser()
      .then((user) => {
        setState({
          user,
          isAuthenticated: !!user,
          isLoading: false,
        });
      })
      .catch(() => {
        setState({
          user: null,
          isAuthenticated: false,
          isLoading: false,
        });
      });
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const user = await authApi.login({ email, password });
    startTransition(() => {
      setState({
        user,
        isAuthenticated: true,
        isLoading: false,
      });
    });
  }, []);

  const register = useCallback(async (name: string, email: string, password: string) => {
    const user = await authApi.register({ name, email, password });
    startTransition(() => {
      setState({
        user,
        isAuthenticated: true,
        isLoading: false,
      });
    });
  }, []);

  const logout = useCallback(async () => {
    await authApi.logout();
    startTransition(() => {
      setState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
      });
    });
  }, []);

  const contextValue = useMemo(
    () => ({
      ...state,
      login,
      register,
      logout,
      isPending,
    }),
    [state, login, register, logout, isPending]
  );

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
}
