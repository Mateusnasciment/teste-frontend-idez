/**
 * Testes de Integração - Fluxo de Transações
 * 
 * Testa o fluxo completo do usuário:
 * 1. Visualizar lista de transações
 * 2. Aplicar filtros (tipo, categoria, busca)
 * 3. Ordenar por colunas
 * 4. Paginar resultados
 */

import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { TransactionTable } from '../../src/modules/transactions/components/TransactionTable';
import type { Transaction } from '../../src/modules/transactions/types';

// Mock data
const mockTransactions: Transaction[] = [
  {
    id: 'txn_001',
    description: 'Salário Mensal',
    amount: 15000.00,
    type: 'income',
    category: 'salary',
    date: '2024-11-01T10:00:00Z',
    status: 'completed',
    createdAt: '2024-11-01T10:00:00Z',
    updatedAt: '2024-11-01T10:00:00Z',
  },
  {
    id: 'txn_002',
    description: 'Aluguel Apartamento',
    amount: 3500.00,
    type: 'expense',
    category: 'housing',
    date: '2024-11-05T09:00:00Z',
    status: 'completed',
    createdAt: '2024-11-05T09:00:00Z',
    updatedAt: '2024-11-05T09:00:00Z',
  },
  {
    id: 'txn_003',
    description: 'Supermercado Extra',
    amount: 856.42,
    type: 'expense',
    category: 'food',
    date: '2024-11-08T18:30:00Z',
    status: 'completed',
    createdAt: '2024-11-08T18:30:00Z',
    updatedAt: '2024-11-08T18:30:00Z',
  },
];

// Helper para criar query client de teste
const createTestQueryClient = () => {
  return new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        gcTime: Infinity,
      },
    },
  });
};

// Wrapper para provedores
const renderWithProviders = (
  ui: React.ReactElement,
  queryClient?: QueryClient
) => {
  const client = queryClient || createTestQueryClient();
  
  return render(
    <QueryClientProvider client={client}>
      {ui}
    </QueryClientProvider>
  );
};

describe('TransactionFlow', () => {
  describe('Listagem de Transações', () => {
    it('deve renderizar a tabela com transações', async () => {
      renderWithProviders(
        <TransactionTable
          transactions={mockTransactions}
          isLoading={false}
          total={mockTransactions.length}
        />
      );

      // Verifica se as transações estão visíveis
      expect(await screen.findByText('Salário Mensal')).toBeInTheDocument();
      expect(screen.getByText('Aluguel Apartamento')).toBeInTheDocument();
      expect(screen.getByText('Supermercado Extra')).toBeInTheDocument();
    });

    it('deve mostrar estado vazio quando não há transações', () => {
      renderWithProviders(
        <TransactionTable
          transactions={[]}
          isLoading={false}
          total={0}
        />
      );

      expect(screen.getByText('Nenhuma transação encontrada')).toBeInTheDocument();
    });

    it('deve mostrar skeleton durante carregamento', () => {
      renderWithProviders(
        <TransactionTable
          transactions={[]}
          isLoading={true}
        />
      );

      // Verifica se há skeletons
      const skeletons = screen.getAllByRole('row').slice(1);
      expect(skeletons.length).toBeGreaterThan(0);
    });
  });

  describe('Filtros', () => {
    it('deve renderizar filtros', () => {
      renderWithProviders(
        <TransactionTable
          transactions={mockTransactions}
          isLoading={false}
          total={mockTransactions.length}
        />
      );

      expect(screen.getByLabelText('Buscar transações')).toBeInTheDocument();
      expect(screen.getByLabelText('Filtrar por tipo')).toBeInTheDocument();
      expect(screen.getByLabelText('Filtrar por categoria')).toBeInTheDocument();
    });

    it('deve filtrar por busca textual', async () => {
      const onFiltersChange = jest.fn();

      renderWithProviders(
        <TransactionTable
          transactions={mockTransactions}
          isLoading={false}
          onFiltersChange={onFiltersChange}
          total={mockTransactions.length}
        />
      );

      // Digita na busca
      const searchInput = screen.getByPlaceholderText('Buscar transações...');
      
      fireEvent.change(searchInput, { target: { value: 'Salário' } });

      await waitFor(() => {
        expect(onFiltersChange).toHaveBeenCalled();
      });
    });
  });

  describe('Ordenação', () => {
    it('deve ter botões de ordenação', () => {
      renderWithProviders(
        <TransactionTable
          transactions={mockTransactions}
          isLoading={false}
          total={mockTransactions.length}
        />
      );

      expect(screen.getByRole('button', { name: /descrição/i })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /categoria/i })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /data/i })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /valor/i })).toBeInTheDocument();
    });
  });

  describe('Paginação', () => {
    it('deve mostrar controles de paginação', () => {
      renderWithProviders(
        <TransactionTable
          transactions={Array.from({ length: 15 }, (_, i) => {
            const base = mockTransactions[i % mockTransactions.length]!;
            return {
              id: `txn_${i}`,
              description: base.description,
              amount: base.amount,
              type: base.type,
              category: base.category,
              date: base.date,
              status: base.status,
              createdAt: base.createdAt,
              updatedAt: base.updatedAt,
            };
          })}
          isLoading={false}
          page={1}
          limit={10}
          total={15}
        />
      );

      expect(screen.getByText(/mostrando/i)).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /próxima/i })).toBeInTheDocument();
    });

    it('deve chamar callback ao mudar página', () => {
      const onPaginationChange = jest.fn();
      
      renderWithProviders(
        <TransactionTable
          transactions={mockTransactions}
          isLoading={false}
          page={1}
          limit={10}
          total={25}
          onPaginationChange={onPaginationChange}
        />
      );

      // Clica em próxima página
      const nextButton = screen.getByRole('button', { name: /próxima/i });
      nextButton.click();

      expect(onPaginationChange).toHaveBeenCalledWith(2, 10);
    });

    it('deve desabilitar botão anterior na primeira página', () => {
      renderWithProviders(
        <TransactionTable
          transactions={mockTransactions}
          isLoading={false}
          page={1}
          limit={10}
          total={25}
        />
      );

      const prevButton = screen.getByRole('button', { name: /anterior/i });
      expect(prevButton).toBeDisabled();
    });
  });

  describe('Acessibilidade', () => {
    it('deve ter labels apropriados', () => {
      renderWithProviders(
        <TransactionTable
          transactions={mockTransactions}
          isLoading={false}
          total={mockTransactions.length}
        />
      );

      expect(screen.getByLabelText('Transações')).toBeInTheDocument();
      expect(screen.getByLabelText('Buscar transações')).toBeInTheDocument();
      expect(screen.getByLabelText('Filtrar por tipo')).toBeInTheDocument();
      expect(screen.getByLabelText('Filtrar por categoria')).toBeInTheDocument();
    });

    it('deve ser navegável por teclado', () => {
      renderWithProviders(
        <TransactionTable
          transactions={mockTransactions}
          isLoading={false}
          total={mockTransactions.length}
        />
      );

      // Foca na busca
      const searchInput = screen.getByLabelText('Buscar transações');
      searchInput.focus();
      
      expect(searchInput).toHaveFocus();
    });
  });
});
