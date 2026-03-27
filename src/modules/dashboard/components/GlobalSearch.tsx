import React, { useState, useCallback, useEffect } from 'react';
import { useTransactions } from '@modules/transactions/hooks/useTransactions';
import { Search, X, Filter, Calendar, Tag, DollarSign, FileText } from 'lucide-react';
import { formatCurrency } from '@shared/utils/currency';
import { formatDate } from '@shared/utils/date';
import { PrivacyValue, usePrivacyMode } from './PrivacyToggle';
import { TRANSACTION_CATEGORIES } from '@shared/constants';

interface SearchResult {
  id: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  date: string;
  status: string;
  notes?: string;
  tags?: string[];
  matchType: 'description' | 'category' | 'note' | 'tag' | 'merchant';
  matchTerm: string;
}

interface GlobalSearchProps {
  className?: string;
  onSearchChange?: (query: string) => void;
}

export const GlobalSearch: React.FC<GlobalSearchProps> = ({
  className = '',
  onSearchChange,
}) => {
  const { isPrivacyMode } = usePrivacyMode();
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [results, setResults] = useState<SearchResult[]>([]);

  const { data: transactionsData, isLoading } = useTransactions({
    pagination: { page: 1, limit: 1000 },
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
      onSearchChange?.(query);
    }, 300);

    return () => clearTimeout(timer);
  }, [query, onSearchChange]);

  useEffect(() => {
    if (!debouncedQuery.trim() || !transactionsData) {
      setResults([]);
      return;
    }

    const searchTerms = debouncedQuery.toLowerCase().split(' ').filter(Boolean);
    const foundResults: SearchResult[] = [];

    transactionsData.data.forEach((transaction: any) => {
      let matchType: SearchResult['matchType'] | null = null;
      let matchTerm = '';

      for (const term of searchTerms) {
        if (transaction.description.toLowerCase().includes(term)) {
          matchType = 'description';
          matchTerm = term;
          break;
        }
      }

      if (!matchType) {
        const categoryInfo = TRANSACTION_CATEGORIES.find(
          c => c.value === transaction.category
        );
        if (
          categoryInfo?.label.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
          transaction.category.toLowerCase().includes(debouncedQuery.toLowerCase())
        ) {
          matchType = 'category';
          matchTerm = debouncedQuery;
        }
      }

      if (!matchType && transaction.notes) {
        for (const term of searchTerms) {
          if (transaction.notes.toLowerCase().includes(term)) {
            matchType = 'note';
            matchTerm = term;
            break;
          }
        }
      }

      if (!matchType && transaction.tags) {
        for (const term of searchTerms) {
          if (transaction.tags.some((tag: string) => tag.toLowerCase().includes(term))) {
            matchType = 'tag';
            matchTerm = term;
            break;
          }
        }
      }

      if (!matchType && transaction.merchantName) {
        for (const term of searchTerms) {
          if (transaction.merchantName.toLowerCase().includes(term)) {
            matchType = 'merchant';
            matchTerm = term;
            break;
          }
        }
      }

      if (matchType) {
        foundResults.push({
          ...transaction,
          matchType,
          matchTerm,
        });
      }
    });

    setResults(foundResults.slice(0, 50));
  }, [debouncedQuery, transactionsData]);

  const clearSearch = useCallback(() => {
    setQuery('');
    setResults([]);
  }, []);

  const getMatchTypeIcon = (type: SearchResult['matchType']) => {
    switch (type) {
      case 'description':
        return <FileText className="w-3 h-3" />;
      case 'category':
        return <Filter className="w-3 h-3" />;
      case 'note':
        return <FileText className="w-3 h-3" />;
      case 'tag':
        return <Tag className="w-3 h-3" />;
      case 'merchant':
        return <DollarSign className="w-3 h-3" />;
      default:
        return <Search className="w-3 h-3" />;
    }
  };

  const getMatchTypeLabel = (type: SearchResult['matchType']) => {
    switch (type) {
      case 'description':
        return 'Descrição';
      case 'category':
        return 'Categoria';
      case 'note':
        return 'Nota';
      case 'tag':
        return 'Tag';
      case 'merchant':
        return 'Merchant';
      default:
        return '';
    }
  };

  return (
    <div className={`relative ${className}`}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder="Buscar em transações, categorias, notas..."
          className="w-full pl-10 pr-10 py-2 border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
        />
        {query && (
          <button
            onClick={clearSearch}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {isOpen && debouncedQuery && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-card border rounded-lg shadow-lg max-h-96 overflow-y-auto z-50">
          {isLoading && (
            <div className="p-4 text-center text-muted-foreground">
              Buscando...
            </div>
          )}

          {!isLoading && results.length === 0 && (
            <div className="p-4 text-center text-muted-foreground">
              Nenhum resultado encontrado para "{debouncedQuery}"
            </div>
          )}

          {!isLoading && results.length > 0 && (
            <div>
              <div className="sticky top-0 bg-card border-b px-4 py-2 flex items-center justify-between">
                <span className="text-xs font-medium text-muted-foreground">
                  {results.length} resultado(s) encontrado(s)
                </span>
                <button
                  onClick={clearSearch}
                  className="text-xs text-primary hover:underline"
                >
                  Limpar
                </button>
              </div>

              <div key={String(isPrivacyMode)} className="divide-y">
                {results.map((result) => (
                  <div
                    key={result.id}
                    className="p-3 hover:bg-muted/50 transition-colors cursor-pointer"
                  >
                    <div className="flex flex-col gap-2">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span className={`text-xs px-2 py-0.5 rounded-full whitespace-nowrap ${
                              result.type === 'income'
                                ? 'bg-green-100 text-green-600'
                                : 'bg-red-100 text-red-600'
                            }`}>
                              {result.type === 'income' ? 'Receita' : 'Despesa'}
                            </span>
                            <span className="text-xs text-muted-foreground flex items-center gap-1 whitespace-nowrap">
                              {getMatchTypeIcon(result.matchType)}
                              {getMatchTypeLabel(result.matchType)}
                            </span>
                          </div>
                          <p className="font-medium truncate">{result.description}</p>
                          <div className="flex flex-wrap items-center gap-3 mt-1 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1 whitespace-nowrap">
                              <Calendar className="w-3 h-3" />
                              {formatDate(result.date)}
                            </span>
                            <span className="whitespace-nowrap">{result.category}</span>
                            {result.tags && result.tags.length > 0 && (
                              <span className="flex items-center gap-1 whitespace-nowrap">
                                <Tag className="w-3 h-3" />
                                {result.tags.join(', ')}
                              </span>
                            )}
                          </div>
                          {result.notes && (
                            <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
                              {result.notes}
                            </p>
                          )}
                        </div>
                        <div className="flex flex-col items-end gap-1 shrink-0">
                          <PrivacyValue
                            value={result.amount}
                            formatter={formatCurrency}
                            className={`text-sm font-semibold whitespace-nowrap ${
                              result.type === 'income' ? 'text-green-600' : 'text-red-600'
                            }`}
                          />
                          <span className={`text-xs px-2 py-0.5 rounded-full whitespace-nowrap ${
                            result.status === 'completed'
                              ? 'bg-blue-100 text-blue-600'
                              : 'bg-yellow-100 text-yellow-600'
                          }`}>
                            {result.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {isOpen && (
        <div
          className="fixed inset-0 z-[-1]"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
};

export const useGlobalSearch = () => {
  const [searchQuery, setSearchQuery] = useState('');

  return {
    searchQuery,
    setSearchQuery,
  };
};
