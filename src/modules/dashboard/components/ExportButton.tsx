import React, { useState } from 'react';
import { generatePDF, generateOFX, generateCSV, exportToFile } from '@shared/utils/exportService';
import { useTransactions } from '@modules/transactions/hooks/useTransactions';
import { FileDown, FileText, FileSpreadsheet, Download, Calendar, Filter } from 'lucide-react';

interface ExportOptions {
  format: 'pdf' | 'ofx' | 'csv';
  period: {
    start: string;
    end: string;
  };
  includeIncome: boolean;
  includeExpense: boolean;
}

interface ExportFormatButtonProps {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  disabled?: boolean;
  className?: string;
}

const ExportFormatButton: React.FC<ExportFormatButtonProps> = ({
  icon,
  label,
  onClick,
  disabled = false,
  className = '',
}) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`flex items-center gap-2 px-4 py-2 border rounded-lg transition-colors ${
      disabled
        ? 'bg-muted text-muted-foreground cursor-not-allowed'
        : 'bg-card hover:bg-muted'
    } ${className}`}
  >
    {icon}
    <span className="text-sm font-medium">{label}</span>
  </button>
);

interface PeriodSelectorProps {
  period: { start: string; end: string };
  onPeriodChange: (period: { start: string; end: string }) => void;
}

const PeriodSelector: React.FC<PeriodSelectorProps> = ({ period, onPeriodChange }) => {
  const presets = [
    { label: 'Este Mês', start: new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0]!, end: new Date().toISOString().split('T')[0]! },
    { label: 'Mês Passado', start: new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1).toISOString().split('T')[0]!, end: new Date(new Date().getFullYear(), new Date().getMonth(), 0).toISOString().split('T')[0]! },
    { label: 'Últimos 3 Meses', start: new Date(new Date().setMonth(new Date().getMonth() - 3)).toISOString().split('T')[0]!, end: new Date().toISOString().split('T')[0]! },
    { label: 'Este Ano', start: new Date(new Date().getFullYear(), 0, 1).toISOString().split('T')[0]!, end: new Date().toISOString().split('T')[0]! },
  ];

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 text-sm">
        <Calendar className="w-4 h-4 text-muted-foreground" />
        <span className="font-medium">Período</span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="text-xs text-muted-foreground mb-1 block">Início</label>
          <input
            type="date"
            value={period.start}
            onChange={(e) => onPeriodChange({ ...period, start: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg text-sm"
          />
        </div>
        <div>
          <label className="text-xs text-muted-foreground mb-1 block">Fim</label>
          <input
            type="date"
            value={period.end}
            onChange={(e) => onPeriodChange({ ...period, end: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg text-sm"
          />
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {presets.map((preset) => (
          <button
            key={preset.label}
            onClick={() => onPeriodChange({ start: preset.start, end: preset.end })}
            className="text-xs px-3 py-1.5 rounded-full bg-muted hover:bg-muted/80 transition-colors"
          >
            {preset.label}
          </button>
        ))}
      </div>
    </div>
  );
};

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ExportModal: React.FC<ExportModalProps> = ({ isOpen, onClose }) => {
  const [options, setOptions] = useState<ExportOptions>({
    format: 'pdf',
    period: {
      start: new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0]!,
      end: new Date().toISOString().split('T')[0]!,
    },
    includeIncome: true,
    includeExpense: true,
  });
  const [isExporting, setIsExporting] = useState(false);

  const { data: transactionsData, isLoading } = useTransactions({
    pagination: { page: 1, limit: 1000 },
  });

  const handleExport = async (format: 'pdf' | 'ofx' | 'csv') => {
    if (!transactionsData) return;

    setIsExporting(true);

    try {
      let transactions = transactionsData.data;

      const startDate = new Date(options.period.start);
      const endDate = new Date(options.period.end);
      endDate.setHours(23, 59, 59, 999);

      transactions = transactions.filter((t: any) => {
        const date = new Date(t.date);
        return date >= startDate && date <= endDate;
      });

      if (!options.includeIncome) {
        transactions = transactions.filter((t: any) => t.type !== 'income');
      }
      if (!options.includeExpense) {
        transactions = transactions.filter((t: any) => t.type !== 'expense');
      }

      let blob: Blob;
      let filename: string;
      const periodStart = options.period.start;
      const periodEnd = options.period.end;

      switch (format) {
        case 'pdf':
          blob = await generatePDF(transactions, { start: periodStart, end: periodEnd });
          filename = `extrato_${periodStart}_${periodEnd}.pdf`;
          break;
        case 'ofx':
          blob = new Blob([generateOFX(transactions, { start: periodStart, end: periodEnd })], { type: 'application/ofx' });
          filename = `extrato_${periodStart}_${periodEnd}.ofx`;
          break;
        case 'csv':
          blob = new Blob([generateCSV(transactions)], { type: 'text/csv' });
          filename = `extrato_${periodStart}_${periodEnd}.csv`;
          break;
        default:
          throw new Error('Formato não suportado');
      }

      exportToFile(blob, filename, blob.type);
      onClose();
    } catch (error) {
      console.error('Erro ao exportar:', error);
      alert('Erro ao exportar. Tente novamente.');
    } finally {
      setIsExporting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Download className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-semibold">Exportar Extrato</h2>
            </div>
            <button
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground"
            >
              <FileDown className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <PeriodSelector
            period={options.period}
            onPeriodChange={(period) => setOptions({ ...options, period })}
          />

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <Filter className="w-4 h-4 text-muted-foreground" />
              <span className="font-medium">Tipos de Transação</span>
            </div>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={options.includeIncome}
                  onChange={(e) => setOptions({ ...options, includeIncome: e.target.checked })}
                  className="w-4 h-4"
                />
                <span className="text-sm text-green-600">Receitas</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={options.includeExpense}
                  onChange={(e) => setOptions({ ...options, includeExpense: e.target.checked })}
                  className="w-4 h-4"
                />
                <span className="text-sm text-red-600">Despesas</span>
              </label>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <FileText className="w-4 h-4 text-muted-foreground" />
              <span className="font-medium">Formato</span>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <ExportFormatButton
                icon={<FileText className="w-4 h-4" />}
                label="PDF"
                onClick={() => handleExport('pdf')}
                disabled={isExporting || isLoading}
              />
              <ExportFormatButton
                icon={<FileSpreadsheet className="w-4 h-4" />}
                label="OFX"
                onClick={() => handleExport('ofx')}
                disabled={isExporting || isLoading}
              />
              <ExportFormatButton
                icon={<Download className="w-4 h-4" />}
                label="CSV"
                onClick={() => handleExport('csv')}
                disabled={isExporting || isLoading}
              />
            </div>
          </div>

          <div className="bg-muted/50 rounded-lg p-4 text-sm text-muted-foreground">
            <p className="font-medium mb-2">Formatos disponíveis:</p>
            <ul className="space-y-1">
              <li><strong>PDF:</strong> Extrato formatado para impressão</li>
              <li><strong>OFX:</strong> Padrão bancário para importação em softwares contábeis</li>
              <li><strong>CSV:</strong> Planilha para edição no Excel/Google Sheets</li>
            </ul>
          </div>
        </div>

        <div className="p-6 border-t flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded-lg hover:bg-muted transition-colors"
          >
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
};

interface ExportButtonProps {
  className?: string;
}

export const ExportButton: React.FC<ExportButtonProps> = ({ className = '' }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsModalOpen(true)}
        className={`flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors ${className}`}
      >
        <Download className="w-4 h-4" />
        <span className="text-sm font-medium">Exportar</span>
      </button>
      <ExportModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};
