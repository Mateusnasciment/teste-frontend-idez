/**
 * Schemas de Validação com Zod para Transações
 * 
 * Validação rigorosa para garantir integridade dos dados financeiros.
 * Todos os schemas são tipados para inferência automática do TypeScript.
 */

import { z } from 'zod';

// Enums validados
export const transactionTypeSchema = z.enum(['income', 'expense'], {
  errorMap: () => ({ message: 'Tipo de transação inválido' }),
});

export const transactionStatusSchema = z.enum(['pending', 'completed', 'cancelled', 'failed'], {
  errorMap: () => ({ message: 'Status inválido' }),
});

export const transactionCategorySchema = z.enum([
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
], {
  errorMap: () => ({ message: 'Categoria inválida' }),
});

// Schema para valor monetário - valida números positivos com precisão
export const monetaryAmountSchema = z.number({
  required_error: 'Valor é obrigatório',
  invalid_type_error: 'Valor deve ser um número',
})
  .positive('Valor deve ser maior que zero')
  .max(999999999.99, 'Valor excede o limite permitido')
  .refine(
    (val) => Number.isFinite(val),
    'Valor deve ser um número válido'
  );

// Schema para string de valor monetário (usado em inputs formatados)
export const monetaryStringSchema = z.string()
  .transform((val) => {
    // Remove formatação BRL (R$, pontos, espaços)
    const cleaned = val.replace(/[^\d,.-]/g, '').replace(',', '.');
    const parsed = parseFloat(cleaned);
    if (Number.isNaN(parsed)) {
      throw new Error('Valor monetário inválido');
    }
    return parsed;
  })
  .pipe(monetaryAmountSchema);

// Schema para data ISO 8601
export const dateSchema = z.string({
  required_error: 'Data é obrigatória',
  invalid_type_error: 'Data inválida',
})
  .datetime('Data deve estar no formato ISO 8601')
  .refine(
    (date) => new Date(date) <= new Date(),
    'Data não pode ser no futuro'
  );

// Schema para data opcional (usada em filtros)
export const optionalDateSchema = z.string()
  .datetime('Data deve estar no formato ISO 8601')
  .optional();

// Schema para descrição
export const descriptionSchema = z.string({
  required_error: 'Descrição é obrigatória',
})
  .min(3, 'Descrição deve ter pelo menos 3 caracteres')
  .max(200, 'Descrição deve ter no máximo 200 caracteres')
  .trim();

// Schema para tags (opcional)
export const tagsSchema = z.array(z.string().max(30)).max(5, 'Máximo de 5 tags');

// Schema completo para criação de transação
export const createTransactionSchema = z.object({
  description: descriptionSchema,
  amount: monetaryAmountSchema,
  type: transactionTypeSchema,
  category: transactionCategorySchema,
  date: z.string().datetime('Data inválida').optional().default(() => new Date().toISOString()),
  accountId: z.string().uuid('ID da conta inválido').optional(),
  tags: tagsSchema.optional(),
  notes: z.string().max(500).optional(),
});

// Schema para atualização de transação (todos os campos opcionais exceto id)
export const updateTransactionSchema = z.object({
  id: z.string().uuid('ID inválido'),
  description: descriptionSchema.optional(),
  amount: monetaryAmountSchema.optional(),
  type: transactionTypeSchema.optional(),
  category: transactionCategorySchema.optional(),
  date: z.string().datetime('Data inválida').optional(),
  status: transactionStatusSchema.optional(),
  notes: z.string().max(500).optional(),
});

// Schema para filtros de transação
export const transactionFiltersSchema = z.object({
  type: transactionTypeSchema.optional(),
  category: transactionCategorySchema.optional(),
  startDate: optionalDateSchema,
  endDate: optionalDateSchema,
  search: z.string().max(100).optional(),
  status: transactionStatusSchema.optional(),
  accountId: z.string().uuid().optional(),
});

// Schema para paginação
export const paginationSchema = z.object({
  page: z.number().int().positive('Página deve ser maior que zero').default(1),
  limit: z.number().int().min(1).max(100).default(10),
  sortBy: z.enum(['date', 'amount', 'category', 'description', 'status']).default('date'),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
});

// Schema para transação completa (resposta da API)
export const transactionSchema = z.object({
  id: z.string().uuid(),
  description: z.string(),
  amount: monetaryAmountSchema,
  type: transactionTypeSchema,
  category: transactionCategorySchema,
  date: z.string().datetime(),
  status: transactionStatusSchema,
  accountId: z.string().uuid().optional(),
  tags: z.array(z.string()).optional(),
  notes: z.string().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

// Schema para resposta paginada
export const paginatedResponseSchema = <T extends z.ZodType>(itemSchema: T) =>
  z.object({
    data: z.array(itemSchema),
    meta: z.object({
      total: z.number().int().nonnegative(),
      page: z.number().int().positive(),
      limit: z.number().int().positive(),
      totalPages: z.number().int().nonnegative(),
    }),
    filters: z.record(z.unknown()).optional(),
  });

// Tipo inferido para criação de transação
export type CreateTransactionInput = z.infer<typeof createTransactionSchema>;

// Tipo inferido para filtros
export type TransactionFiltersInput = z.infer<typeof transactionFiltersSchema>;

// Tipo inferido para transação
export type TransactionType = z.infer<typeof transactionSchema>;

/**
 * Helper para validação de formulário
 * Retorna erros formatados para exibição na UI
 */
export const validateTransactionForm = (data: unknown) => {
  const result = createTransactionSchema.safeParse(data);
  
  if (!result.success) {
    const fieldErrors: Record<string, string> = {};
    
    result.error.errors.forEach((error) => {
      const path = error.path.join('.');
      if (path && !fieldErrors[path]) {
        fieldErrors[path] = error.message;
      }
    });
    
    return {
      success: false as const,
      errors: fieldErrors,
    };
  }
  
  return {
    success: true as const,
    data: result.data,
  };
};
