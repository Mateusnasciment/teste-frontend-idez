/**
 * Testes para funções utilitárias de moeda
 */

import {
  formatCurrency,
  formatCurrencyCompact,
  parseCurrency,
  centsToUnits,
  unitsToCents,
  safeSum,
  safeSubtract,
  calculatePercentage,
  isValidMonetaryValue,
  formatPercentage,
  getMonetaryValueClass,
} from '../currency';

describe('currency utils', () => {
  describe('formatCurrency', () => {
    it('deve formatar valor inteiro corretamente', () => {
      expect(formatCurrency(100)).toMatch(/R\$\s?100,00/);
      expect(formatCurrency(1000)).toMatch(/R\$\s?1\.000,00/);
    });

    it('deve formatar valor decimal corretamente', () => {
      expect(formatCurrency(100.5)).toMatch(/R\$\s?100,50/);
      expect(formatCurrency(100.99)).toMatch(/R\$\s?100,99/);
    });

    it('deve formatar valor zero', () => {
      expect(formatCurrency(0)).toMatch(/R\$\s?0,00/);
    });

    it('deve formatar valores negativos', () => {
      expect(formatCurrency(-100)).toMatch(/-R\$\s?100,00/);
      expect(formatCurrency(-50.5)).toMatch(/-R\$\s?50,50/);
    });

    it('deve formatar valores grandes', () => {
      expect(formatCurrency(1000000)).toMatch(/R\$\s?1\.000\.000,00/);
    });
  });

  describe('formatCurrencyCompact', () => {
    it('deve formatar valores pequenos normalmente', () => {
      expect(formatCurrencyCompact(100)).toMatch(/R\$/);
      expect(formatCurrencyCompact(500)).toMatch(/R\$/);
    });

    it('deve usar notação compacta para milhares', () => {
      const result = formatCurrencyCompact(1500);
      expect(result).toContain('R$');
      expect(result).toContain('mil');
    });

    it('deve usar notação compacta para milhões', () => {
      const result = formatCurrencyCompact(1500000);
      expect(result).toContain('R$');
      expect(result).toMatch(/mi|milhões/);
    });
  });

  describe('parseCurrency', () => {
    it('deve parsear string formatada como moeda', () => {
      expect(parseCurrency('R$ 100,00')).toBe(100);
      expect(parseCurrency('R$ 1.000,00')).toBe(1000);
    });

    it('deve parsear valor decimal', () => {
      expect(parseCurrency('R$ 100,50')).toBe(100.5);
      expect(parseCurrency('R$ 99,99')).toBe(99.99);
    });

    it('deve lidar com string sem R$', () => {
      expect(parseCurrency('100,00')).toBe(100);
    });

    it('deve retornar 0 para string inválida', () => {
      expect(parseCurrency('')).toBe(0);
      expect(parseCurrency('abc')).toBe(0);
      expect(parseCurrency('R$')).toBe(0);
    });

    it('deve lidar com espaços extras', () => {
      expect(parseCurrency('  R$ 100,00  ')).toBe(100);
    });
  });

  describe('centsToUnits', () => {
    it('deve converter centavos para unidades', () => {
      expect(centsToUnits(100)).toBe(1);
      expect(centsToUnits(10000)).toBe(100);
    });

    it('deve converter centavos decimais', () => {
      expect(centsToUnits(150)).toBe(1.5);
      expect(centsToUnits(199)).toBe(1.99);
    });

    it('deve arredondar corretamente', () => {
      expect(centsToUnits(99.4)).toBe(0.99);
      expect(centsToUnits(99.6)).toBe(1);
    });

    it('deve lidar com zero', () => {
      expect(centsToUnits(0)).toBe(0);
    });
  });

  describe('unitsToCents', () => {
    it('deve converter unidades para centavos', () => {
      expect(unitsToCents(1)).toBe(100);
      expect(unitsToCents(100)).toBe(10000);
    });

    it('deve converter decimal para centavos', () => {
      expect(unitsToCents(1.5)).toBe(150);
      expect(unitsToCents(0.99)).toBe(99);
    });

    it('deve arredondar corretamente', () => {
      expect(unitsToCents(1.999)).toBe(200);
    });

    it('deve lidar com zero', () => {
      expect(unitsToCents(0)).toBe(0);
    });
  });

  describe('safeSum', () => {
    it('deve somar valores corretamente', () => {
      expect(safeSum(100, 200, 300)).toBe(600);
    });

    it('deve somar valores decimais com precisão', () => {
      expect(safeSum(0.1, 0.2)).toBe(0.3);
      expect(safeSum(10.10, 20.20, 30.30)).toBe(60.60);
    });

    it('deve lidar com array vazio', () => {
      expect(safeSum()).toBe(0);
    });

    it('deve lidar com valores negativos', () => {
      expect(safeSum(100, -50)).toBe(50);
    });

    it('deve evitar erros de ponto flutuante', () => {
      // 0.1 + 0.2 em JS puro = 0.30000000000000004
      expect(safeSum(0.1, 0.2, 0.3)).toBe(0.6);
    });
  });

  describe('safeSubtract', () => {
    it('deve subtrair valores corretamente', () => {
      expect(safeSubtract(100, 50)).toBe(50);
    });

    it('deve subtrair valores decimais com precisão', () => {
      expect(safeSubtract(100.50, 50.25)).toBe(50.25);
    });

    it('deve lidar com resultado negativo', () => {
      expect(safeSubtract(50, 100)).toBe(-50);
    });
  });

  describe('calculatePercentage', () => {
    it('deve calcular porcentagem corretamente', () => {
      expect(calculatePercentage(100, 10)).toBe(10);
      expect(calculatePercentage(200, 25)).toBe(50);
    });

    it('deve calcular porcentagem decimal', () => {
      expect(calculatePercentage(100, 15.5)).toBe(15.5);
    });

    it('deve lidar com porcentagem zero', () => {
      expect(calculatePercentage(100, 0)).toBe(0);
    });

    it('deve lidar com valores decimais', () => {
      expect(calculatePercentage(99.99, 10)).toBe(10);
    });
  });

  describe('isValidMonetaryValue', () => {
    it('deve retornar true para valores válidos', () => {
      expect(isValidMonetaryValue(100)).toBe(true);
      expect(isValidMonetaryValue(0)).toBe(true);
      expect(isValidMonetaryValue(99.99)).toBe(true);
    });

    it('deve retornar false para valores negativos', () => {
      expect(isValidMonetaryValue(-100)).toBe(false);
    });

    it('deve retornar false para valores não numéricos', () => {
      expect(isValidMonetaryValue('100' as unknown as number)).toBe(false);
      expect(isValidMonetaryValue(null as unknown as number)).toBe(false);
      expect(isValidMonetaryValue(undefined as unknown as number)).toBe(false);
    });

    it('deve retornar false para Infinity', () => {
      expect(isValidMonetaryValue(Infinity)).toBe(false);
      expect(isValidMonetaryValue(-Infinity)).toBe(false);
      expect(isValidMonetaryValue(NaN)).toBe(false);
    });

    it('deve retornar false para valores muito grandes', () => {
      expect(isValidMonetaryValue(999999999999)).toBe(false);
    });

    it('deve retornar false para mais de 2 casas decimais', () => {
      expect(isValidMonetaryValue(100.999)).toBe(false);
    });
  });

  describe('formatPercentage', () => {
    it('deve formatar porcentagem positiva com +', () => {
      expect(formatPercentage(10)).toMatch(/\+10,0%/);
      expect(formatPercentage(25.5)).toMatch(/\+25,5%/);
    });

    it('deve formatar porcentagem negativa', () => {
      expect(formatPercentage(-10)).toMatch(/-10,0%/);
      expect(formatPercentage(-5.5)).toMatch(/-5,5%/);
    });

    it('deve formatar zero', () => {
      expect(formatPercentage(0)).toMatch(/0,0%/);
    });

    it('deve formatar com casas decimais', () => {
      const result = formatPercentage(10.123);
      expect(result).toMatch(/10,/);
    });
  });

  describe('getMonetaryValueClass', () => {
    it('deve retornar text-success para valor positivo', () => {
      expect(getMonetaryValueClass(100)).toBe('text-success');
    });

    it('deve retornar text-destructive para valor negativo', () => {
      expect(getMonetaryValueClass(-100)).toBe('text-destructive');
    });

    it('deve retornar text-muted-foreground para zero', () => {
      expect(getMonetaryValueClass(0)).toBe('text-muted-foreground');
    });
  });
});
