import { BalanceProjection } from "../BalanceProjection";
import { Meta } from "@ladle/react";

export default {
  title: "Dashboard / BalanceProjection",
  description: "Projeção de saldo futuro baseado em transações recorrentes.",
} as Meta;

export const Default = () => {
  return (
    <div className="p-4">
      <BalanceProjection />
    </div>
  );
};

export const Loading = () => {
  return (
    <div className="p-4">
      <div className="animate-pulse space-y-4">
        <div className="h-6 bg-muted rounded w-1/3"></div>
        <div className="grid grid-cols-3 gap-4">
          <div className="h-32 bg-muted rounded"></div>
          <div className="h-32 bg-muted rounded"></div>
          <div className="h-32 bg-muted rounded"></div>
        </div>
        <div className="h-64 bg-muted rounded"></div>
      </div>
    </div>
  );
};

export const Error = () => {
  return (
    <div className="p-4">
      <div className="text-red-600 p-4 border border-red-200 rounded-lg bg-red-50">
        Erro ao carregar projeções. Tente novamente mais tarde.
      </div>
    </div>
  );
};

export const Usage = () => {
  return (
    <div className="p-4 max-w-4xl">
      <h3 className="text-lg font-semibold mb-4">Projeção Financeira</h3>
      <BalanceProjection />
    </div>
  );
};
