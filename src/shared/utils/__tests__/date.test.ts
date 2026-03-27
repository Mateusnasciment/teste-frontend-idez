/**
 * Testes para funções utilitárias de data
 */

import {
  formatDate,
  formatDateTime,
  formatRelativeDate,
  formatMonthYear,
  getStartOfMonth,
  getEndOfMonth,
  isPastDate,
  isFutureDate,
  getDaysDifference,
  isValidISODate,
  timestampToISO,
} from '../date';

describe('date utils', () => {
  const mockDate = new Date('2024-11-25T10:30:00');
  const mockISODate = '2024-11-25T10:30:00';

  beforeAll(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2024-11-25T12:00:00'));
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  describe('formatDate', () => {
    it('deve formatar data ISO corretamente', () => {
      expect(formatDate('2024-11-25')).toBe('25/11/2024');
      expect(formatDate('2024-01-05')).toBe('05/01/2024');
    });

    it('deve formatar data com hora', () => {
      expect(formatDate('2024-11-25T10:30:00')).toBe('25/11/2024');
    });

    it('deve lançar erro para data inválida', () => {
      expect(() => formatDate('data-inválida')).toThrow('Data inválida');
      expect(() => formatDate('')).toThrow('Data inválida');
    });
  });

  describe('formatDateTime', () => {
    it('deve formatar data com hora corretamente', () => {
      expect(formatDateTime('2024-11-25T10:30:00')).toBe('25/11/2024 às 10:30');
    });

    it('deve formatar objeto Date com hora', () => {
      const date = new Date('2024-11-25T14:45:00');
      expect(formatDateTime(date)).toBe('25/11/2024 às 14:45');
    });

    it('deve lançar erro para data inválida', () => {
      expect(() => formatDateTime('data-inválida')).toThrow('Data inválida');
    });
  });

  describe('formatRelativeDate', () => {
    it('deve retornar "Hoje" para data de hoje', () => {
      expect(formatRelativeDate(new Date())).toBe('Hoje');
    });
  });

  describe('formatMonthYear', () => {
    it('deve formatar mês e ano corretamente', () => {
      expect(formatMonthYear('2024-11-25')).toBe('novembro 2024');
      expect(formatMonthYear('2024-01-15')).toBe('janeiro 2024');
    });

    it('deve formatar objeto Date', () => {
      const date = new Date('2024-11-25');
      expect(formatMonthYear(date)).toBe('novembro 2024');
    });

    it('deve lançar erro para data inválida', () => {
      expect(() => formatMonthYear('data-inválida')).toThrow('Data inválida');
    });
  });

  describe('getStartOfMonth', () => {
    it('deve retornar primeiro dia do mês', () => {
      const result = getStartOfMonth(new Date('2024-11-25'));
      expect(result.getDate()).toBe(1);
      expect(result.getMonth()).toBe(10); // Novembro é mês 10 (0-indexed)
      expect(result.getFullYear()).toBe(2024);
    });

    it('deve usar data atual se não fornecida', () => {
      const result = getStartOfMonth();
      expect(result.getDate()).toBe(1);
      expect(result.getMonth()).toBe(10);
    });

    it('deve lidar com string ISO', () => {
      const result = getStartOfMonth('2024-06-15');
      expect(result.getDate()).toBe(1);
      expect(result.getMonth()).toBe(5);
    });
  });

  describe('getEndOfMonth', () => {
    it('deve retornar último dia do mês', () => {
      const result = getEndOfMonth(new Date('2024-11-25'));
      expect(result.getDate()).toBe(30);
      expect(result.getMonth()).toBe(10);
      expect(result.getFullYear()).toBe(2024);
    });

    it('deve retornar 31 para meses com 31 dias', () => {
      const result = getEndOfMonth(new Date('2024-12-15'));
      expect(result.getDate()).toBe(31);
    });

    it('deve retornar 28/29 para fevereiro', () => {
      // 2024 é ano bissexto
      const result = getEndOfMonth(new Date('2024-02-15'));
      expect(result.getDate()).toBe(29);
    });

    it('deve usar data atual se não fornecida', () => {
      const result = getEndOfMonth();
      expect(result.getDate()).toBe(30);
    });
  });

  describe('isPastDate', () => {
    it('deve retornar true para data no passado', () => {
      expect(isPastDate('2024-01-01')).toBe(true);
      expect(isPastDate('2020-06-15')).toBe(true);
    });

    it('deve retornar false para data no futuro', () => {
      expect(isPastDate('2025-01-01')).toBe(false);
      expect(isPastDate('2030-06-15')).toBe(false);
    });

    it('deve lidar com objeto Date', () => {
      const pastDate = new Date('2020-01-01');
      expect(isPastDate(pastDate)).toBe(true);
    });
  });

  describe('isFutureDate', () => {
    it('deve retornar true para data no futuro', () => {
      expect(isFutureDate('2025-01-01')).toBe(true);
      expect(isFutureDate('2030-06-15')).toBe(true);
    });

    it('deve retornar false para data no passado', () => {
      expect(isFutureDate('2024-01-01')).toBe(false);
      expect(isFutureDate('2020-06-15')).toBe(false);
    });

    it('deve lidar com objeto Date', () => {
      const futureDate = new Date('2030-01-01');
      expect(isFutureDate(futureDate)).toBe(true);
    });
  });

  describe('getDaysDifference', () => {
    it('deve calcular diferença em dias', () => {
      const from = '2024-11-01';
      const to = '2024-11-25';
      expect(getDaysDifference(from, to)).toBe(24);
    });

    it('deve usar data atual como toDate se não fornecida', () => {
      const from = '2024-11-01';
      const result = getDaysDifference(from);
      expect(result).toBeGreaterThanOrEqual(0);
    });

    it('deve retornar negativo se from for maior que to', () => {
      const from = '2024-11-25';
      const to = '2024-11-01';
      expect(getDaysDifference(from, to)).toBe(-24);
    });

    it('deve lidar com objetos Date', () => {
      const from = new Date('2024-11-01');
      const to = new Date('2024-11-25');
      expect(getDaysDifference(from, to)).toBe(24);
    });
  });

  describe('isValidISODate', () => {
    it('deve retornar true para data ISO válida', () => {
      expect(isValidISODate('2024-11-25')).toBe(true);
      expect(isValidISODate('2024-01-01T00:00:00')).toBe(true);
    });

    it('deve retornar false para data ISO inválida', () => {
      expect(isValidISODate('not-a-date')).toBe(false);
      expect(isValidISODate('')).toBe(false);
      expect(isValidISODate('2024-13-40')).toBe(false);
    });
  });

  describe('timestampToISO', () => {
    it('deve converter timestamp para string ISO', () => {
      const timestamp = Date.now();
      const result = timestampToISO(timestamp);
      expect(typeof result).toBe('string');
      expect(result).toMatch(/\d{4}-\d{2}-\d{2}/);
    });
  });
});
