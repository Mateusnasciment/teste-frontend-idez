/**
 * @jest-environment jsdom
 */

import { renderHook, waitFor, act } from '@testing-library/react';
import { AuthProvider, useAuth } from '../AuthContext';
import type { User } from '../../shared/types/auth';

// Mock do authApi
jest.mock('../../shared/api/auth', () => ({
  authApi: {
    getCurrentUser: jest.fn(),
    login: jest.fn(),
    register: jest.fn(),
    logout: jest.fn(),
  },
}));

const mockAuthApi = jest.requireMock('../../shared/api/auth').authApi;

// Wrapper para renderizar hooks com contexto
const wrapper = ({ children }: { children: React.ReactNode }) => (
  <AuthProvider>{children}</AuthProvider>
);

describe('AuthContext', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('useAuth', () => {
    it('deve carregar usuário atual ao inicializar', async () => {
      const mockUser: User = {
        id: '1',
        name: 'João Silva',
        email: 'joao@example.com',
      };

      mockAuthApi.getCurrentUser.mockResolvedValue(mockUser);

      const { result } = renderHook(() => useAuth(), { wrapper });

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      expect(result.current.isAuthenticated).toBe(true);
      expect(result.current.user).toEqual(mockUser);
      expect(mockAuthApi.getCurrentUser).toHaveBeenCalledTimes(1);
    });

    it('deve lidar com erro ao carregar usuário atual', async () => {
      mockAuthApi.getCurrentUser.mockRejectedValue(new Error('Não autorizado'));

      const { result } = renderHook(() => useAuth(), { wrapper });

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      expect(result.current.isAuthenticated).toBe(false);
      expect(result.current.user).toBeNull();
    });
  });

  describe('AuthProvider', () => {
    it('deve renderizar children', () => {
      renderHook(
        () => (
          <AuthProvider>
            <div data-testid="child">Teste</div>
          </AuthProvider>
        ),
        { wrapper: undefined }
      );
    });
  });
});
