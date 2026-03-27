import { MonthlyComparison } from "../MonthlyComparison";
import { Meta } from "@ladle/react";

export default {
  title: "Dashboard / MonthlyComparison",
  description: "Comparação de receitas e despesas entre meses.",
} as Meta;

export const Default = () => {
  return (
    <div className="p-4">
      <MonthlyComparison />
    </div>
  );
};

export const Loading = () => {
  return (
    <div className="p-4">
      <div className="animate-pulse space-y-4">
        <div className="h-6 bg-muted rounded w-1/4"></div>
        <div className="h-64 bg-muted rounded"></div>
      </div>
    </div>
  );
};

export const Usage = () => {
  return (
    <div className="p-4">
      <h3 className="text-lg font-semibold mb-4">Comparação Mensal</h3>
      <MonthlyComparison />
    </div>
  );
};
