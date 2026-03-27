import { AnomalyAlerts } from "../AnomalyAlerts";
import { Meta } from "@ladle/react";

export default {
  title: "Dashboard / AnomalyAlerts",
  description: "Alertas de anomalias e gastos incomuns.",
} as Meta;

export const Default = () => {
  return (
    <div className="p-4">
      <AnomalyAlerts />
    </div>
  );
};

export const WithAlerts = () => {
  return (
    <div className="p-4">
      <div className="space-y-2">
        <div className="p-4 border border-yellow-200 bg-yellow-50 rounded-lg flex items-start gap-3">
          <span className="text-xl">⚠️</span>
          <div>
            <p className="font-medium text-yellow-900">Gasto incomum detectado</p>
            <p className="text-sm text-yellow-700">
              Seu gasto com Restaurantes está 45% acima da média dos últimos 3 meses.
            </p>
          </div>
        </div>
        <div className="p-4 border border-red-200 bg-red-50 rounded-lg flex items-start gap-3">
          <span className="text-xl">🚨</span>
          <div>
            <p className="font-medium text-red-900">Orçamento excedido</p>
            <p className="text-sm text-red-700">
              Você ultrapassou o orçamento de Transporte em R$ 150,00.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export const NoAlerts = () => {
  return (
    <div className="p-4">
      <div className="p-4 border border-green-200 bg-green-50 rounded-lg text-center">
        <span className="text-2xl">✅</span>
        <p className="font-medium text-green-900 mt-2">
          Tudo em ordem!
        </p>
        <p className="text-sm text-green-700">
          Nenhuma anomalia detectada nas suas transações.
        </p>
      </div>
    </div>
  );
};

export const Loading = () => {
  return (
    <div className="p-4">
      <div className="animate-pulse space-y-2">
        <div className="h-20 bg-muted rounded"></div>
        <div className="h-20 bg-muted rounded"></div>
      </div>
    </div>
  );
};

export const Usage = () => {
  return (
    <div className="p-4">
      <h3 className="text-lg font-semibold mb-4">Alertas de Anomalias</h3>
      <AnomalyAlerts />
    </div>
  );
};
