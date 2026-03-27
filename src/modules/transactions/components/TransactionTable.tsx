import * as React from 'react';
import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
  type ColumnFiltersState,
} from '@tanstack/react-table';
import {
  ArrowUpDown,
  Search,
  Filter,
  TrendingUp,
  TrendingDown,
  Wallet,
  Briefcase,
  TrendingUp as TrendIcon,
  ArrowRightLeft,
  Home,
  Utensils,
  Car,
  Film,
  Heart,
  Zap,
  ShoppingBag,
  Book,
  Shield,
  MoreHorizontal,
} from 'lucide-react';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@shared/components/ui/table';
import { Button } from '@shared/components/ui/button';
import { Input } from '@shared/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@shared/components/ui/select';
import { Skeleton } from '@shared/components/ui/skeleton';
import { formatCurrency } from '@shared/utils/currency';
import { formatDate, formatRelativeDate } from '@shared/utils/date';
import { TRANSACTION_CATEGORIES } from '@shared/constants';
import type { Transaction, TransactionType, TransactionCategory } from '@modules/transactions/types';

interface TransactionTableProps {
  transactions: Transaction[];
  isLoading?: boolean;
  onFiltersChange?: (filters: TableFilters) => void;
  onPaginationChange?: (page: number, limit: number) => void;
  page?: number;
  limit?: number;
  total?: number;
  onRowClick?: (transaction: Transaction) => void;
}

interface TableFilters {
  search?: string;
  type?: TransactionType;
  category?: TransactionCategory;
}

const CATEGORY_ICONS: Record<TransactionCategory, React.ComponentType<{ className?: string }>> = {
  salary: Wallet,
  freelance: Briefcase,
  investment: TrendIcon,
  transfer: ArrowRightLeft,
  housing: Home,
  food: Utensils,
  transport: Car,
  entertainment: Film,
  health: Heart,
  utilities: Zap,
  shopping: ShoppingBag,
  education: Book,
  insurance: Shield,
  other: MoreHorizontal,
};

const TransactionRowSkeleton = React.memo(() => (
  <TableRow>
    <TableCell>
      <Skeleton className="h-4 w-32" />
    </TableCell>
    <TableCell>
      <Skeleton className="h-4 w-24" />
    </TableCell>
    <TableCell>
      <Skeleton className="h-4 w-20" />
    </TableCell>
    <TableCell className="text-right">
      <Skeleton className="h-4 w-28 ml-auto" />
    </TableCell>
    <TableCell>
      <Skeleton className="h-6 w-16" />
    </TableCell>
  </TableRow>
));

TransactionRowSkeleton.displayName = 'TransactionRowSkeleton';

export const TransactionTable = React.memo(({
  transactions,
  isLoading = false,
  onFiltersChange,
  onPaginationChange,
  limit = 10,
  total = 0,
  onRowClick,
}: TransactionTableProps) => {
  const [sorting, setSorting] = React.useState<SortingState>([
    { id: 'date', desc: true },
  ]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
  const [searchValue, setSearchValue] = React.useState('');
  const [typeFilter, setTypeFilter] = React.useState<TransactionType | 'all'>('all');
  const [categoryFilter, setCategoryFilter] = React.useState<TransactionCategory | 'all'>('all');

  const filters = React.useMemo(() => ({
    search: searchValue || undefined,
    type: typeFilter === 'all' ? undefined : typeFilter,
    category: categoryFilter === 'all' ? undefined : categoryFilter,
  }), [searchValue, typeFilter, categoryFilter]);

  React.useEffect(() => {
    onFiltersChange?.(filters);
  }, [filters, onFiltersChange]);

  const handleSearchChange = React.useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
  }, []);

  const handleTypeFilterChange = React.useCallback((value: string) => {
    setTypeFilter(value as TransactionType | 'all');
    setColumnFilters(prev => {
      const typeFilter = prev.find(f => f.id === 'type');
      const newFilter = value === 'all'
        ? prev.filter(f => f.id !== 'type')
        : typeFilter
          ? prev.map(f => f.id === 'type' ? { id: 'type', value } : f)
          : [...prev, { id: 'type', value }];
      return newFilter;
    });
  }, []);

  const handleCategoryFilterChange = React.useCallback((value: string) => {
    setCategoryFilter(value as TransactionCategory | 'all');
    setColumnFilters(prev => {
      const catFilter = prev.find(f => f.id === 'category');
      const newFilter = value === 'all'
        ? prev.filter(f => f.id !== 'category')
        : catFilter
          ? prev.map(f => f.id === 'category' ? { id: 'category', value } : f)
          : [...prev, { id: 'category', value }];
      return newFilter;
    });
  }, []);

  const columns = React.useMemo<ColumnDef<Transaction>[]>(
    () => [
      {
        accessorKey: 'description',
        header: ({ column }) => (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
            className="h-8 px-0 hover:bg-transparent"
          >
            Descrição
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        ),
        cell: ({ row }) => (
          <div className="font-medium">{row.getValue('description')}</div>
        ),
      },
      {
        accessorKey: 'category',
        header: ({ column }) => (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
            className="h-8 px-0 hover:bg-transparent"
          >
            Categoria
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        ),
        cell: ({ row }) => {
          const category = row.getValue('category') as string;
          const categoryInfo = TRANSACTION_CATEGORIES.find((c) => c.value === category);
          const IconComponent = CATEGORY_ICONS[category as TransactionCategory];

          return (
            <span className="inline-flex items-center gap-2">
              {IconComponent && (
                <IconComponent className="h-3.5 w-3.5 text-muted-foreground" />
              )}
              <span className={`h-2 w-2 rounded-full bg-${categoryInfo?.type === 'income' ? 'success' : 'destructive'}`} />
              {categoryInfo?.label || category}
            </span>
          );
        },
        filterFn: 'equalsString',
      },
      {
        accessorKey: 'type',
        header: () => <span className="text-sm font-medium">Tipo</span>,
        cell: ({ row }) => {
          const type = row.getValue('type') as string;
          return (
            <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
              type === 'income' ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'
            }`}>
              {type === 'income' ? 'Receita' : 'Despesa'}
            </span>
          );
        },
        filterFn: 'equalsString',
      },
      {
        accessorKey: 'date',
        header: ({ column }) => (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
            className="h-8 px-0 hover:bg-transparent"
          >
            Data
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        ),
        cell: ({ row }) => {
          const date = row.getValue('date') as string;
          return (
            <div className="text-sm text-muted-foreground">
              <div>{formatDate(date)}</div>
              <div className="text-xs">{formatRelativeDate(date)}</div>
            </div>
          );
        },
      },
      {
        accessorKey: 'amount',
        header: ({ column }) => (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
            className="h-8 px-0 justify-end hover:bg-transparent"
          >
            Valor
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        ),
        cell: ({ row }) => {
          const amount = parseFloat(row.getValue('amount'));
          const type = row.original.type;
          const isPositive = type === 'income';

          return (
            <div className={`text-right font-mono font-medium ${isPositive ? 'text-success' : 'text-destructive'}`}>
              {isPositive ? <TrendingUp className="inline h-4 w-4 mr-1" /> : <TrendingDown className="inline h-4 w-4 mr-1" />}
              {formatCurrency(amount)}
            </div>
          );
        },
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ row }) => {
          const status = row.getValue('status') as string;

          const statusConfig: Record<string, { label: string; className: string }> = {
            completed: { label: 'Concluído', className: 'bg-success/10 text-success' },
            pending: { label: 'Pendente', className: 'bg-warning/10 text-warning' },
            cancelled: { label: 'Cancelado', className: 'bg-muted text-muted-foreground' },
            failed: { label: 'Falhou', className: 'bg-destructive/10 text-destructive' },
          };

          const config = statusConfig[status] || { label: status, className: 'bg-muted' };

          return (
            <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${config.className}`}>
              {config.label}
            </span>
          );
        },
      },
    ],
    []
  );

  const table = useReactTable({
    data: transactions,
    columns,
    state: {
      sorting,
      columnFilters,
      globalFilter: searchValue,
      pagination: {
        pageIndex: 0,
        pageSize: limit,
      },
    },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onGlobalFilterChange: setSearchValue,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    manualPagination: true,
    manualFiltering: true,
    enableSorting: true,
    enableMultiSort: false,
    globalFilterFn: 'includesString',
    filterFns: {
      equalsString: (row, columnId, filterValue) => {
        return String(row.getValue(columnId)) === String(filterValue);
      },
    },
    pageCount: Math.ceil(total / limit),
  });

  const currentPageIndex = table.getState().pagination?.pageIndex || 0;
  const currentPageSize = table.getState().pagination?.pageSize || limit;

  const handlePaginationChange = React.useCallback((newPage: number, newLimit?: number) => {
    onPaginationChange?.(newPage, newLimit || currentPageSize);
  }, [onPaginationChange, currentPageSize]);

  const skeletonRows = React.useMemo(
    () => Array.from({ length: limit }).map((_, i) => <TransactionRowSkeleton key={i} />),
    [limit]
  );

  const visibleRows = React.useMemo(
    () => table.getRowModel().rows.map((row) => (
      <TableRow
        key={row.id}
        onClick={() => onRowClick?.(row.original)}
        className={onRowClick ? 'cursor-pointer' : ''}
        role={onRowClick ? 'button' : undefined}
        tabIndex={onRowClick ? 0 : undefined}
        onKeyDown={(e) => {
          if (onRowClick && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            onRowClick(row.original);
          }
        }}
      >
        {row.getVisibleCells().map((cell) => (
          <TableCell key={cell.id}>
            {flexRender(cell.column.columnDef.cell, cell.getContext())}
          </TableCell>
        ))}
      </TableRow>
    )),
    [table, onRowClick]
  );

  const totalPages = table.getPageCount();
  const currentPage = table.getState().pagination?.pageIndex + 1 || 1;
  const filteredTotal = table.getFilteredRowModel().rows.length;
  const startItem = filteredTotal > 0 ? (currentPage - 1) * limit + 1 : 0;
  const endItem = Math.min(currentPage * limit, filteredTotal);

  return (
    <div className="space-y-4" role="region" aria-label="Transações">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar transações..."
            value={searchValue}
            onChange={handleSearchChange}
            className="pl-9"
            aria-label="Buscar transações"
          />
        </div>

        <div className="flex gap-2">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <Select value={typeFilter} onValueChange={handleTypeFilterChange}>
              <SelectTrigger className="w-[140px]" aria-label="Filtrar por tipo">
                <SelectValue placeholder="Tipo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="income">Receitas</SelectItem>
                <SelectItem value="expense">Despesas</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Select value={categoryFilter} onValueChange={handleCategoryFilterChange}>
            <SelectTrigger className="w-[160px]" aria-label="Filtrar por categoria">
              <SelectValue placeholder="Categoria" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas</SelectItem>
              {TRANSACTION_CATEGORIES.map((cat) => (
                <SelectItem key={cat.value} value={cat.value}>
                  {cat.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {isLoading ? (
              skeletonRows
            ) : transactions.length === 0 ? (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <Search className="h-8 w-8" />
                    <p>Nenhuma transação encontrada</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              visibleRows
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between">
        <div className="text-sm text-muted-foreground">
          {filteredTotal > 0 ? (
            <>
              Mostrando{' '}
              <span className="font-medium">{startItem}</span> até{' '}
              <span className="font-medium">{endItem}</span> de{' '}
              <span className="font-medium">{filteredTotal}</span> transações
              {filteredTotal !== total && (
                <span className="ml-2 text-xs">(filtrado de {total} total)</span>
              )}
            </>
          ) : (
            'Nenhuma transação'
          )}
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Linhas por página:</span>
            <Select value={String(currentPageSize)} onValueChange={(v) => {
              const newLimit = Number(v);
              table.setPageSize(newLimit);
              handlePaginationChange(1, newLimit);
            }}>
              <SelectTrigger className="w-[70px]" aria-label="Linhas por página">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="5">5</SelectItem>
                <SelectItem value="10">10</SelectItem>
                <SelectItem value="20">20</SelectItem>
                <SelectItem value="50">50</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                table.previousPage();
                handlePaginationChange(currentPageIndex);
              }}
              disabled={!table.getCanPreviousPage()}
              aria-label="Página anterior"
            >
              Anterior
            </Button>
            <span className="text-sm">
              Página <span className="font-medium">{currentPage}</span> de{' '}
              <span className="font-medium">{totalPages}</span>
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                table.nextPage();
                handlePaginationChange(currentPageIndex + 2);
              }}
              disabled={!table.getCanNextPage()}
              aria-label="Próxima página"
            >
              Próxima
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
});

TransactionTable.displayName = 'TransactionTable';

export type { TableFilters };
