/**
 * Componente de Alertas de Anomalias
 * Notifica sobre gastos incomuns, orçamentos excedidos, etc.
 */

import React, { useState } from 'react';
import { useAnomalyAlerts } from '@modules/transactions/hooks/useDashboard';
import { AlertTriangle, AlertCircle, AlertOctagon, X, Check, Bell } from 'lucide-react';

interface Alert {
  id: string;
  type: 'unusual_expense' | 'budget_exceeded' | 'duplicate_transaction' | 'missing_receipt';
  severity: 'low' | 'medium' | 'high';
  message: string;
  transactionId?: string;
  isRead: boolean;
  createdAt: string;
}

const getAlertIcon = (severity: Alert['severity']) => {
  switch (severity) {
    case 'high':
      return <AlertOctagon className="w-5 h-5" />;
    case 'medium':
      return <AlertTriangle className="w-5 h-5" />;
    case 'low':
      return <AlertCircle className="w-5 h-5" />;
  }
};

const getAlertColor = (severity: Alert['severity']) => {
  switch (severity) {
    case 'high':
      return 'bg-red-100 text-red-600 border-red-200';
    case 'medium':
      return 'bg-yellow-100 text-yellow-600 border-yellow-200';
    case 'low':
      return 'bg-blue-100 text-blue-600 border-blue-200';
  }
};

const getAlertTypeLabel = (type: Alert['type']) => {
  switch (type) {
    case 'unusual_expense':
      return 'Gasto Incomum';
    case 'budget_exceeded':
      return 'Orçamento Excedido';
    case 'duplicate_transaction':
      return 'Transação Duplicada';
    case 'missing_receipt':
      return 'Comprovante Ausente';
  }
};

interface AlertItemProps {
  alert: Alert;
  onMarkAsRead: (id: string) => void;
  onDismiss: (id: string) => void;
}

const AlertItem: React.FC<AlertItemProps> = ({ alert, onMarkAsRead, onDismiss }) => {
  return (
    <div
      className={`p-4 border rounded-lg transition-colors ${
        alert.isRead ? 'bg-muted/30' : 'bg-card'
      } ${getAlertColor(alert.severity)} border`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 flex-1">
          <div className="flex-shrink-0">
            {getAlertIcon(alert.severity)}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-current/20">
                {getAlertTypeLabel(alert.type)}
              </span>
              <span className="text-xs opacity-70">
                {new Date(alert.createdAt).toLocaleDateString('pt-BR')}
              </span>
            </div>
            <p className="font-medium">{alert.message}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {!alert.isRead && (
            <button
              onClick={() => onMarkAsRead(alert.id)}
              className="p-1.5 rounded hover:bg-black/5 transition-colors"
              title="Marcar como lido"
            >
              <Check className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={() => onDismiss(alert.id)}
            className="p-1.5 rounded hover:bg-black/5 transition-colors"
            title="Dispensar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

interface AnomalyAlertsProps {
  className?: string;
}

export const AnomalyAlerts: React.FC<AnomalyAlertsProps> = ({ className = '' }) => {
  const { data: alertsData, isLoading, error } = useAnomalyAlerts();
  const [dismissedAlerts, setDismissedAlerts] = useState<Set<string>>(new Set());

  if (error) {
    return <div className="text-red-600">Erro ao carregar alertas</div>;
  }

  const alerts = alertsData?.data || [];
  const filteredAlerts = alerts.filter((alert: any) => !dismissedAlerts.has(alert.id));
  const unreadCount = filteredAlerts.filter((alert: any) => !alert.isRead).length;

  const handleMarkAsRead = (id: string) => {
    // Em produção, atualizaria o backend
    console.log('Mark alert as read:', id);
  };

  const handleDismiss = (id: string) => {
    setDismissedAlerts(prev => new Set(prev).add(id));
  };

  const handleDismissAll = () => {
    const allIds = new Set(dismissedAlerts);
    filteredAlerts.forEach((alert: any) => allIds.add(alert.id));
    setDismissedAlerts(allIds);
  };

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center relative">
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </div>
          <div>
            <h2 className="text-xl font-semibold">Alertas</h2>
            <p className="text-xs text-muted-foreground">
              {filteredAlerts.length} alerta(s) encontrado(s)
            </p>
          </div>
        </div>
        {filteredAlerts.length > 0 && (
          <button
            onClick={handleDismissAll}
            className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1 px-3 py-1.5 rounded-lg hover:bg-muted transition-colors"
            title="Fechar todos"
          >
            <X className="w-4 h-4" />
            Fechar todos
          </button>
        )}
      </div>

      {isLoading && (
        <div className="animate-pulse space-y-2">
          <div className="h-16 bg-muted rounded"></div>
          <div className="h-16 bg-muted rounded"></div>
        </div>
      )}

      {!isLoading && filteredAlerts.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          <Bell className="w-12 h-12 mx-auto mb-2 opacity-50" />
          <p>Nenhum alerta no momento</p>
        </div>
      )}

      {!isLoading && filteredAlerts.length > 0 && (
        <div className="space-y-2">
          {filteredAlerts.map((alert: any) => (
            <AlertItem
              key={alert.id}
              alert={alert}
              onMarkAsRead={handleMarkAsRead}
              onDismiss={handleDismiss}
            />
          ))}
        </div>
      )}
    </div>
  );
};

/**
 * Widget compacto de alertas para o dashboard
 */
export const AnomalyAlertsWidget: React.FC = () => {
  const { data: alertsData } = useAnomalyAlerts();
  const alerts = alertsData?.data || [];
  const unreadCount = alerts.filter((alert: any) => !alert.isRead).length;
  const highSeverityCount = alerts.filter((alert: any) => alert.severity === 'high').length;

  if (unreadCount === 0) {
    return null;
  }

  return (
    <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
      <div className="flex items-center gap-2 text-orange-800">
        <Bell className="w-5 h-5" />
        <span className="font-medium">
          {unreadCount} alerta(s) {highSeverityCount > 0 && `(incluindo ${highSeverityCount} crítico(s))`}
        </span>
      </div>
    </div>
  );
};
