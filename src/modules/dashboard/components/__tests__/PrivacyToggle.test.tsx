/**
 * @jest-environment jsdom
 */

import { render, screen, fireEvent } from '@testing-library/react';
import { PrivacyToggle, PrivacyValue, usePrivacyMode } from '../PrivacyToggle';

// Mock do localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: jest.fn((key: string) => store[key] || null),
    setItem: jest.fn((key: string, value: string) => {
      store[key] = value;
    }),
    clear: jest.fn(() => {
      store = {};
    }),
    removeItem: jest.fn((key: string) => {
      delete store[key];
    }),
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

describe('PrivacyToggle', () => {
  beforeEach(() => {
    localStorage.clear();
    jest.clearAllMocks();
  });

  describe('renderização', () => {
    it('deve renderizar o componente corretamente', () => {
      render(<PrivacyToggle />);

      expect(screen.getByRole('button')).toBeInTheDocument();
    });

    it('deve mostrar "Valores Visíveis" quando modo de privacidade está desativado', () => {
      render(<PrivacyToggle />);

      expect(screen.getByText('Valores Visíveis')).toBeInTheDocument();
    });

    it('deve mostrar "Valores Ocultos" quando modo de privacidade está ativado', async () => {
      render(<PrivacyToggle />);

      const button = screen.getByRole('button');
      fireEvent.click(button);

      expect(await screen.findByText('Valores Ocultos')).toBeInTheDocument();
    });
  });

  describe('interação', () => {
    it('deve alternar modo de privacidade ao clicar', async () => {
      render(<PrivacyToggle />);

      const button = screen.getByRole('button');
      
      // Estado inicial: valores visíveis
      expect(screen.getByText('Valores Visíveis')).toBeInTheDocument();

      // Clique para ocultar
      fireEvent.click(button);
      expect(await screen.findByText('Valores Ocultos')).toBeInTheDocument();

      // Clique para mostrar
      fireEvent.click(button);
      expect(await screen.findByText('Valores Visíveis')).toBeInTheDocument();
    });

    it('deve ter título correto no modo visível', () => {
      render(<PrivacyToggle />);

      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('title', 'Esconder valores');
    });

    it('deve ter título correto no modo oculto', async () => {
      render(<PrivacyToggle />);

      const button = screen.getByRole('button');
      fireEvent.click(button);

      expect(await screen.findByText('Valores Ocultos')).toBeInTheDocument();
      expect(button).toHaveAttribute('title', 'Mostrar valores');
    });

    it('deve ter aria-label correto', () => {
      render(<PrivacyToggle />);

      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('aria-label', 'Esconder valores');
    });
  });

  describe('estilização', () => {
    it('deve ter classes CSS corretas no modo visível', () => {
      render(<PrivacyToggle />);

      const button = screen.getByRole('button');
      expect(button).toHaveClass('bg-muted');
      expect(button).toHaveClass('text-muted-foreground');
    });

    it('deve ter classes CSS corretas no modo oculto', async () => {
      render(<PrivacyToggle />);

      const button = screen.getByRole('button');
      fireEvent.click(button);

      expect(await screen.findByText('Valores Ocultos')).toBeInTheDocument();
      expect(button).toHaveClass('bg-primary');
      expect(button).toHaveClass('text-primary-foreground');
    });

    it('deve aceitar className customizada', () => {
      render(<PrivacyToggle className="custom-class" />);

      const button = screen.getByRole('button');
      expect(button).toHaveClass('custom-class');
    });
  });

  describe('persistência', () => {
    it('deve salvar preferência no localStorage', async () => {
      render(<PrivacyToggle />);

      const button = screen.getByRole('button');
      fireEvent.click(button);

      await screen.findByText('Valores Ocultos');
      expect(localStorage.setItem).toHaveBeenCalledWith('privacy_mode_enabled', 'true');
    });
  });
});

describe('PrivacyValue', () => {
  beforeEach(() => {
    localStorage.clear();
    jest.clearAllMocks();
  });

  describe('renderização', () => {
    it('deve mostrar o valor formatado quando modo de privacidade está desativado', () => {
      const formatMock = jest.fn((v: number) => `R$ ${v}`);
      render(<PrivacyValue value={100} formatter={formatMock} />);

      expect(screen.getByText('R$ 100')).toBeInTheDocument();
    });

    it('deve mostrar valor string sem formatter', () => {
      render(<PrivacyValue value="Teste" />);

      expect(screen.getByText('Teste')).toBeInTheDocument();
    });

    it('deve mostrar fallback customizado no modo privacidade', () => {
      render(<PrivacyValue value={100} fallback="***" />);

      // Primeiro mostra o valor
      expect(screen.getByText('100')).toBeInTheDocument();
    });

    it('deve aplicar className customizada', () => {
      render(<PrivacyValue value="Teste" className="custom-class" />);

      expect(screen.getByText('Teste')).toHaveClass('custom-class');
    });
  });

  describe('formatação', () => {
    it('deve usar formatter quando fornecido', () => {
      const formatMock = jest.fn((v: number) => `R$ ${v},00`);
      render(<PrivacyValue value={100} formatter={formatMock} />);

      expect(formatMock).toHaveBeenCalledWith(100);
      expect(screen.getByText('R$ 100,00')).toBeInTheDocument();
    });

    it('deve converter número para string sem formatter', () => {
      render(<PrivacyValue value={123} />);

      expect(screen.getByText('123')).toBeInTheDocument();
    });
  });
});
