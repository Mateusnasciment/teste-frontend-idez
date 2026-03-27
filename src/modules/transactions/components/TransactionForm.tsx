import * as React from 'react';
import { useFormContext, Controller } from 'react-hook-form';
import { Calendar, Tag } from 'lucide-react';

import { Button } from '@shared/components/ui/button';
import { Input } from '@shared/components/ui/input';
import { Label } from '@shared/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@shared/components/ui/select';
import { TRANSACTION_CATEGORIES } from '@shared/constants';
import { formatCurrency, parseCurrency } from '@shared/utils/currency';
import type { CreateTransactionInput } from '../schemas/transaction.schema';

interface TransactionFormFieldsProps {
  readOnly?: boolean;
}

export const TransactionFormFields: React.FC<TransactionFormFieldsProps> = ({
  readOnly = false,
}) => {
  const { control, formState: { errors }, watch } = useFormContext<CreateTransactionInput>();

  const typeValue = watch('type');

  const availableCategories = React.useMemo(() => {
    return TRANSACTION_CATEGORIES.filter(
      (cat) => !typeValue || cat.type === typeValue
    );
  }, [typeValue]);

  const handleAmountChange = React.useCallback(
    (e: React.ChangeEvent<HTMLInputElement>, onChange: (value: number) => void) => {
      const rawValue = e.target.value;
      const parsed = parseCurrency(rawValue);
      onChange(parsed);
    },
    []
  );

  return (
    <div className="space-y-4">
      <div className="grid gap-2">
        <Label htmlFor="type">Tipo de Transação *</Label>
        <Controller
          name="type"
          control={control}
          render={({ field }) => (
            <Select
              value={field.value}
              onValueChange={field.onChange}
              disabled={readOnly}
            >
              <SelectTrigger id="type" aria-label="Tipo de transação">
                <SelectValue placeholder="Selecione o tipo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="expense">Despesa</SelectItem>
                <SelectItem value="income">Receita</SelectItem>
              </SelectContent>
            </Select>
          )}
        />
        {errors.type && (
          <span className="text-sm text-destructive">{errors.type.message}</span>
        )}
      </div>

      <div className="grid gap-2">
        <Label htmlFor="description">Descrição *</Label>
        <Controller
          name="description"
          control={control}
          render={({ field }) => (
            <Input
              id="description"
              placeholder="Ex: Salário mensal, Aluguel..."
              disabled={readOnly}
              {...field}
            />
          )}
        />
        {errors.description && (
          <span className="text-sm text-destructive">{errors.description.message}</span>
        )}
      </div>

      <div className="grid gap-2">
        <Label htmlFor="amount">Valor (R$) *</Label>
        <Controller
          name="amount"
          control={control}
          render={({ field, fieldState }) => (
            <>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">
                  R$
                </span>
                <Input
                  id="amount"
                  type="text"
                  inputMode="decimal"
                  className="pl-10 font-mono"
                  placeholder="0,00"
                  disabled={readOnly}
                  value={field.value ? formatCurrency(field.value).replace('R$', '').trim() : ''}
                  onChange={(e) => handleAmountChange(e, field.onChange)}
                  aria-label="Valor da transação"
                />
              </div>
              {fieldState.error && (
                <span className="text-sm text-destructive">{fieldState.error.message}</span>
              )}
            </>
          )}
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="category">Categoria *</Label>
        <Controller
          name="category"
          control={control}
          render={({ field }) => (
            <Select
              value={field.value}
              onValueChange={field.onChange}
              disabled={readOnly}
            >
              <SelectTrigger id="category" aria-label="Categoria">
                <SelectValue placeholder="Selecione a categoria" />
              </SelectTrigger>
              <SelectContent>
                {availableCategories.map((cat) => (
                  <SelectItem key={cat.value} value={cat.value}>
                    {cat.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
        {errors.category && (
          <span className="text-sm text-destructive">{errors.category.message}</span>
        )}
      </div>

      <div className="grid gap-2">
        <Label htmlFor="date">Data *</Label>
        <Controller
          name="date"
          control={control}
          render={({ field, fieldState }) => (
            <>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="date"
                  type="datetime-local"
                  className="pl-10"
                  disabled={readOnly}
                  {...field}
                  value={field.value ? new Date(field.value).toISOString().slice(0, 16) : ''}
                />
              </div>
              {fieldState.error && (
                <span className="text-sm text-destructive">{fieldState.error.message}</span>
              )}
            </>
          )}
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="tags">Tags (opcional)</Label>
        <Controller
          name="tags"
          control={control}
          defaultValue={[]}
          render={({ field }) => (
            <div className="relative">
              <Tag className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="tags"
                placeholder="Digite tags separadas por vírgula"
                disabled={readOnly}
                value={field.value?.join(', ') || ''}
                onChange={(e) => {
                  const tags = e.target.value
                    .split(',')
                    .map((t) => t.trim())
                    .filter((t) => t.length > 0);
                  field.onChange(tags);
                }}
              />
            </div>
          )}
        />
        <span className="text-xs text-muted-foreground">
          Separe múltiplas tags com vírgula
        </span>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="notes">Observações (opcional)</Label>
        <Controller
          name="notes"
          control={control}
          render={({ field }) => (
            <textarea
              id="notes"
              rows={3}
              className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              placeholder="Adicione detalhes adicionais..."
              disabled={readOnly}
              {...field}
            />
          )}
        />
      </div>
    </div>
  );
};

interface TransactionFormActionsProps {
  isSubmitting: boolean;
  onCancel?: () => void;
  submitLabel?: string;
  cancelLabel?: string;
}

export const TransactionFormActions: React.FC<TransactionFormActionsProps> = ({
  isSubmitting,
  onCancel,
  submitLabel = 'Salvar Transação',
  cancelLabel = 'Cancelar',
}) => {
  return (
    <div className="flex justify-end gap-3 pt-4 border-t">
      {onCancel && (
        <Button type="button" variant="outline" onClick={onCancel} disabled={isSubmitting}>
          {cancelLabel}
        </Button>
      )}
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Salvando...' : submitLabel}
      </Button>
    </div>
  );
};
