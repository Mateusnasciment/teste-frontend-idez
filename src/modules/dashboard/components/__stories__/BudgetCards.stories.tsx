import { BudgetCards } from "../BudgetCards";
import { Meta } from "@ladle/react";

export default {
  title: "Dashboard / BudgetCards",
  description: "Cards de orçamento por categoria com indicador de progresso.",
} as Meta;

export const Default = () => {
  return (
    <div className="p-4">
      <BudgetCards />
    </div>
  );
};

export const Loading = () => {
  return (
    <div className="p-4">
      <div className="animate-pulse grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="h-32 bg-muted rounded"></div>
        <div className="h-32 bg-muted rounded"></div>
        <div className="h-32 bg-muted rounded"></div>
      </div>
    </div>
  );
};

export const Usage = () => {
  return (
    <div className="p-4">
      <h3 className="text-lg font-semibold mb-4">Orçamentos por Categoria</h3>
      <BudgetCards />
    </div>
  );
};
