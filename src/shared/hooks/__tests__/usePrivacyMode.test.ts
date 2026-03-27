/**
 * @jest-environment jsdom
 */

import { renderHook, act } from '@testing-library/react';
import { usePrivacyMode } from '../usePrivacyMode';

describe('usePrivacyMode', () => {
  beforeEach(() => {
    localStorage.clear();
    jest.clearAllMocks();
  });

  describe('inicialização', () => {
    it('deve iniciar com modo de privacidade desativado por padrão', () => {
      const { result } = renderHook(() => usePrivacyMode());

      expect(result.current.isPrivacyMode).toBe(false);
    });

    it('deve carregar estado do localStorage se existir', () => {
      localStorage.setItem('privacy_mode_enabled', 'true');

      const { result } = renderHook(() => usePrivacyMode());

      expect(result.current.isPrivacyMode).toBe(true);
    });

    it('deve lidar com erro ao ler localStorage', () => {
      const originalGetItem = localStorage.getItem;
      localStorage.getItem = jest.fn().mockImplementation(() => {
        throw new Error('localStorage não disponível');
      });

      const { result } = renderHook(() => usePrivacyMode());

      expect(result.current.isPrivacyMode).toBe(false);

      localStorage.getItem = originalGetItem;
    });
  });

  describe('togglePrivacyMode', () => {
    it('deve alternar entre true e false', () => {
      const { result } = renderHook(() => usePrivacyMode());

      expect(result.current.isPrivacyMode).toBe(false);

      act(() => {
        result.current.togglePrivacyMode();
      });

      expect(result.current.isPrivacyMode).toBe(true);

      act(() => {
        result.current.togglePrivacyMode();
      });

      expect(result.current.isPrivacyMode).toBe(false);
    });

    it('deve salvar no localStorage ao alternar', () => {
      const { result } = renderHook(() => usePrivacyMode());

      act(() => {
        result.current.togglePrivacyMode();
      });

      expect(localStorage.getItem('privacy_mode_enabled')).toBe('true');

      act(() => {
        result.current.togglePrivacyMode();
      });

      expect(localStorage.getItem('privacy_mode_enabled')).toBe('false');
    });
  });

  describe('enablePrivacyMode', () => {
    it('deve ativar o modo de privacidade', () => {
      const { result } = renderHook(() => usePrivacyMode());

      act(() => {
        result.current.enablePrivacyMode();
      });

      expect(result.current.isPrivacyMode).toBe(true);
      expect(localStorage.getItem('privacy_mode_enabled')).toBe('true');
    });

    it('deve permanecer true se já estiver ativado', () => {
      localStorage.setItem('privacy_mode_enabled', 'true');
      const { result } = renderHook(() => usePrivacyMode());

      act(() => {
        result.current.enablePrivacyMode();
      });

      expect(result.current.isPrivacyMode).toBe(true);
    });
  });

  describe('disablePrivacyMode', () => {
    it('deve desativar o modo de privacidade', () => {
      localStorage.setItem('privacy_mode_enabled', 'true');
      const { result } = renderHook(() => usePrivacyMode());

      act(() => {
        result.current.disablePrivacyMode();
      });

      expect(result.current.isPrivacyMode).toBe(false);
      expect(localStorage.getItem('privacy_mode_enabled')).toBe('false');
    });

    it('deve permanecer false se já estiver desativado', () => {
      const { result } = renderHook(() => usePrivacyMode());

      act(() => {
        result.current.disablePrivacyMode();
      });

      expect(result.current.isPrivacyMode).toBe(false);
    });
  });

  describe('formatValue', () => {
    it('deve retornar valor formatado quando modo de privacidade está desativado', () => {
      const { result } = renderHook(() => usePrivacyMode());

      const formatter = (v: number | string) => `R$ ${v}`;
      const formatted = result.current.formatValue(100, formatter);

      expect(formatted).toBe('R$ 100');
    });

    it('deve retornar •••••• quando modo de privacidade está ativado', () => {
      const { result } = renderHook(() => usePrivacyMode());

      act(() => {
        result.current.enablePrivacyMode();
      });

      const formatter = (v: number | string) => `R$ ${v}`;
      const formatted = result.current.formatValue(100, formatter);

      expect(formatted).toBe('••••••');
    });

    it('deve funcionar com string', () => {
      const { result } = renderHook(() => usePrivacyMode());

      act(() => {
        result.current.enablePrivacyMode();
      });

      const formatter = (v: number | string) => `R$ ${v}`;
      const formatted = result.current.formatValue('100', formatter);

      expect(formatted).toBe('••••••');
    });
  });

  describe('persistência no localStorage', () => {
    it('deve salvar no localStorage ao alternar', () => {
      const { result } = renderHook(() => usePrivacyMode());

      act(() => {
        result.current.togglePrivacyMode();
      });

      expect(localStorage.getItem('privacy_mode_enabled')).toBe('true');
    });
  });

  describe('retorno do hook', () => {
    it('deve retornar todas as funções e estados esperados', () => {
      const { result } = renderHook(() => usePrivacyMode());

      expect(result.current).toHaveProperty('isPrivacyMode');
      expect(result.current).toHaveProperty('togglePrivacyMode');
      expect(result.current).toHaveProperty('enablePrivacyMode');
      expect(result.current).toHaveProperty('disablePrivacyMode');
      expect(result.current).toHaveProperty('formatValue');

      expect(typeof result.current.isPrivacyMode).toBe('boolean');
      expect(typeof result.current.togglePrivacyMode).toBe('function');
      expect(typeof result.current.enablePrivacyMode).toBe('function');
      expect(typeof result.current.disablePrivacyMode).toBe('function');
      expect(typeof result.current.formatValue).toBe('function');
    });
  });
});
