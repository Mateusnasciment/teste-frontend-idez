/**
 * Testes Unitários para Schemas de Transação com Zod
 */

import { z } from 'zod';
import {
  transactionTypeSchema,
  transactionStatusSchema,
  transactionCategorySchema,
  monetaryAmountSchema,
  monetaryStringSchema,
  dateSchema,
  optionalDateSchema,
  descriptionSchema,
  tagsSchema,
  createTransactionSchema,
  updateTransactionSchema,
  transactionFiltersSchema,
  paginationSchema,
  transactionSchema,
  validateTransactionForm,
} from '@modules/transactions/schemas/transaction.schema';

describe('Transaction Schemas', () => {
  describe('transactionTypeSchema', () => {
    it('deve validar income', () => {
      expect(transactionTypeSchema.parse('income')).toBe('income');
    });

    it('deve validar expense', () => {
      expect(transactionTypeSchema.parse('expense')).toBe('expense');
    });

    it('deve rejeitar valor inválido', () => {
      expect(() => transactionTypeSchema.parse('invalid')).toThrow();
    });

    it('deve rejeitar string vazia', () => {
      expect(() => transactionTypeSchema.parse('')).toThrow();
    });

    it('deve rejeitar número', () => {
      expect(() => transactionTypeSchema.parse(123)).toThrow();
    });
  });

  describe('transactionStatusSchema', () => {
    it('deve validar pending', () => {
      expect(transactionStatusSchema.parse('pending')).toBe('pending');
    });

    it('deve validar completed', () => {
      expect(transactionStatusSchema.parse('completed')).toBe('completed');
    });

    it('deve validar cancelled', () => {
      expect(transactionStatusSchema.parse('cancelled')).toBe('cancelled');
    });

    it('deve validar failed', () => {
      expect(transactionStatusSchema.parse('failed')).toBe('failed');
    });

    it('deve rejeitar valor inválido', () => {
      expect(() => transactionStatusSchema.parse('invalid')).toThrow();
    });
  });

  describe('transactionCategorySchema', () => {
    const validCategories = [
      'salary',
      'freelance',
      'investment',
      'transfer',
      'housing',
      'food',
      'transport',
      'entertainment',
      'health',
      'utilities',
      'shopping',
      'education',
      'insurance',
      'other',
    ];

    validCategories.forEach((category) => {
      it(`deve validar ${category}`, () => {
        expect(transactionCategorySchema.parse(category)).toBe(category);
      });
    });

    it('deve rejeitar categoria inválida', () => {
      expect(() => transactionCategorySchema.parse('invalid')).toThrow();
    });
  });

  describe('monetaryAmountSchema', () => {
    it('deve validar número positivo', () => {
      expect(monetaryAmountSchema.parse(100)).toBe(100);
    });

    it('deve validar número decimal', () => {
      expect(monetaryAmountSchema.parse(100.50)).toBe(100.5);
    });

    it('deve rejeitar zero ou negativo', () => {
      expect(() => monetaryAmountSchema.parse(0)).toThrow();
      expect(() => monetaryAmountSchema.parse(-100)).toThrow('Valor deve ser maior que zero');
    });

    it('deve validar valor máximo', () => {
      expect(monetaryAmountSchema.parse(999999999.99)).toBe(999999999.99);
    });

    it('deve rejeitar valor acima do máximo', () => {
      expect(() => monetaryAmountSchema.parse(1000000000)).toThrow('Valor excede o limite permitido');
    });

    it('deve rejeitar string', () => {
      expect(() => monetaryAmountSchema.parse('100')).toThrow();
    });

    it('deve rejeitar null', () => {
      expect(() => monetaryAmountSchema.parse(null)).toThrow();
    });

    it('deve rejeitar undefined', () => {
      expect(() => monetaryAmountSchema.parse(undefined)).toThrow('Valor é obrigatório');
    });

    it('deve rejeitar Infinity', () => {
      expect(() => monetaryAmountSchema.parse(Infinity)).toThrow();
    });

    it('deve rejeitar NaN', () => {
      expect(() => monetaryAmountSchema.parse(NaN)).toThrow();
    });
  });

  describe('monetaryStringSchema', () => {
    it('deve parsear string sem formatação', () => {
      expect(monetaryStringSchema.parse('1000')).toBe(1000);
    });

    it('deve parsear valor decimal', () => {
      expect(monetaryStringSchema.parse('1234,56')).toBe(1234.56);
    });

    it('deve rejeitar string inválida', () => {
      expect(() => monetaryStringSchema.parse('abc')).toThrow('Valor monetário inválido');
    });

    it('deve rejeitar string vazia', () => {
      expect(() => monetaryStringSchema.parse('')).toThrow('Valor monetário inválido');
    });
  });

  describe('dateSchema', () => {
    it('deve validar data ISO válida', () => {
      const result = dateSchema.parse('2024-11-25T10:00:00Z');
      expect(result).toBe('2024-11-25T10:00:00Z');
    });

    it('deve rejeitar data inválida', () => {
      expect(() => dateSchema.parse('invalid-date')).toThrow();
    });

    it('deve rejeitar string vazia', () => {
      expect(() => dateSchema.parse('')).toThrow();
    });

    it('deve rejeitar data no futuro', () => {
      const futureDate = new Date();
      futureDate.setDate(futureDate.getDate() + 1);
      expect(() => dateSchema.parse(futureDate.toISOString())).toThrow('Data não pode ser no futuro');
    });

    it('deve aceitar data de hoje', () => {
      const today = new Date().toISOString();
      expect(dateSchema.parse(today)).toBe(today);
    });
  });

  describe('optionalDateSchema', () => {
    it('deve validar data ISO válida', () => {
      expect(optionalDateSchema.parse('2024-11-25T10:00:00Z')).toBe('2024-11-25T10:00:00Z');
    });

    it('deve aceitar undefined', () => {
      expect(optionalDateSchema.parse(undefined)).toBeUndefined();
    });

    it('deve rejeitar data inválida', () => {
      expect(() => optionalDateSchema.parse('invalid')).toThrow();
    });
  });

  describe('descriptionSchema', () => {
    it('deve validar descrição válida', () => {
      expect(descriptionSchema.parse('Descrição da transação')).toBe('Descrição da transação');
    });

    it('deve validar descrição mínima (3 chars)', () => {
      expect(descriptionSchema.parse('ABC')).toBe('ABC');
    });

    it('deve validar descrição máxima (200 chars)', () => {
      const maxDesc = 'A'.repeat(200);
      expect(descriptionSchema.parse(maxDesc)).toBe(maxDesc);
    });

    it('deve fazer trim da descrição', () => {
      expect(descriptionSchema.parse('  Descrição  ')).toBe('Descrição');
    });

    it('deve rejeitar descrição curta (< 3 chars)', () => {
      expect(() => descriptionSchema.parse('AB')).toThrow('Descrição deve ter pelo menos 3 caracteres');
    });

    it('deve rejeitar descrição vazia ou undefined', () => {
      expect(() => descriptionSchema.parse('')).toThrow();
      expect(() => descriptionSchema.parse(undefined)).toThrow();
    });

    it('deve rejeitar descrição muito longa (> 200 chars)', () => {
      expect(() => descriptionSchema.parse('A'.repeat(201))).toThrow('Descrição deve ter no máximo 200 caracteres');
    });
  });

  describe('tagsSchema', () => {
    it('deve validar array de tags válido', () => {
      expect(tagsSchema.parse(['tag1', 'tag2'])).toEqual(['tag1', 'tag2']);
    });

    it('deve validar array vazio', () => {
      expect(tagsSchema.parse([])).toEqual([]);
    });

    it('deve validar tag única', () => {
      expect(tagsSchema.parse(['única'])).toEqual(['única']);
    });

    it('deve validar máximo de 5 tags', () => {
      expect(tagsSchema.parse(['1', '2', '3', '4', '5'])).toHaveLength(5);
    });

    it('deve validar tag com 30 caracteres', () => {
      expect(tagsSchema.parse(['A'.repeat(30)])).toEqual(['A'.repeat(30)]);
    });

    it('deve rejeitar mais de 5 tags', () => {
      expect(() => tagsSchema.parse(['1', '2', '3', '4', '5', '6'])).toThrow('Máximo de 5 tags');
    });

    it('deve rejeitar tag com mais de 30 caracteres', () => {
      expect(() => tagsSchema.parse(['A'.repeat(31)])).toThrow();
    });

    it('deve rejeitar array de números', () => {
      expect(() => tagsSchema.parse([1, 2, 3])).toThrow();
    });
  });

  describe('createTransactionSchema', () => {
    const validData = {
      description: 'Salário Mensal',
      amount: 5000,
      type: 'income' as const,
      category: 'salary' as const,
      date: '2024-11-01T10:00:00Z',
    };

    it('deve validar transação completa', () => {
      expect(createTransactionSchema.parse(validData)).toEqual(validData);
    });

    it('deve validar sem date (usa default)', () => {
      const { date, ...rest } = validData;
      const result = createTransactionSchema.parse(rest);
      expect(result.date).toBeDefined();
    });

    it('deve validar com tags opcionais', () => {
      const data = { ...validData, tags: ['trabalho', 'mensal'] };
      expect(createTransactionSchema.parse(data)).toEqual(data);
    });

    it('deve validar com notes opcionais', () => {
      const data = { ...validData, notes: 'Notas adicionais' };
      expect(createTransactionSchema.parse(data)).toEqual(data);
    });

    it('deve validar com accountId opcional', () => {
      const data = { ...validData, accountId: '123e4567-e89b-12d3-a456-426614174000' };
      expect(createTransactionSchema.parse(data)).toEqual(data);
    });

    it('deve rejeitar sem description', () => {
      const { description, ...rest } = validData;
      expect(() => createTransactionSchema.parse(rest)).toThrow();
    });

    it('deve rejeitar sem amount', () => {
      const { amount, ...rest } = validData;
      expect(() => createTransactionSchema.parse(rest)).toThrow();
    });

    it('deve rejeitar sem type', () => {
      const { type, ...rest } = validData;
      expect(() => createTransactionSchema.parse(rest)).toThrow();
    });

    it('deve rejeitar sem category', () => {
      const { category, ...rest } = validData;
      expect(() => createTransactionSchema.parse(rest)).toThrow();
    });

    it('deve rejeitar amount negativo', () => {
      const data = { ...validData, amount: -100 };
      expect(() => createTransactionSchema.parse(data)).toThrow();
    });
  });

  describe('updateTransactionSchema', () => {
    it('deve validar apenas id', () => {
      const data = { id: '123e4567-e89b-12d3-a456-426614174000' };
      expect(updateTransactionSchema.parse(data)).toEqual(data);
    });

    it('deve validar com campos opcionais', () => {
      const data = {
        id: '123e4567-e89b-12d3-a456-426614174000',
        description: 'Nova descrição',
        amount: 1000,
      };
      expect(updateTransactionSchema.parse(data)).toEqual(data);
    });

    it('deve rejeitar id inválido', () => {
      const data = { id: 'invalid-uuid' };
      expect(() => updateTransactionSchema.parse(data)).toThrow('ID inválido');
    });

    it('deve rejeitar sem id', () => {
      expect(() => updateTransactionSchema.parse({})).toThrow();
    });
  });

  describe('transactionFiltersSchema', () => {
    it('deve validar objeto vazio', () => {
      expect(transactionFiltersSchema.parse({})).toEqual({});
    });

    it('deve validar type', () => {
      expect(transactionFiltersSchema.parse({ type: 'income' })).toEqual({ type: 'income' });
    });

    it('deve validar category', () => {
      expect(transactionFiltersSchema.parse({ category: 'food' })).toEqual({ category: 'food' });
    });

    it('deve validar startDate', () => {
      const data = { startDate: '2024-11-01T00:00:00Z' };
      expect(transactionFiltersSchema.parse(data)).toEqual(data);
    });

    it('deve validar endDate', () => {
      const data = { endDate: '2024-11-30T23:59:59Z' };
      expect(transactionFiltersSchema.parse(data)).toEqual(data);
    });

    it('deve validar search', () => {
      const data = { search: 'uber' };
      expect(transactionFiltersSchema.parse(data)).toEqual(data);
    });

    it('deve validar status', () => {
      const data = { status: 'completed' };
      expect(transactionFiltersSchema.parse(data)).toEqual(data);
    });

    it('deve validar accountId', () => {
      const data = { accountId: '123e4567-e89b-12d3-a456-426614174000' };
      expect(transactionFiltersSchema.parse(data)).toEqual(data);
    });

    it('deve rejeitar search muito longo', () => {
      expect(() => transactionFiltersSchema.parse({ search: 'A'.repeat(101) })).toThrow();
    });
  });

  describe('paginationSchema', () => {
    it('deve validar com valores default', () => {
      expect(paginationSchema.parse({})).toEqual({
        page: 1,
        limit: 10,
        sortBy: 'date',
        sortOrder: 'desc',
      });
    });

    it('deve validar page custom', () => {
      expect(paginationSchema.parse({ page: 5 })).toEqual(expect.objectContaining({ page: 5 }));
    });

    it('deve validar limit custom', () => {
      expect(paginationSchema.parse({ limit: 50 })).toEqual(expect.objectContaining({ limit: 50 }));
    });

    it('deve validar sortBy custom', () => {
      expect(paginationSchema.parse({ sortBy: 'amount' })).toEqual(
        expect.objectContaining({ sortBy: 'amount' })
      );
    });

    it('deve validar sortOrder asc', () => {
      expect(paginationSchema.parse({ sortOrder: 'asc' })).toEqual(
        expect.objectContaining({ sortOrder: 'asc' })
      );
    });

    it('deve rejeitar page <= 0', () => {
      expect(() => paginationSchema.parse({ page: 0 })).toThrow();
      expect(() => paginationSchema.parse({ page: -1 })).toThrow();
    });

    it('deve rejeitar limit < 1', () => {
      expect(() => paginationSchema.parse({ limit: 0 })).toThrow();
    });

    it('deve rejeitar limit > 100', () => {
      expect(() => paginationSchema.parse({ limit: 101 })).toThrow();
    });

    it('deve rejeitar sortBy inválido', () => {
      expect(() => paginationSchema.parse({ sortBy: 'invalid' })).toThrow();
    });

    it('deve rejeitar sortOrder inválido', () => {
      expect(() => paginationSchema.parse({ sortOrder: 'invalid' })).toThrow();
    });
  });

  describe('transactionSchema', () => {
    const validTransaction = {
      id: '123e4567-e89b-12d3-a456-426614174000',
      description: 'Salário',
      amount: 5000,
      type: 'income' as const,
      category: 'salary' as const,
      date: '2024-11-01T10:00:00Z',
      status: 'completed' as const,
      createdAt: '2024-11-01T10:00:00Z',
      updatedAt: '2024-11-01T10:00:00Z',
    };

    it('deve validar transação completa', () => {
      expect(transactionSchema.parse(validTransaction)).toEqual(validTransaction);
    });

    it('deve validar com tags opcionais', () => {
      const data = { ...validTransaction, tags: ['trabalho'] };
      expect(transactionSchema.parse(data)).toEqual(data);
    });

    it('deve validar com notes opcionais', () => {
      const data = { ...validTransaction, notes: 'Notas' };
      expect(transactionSchema.parse(data)).toEqual(data);
    });

    it('deve validar com accountId opcional', () => {
      const data = { ...validTransaction, accountId: '123e4567-e89b-12d3-a456-426614174000' };
      expect(transactionSchema.parse(data)).toEqual(data);
    });

    it('deve rejeitar id inválido', () => {
      const data = { ...validTransaction, id: 'invalid' };
      expect(() => transactionSchema.parse(data)).toThrow();
    });

    it('deve rejeitar sem createdAt', () => {
      const { createdAt, ...rest } = validTransaction;
      expect(() => transactionSchema.parse(rest)).toThrow();
    });

    it('deve rejeitar sem updatedAt', () => {
      const { updatedAt, ...rest } = validTransaction;
      expect(() => transactionSchema.parse(rest)).toThrow();
    });
  });

  describe('validateTransactionForm', () => {
    it('deve retornar sucesso para dados válidos', () => {
      const data = {
        description: 'Salário',
        amount: 5000,
        type: 'income' as const,
        category: 'salary' as const,
      };

      const result = validateTransactionForm(data);

      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data).toEqual(expect.objectContaining(data));
      }
    });

    it('deve retornar erro para dados inválidos', () => {
      const data = {
        description: 'AB', // muito curto
        amount: -100, // negativo
      };

      const result = validateTransactionForm(data);

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.errors).toBeDefined();
        expect(Object.keys(result.errors).length).toBeGreaterThan(0);
      }
    });

    it('deve retornar múltiplos erros', () => {
      const data = {};

      const result = validateTransactionForm(data);

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(Object.keys(result.errors).length).toBeGreaterThan(2);
      }
    });
  });
});
