import { PrivacyToggle } from "../PrivacyToggle";
import { Meta } from "@ladle/react";

export default {
  title: "Dashboard / PrivacyToggle",
  description: "Alternância de modo de privacidade para esconder valores sensíveis.",
} as Meta;

export const Default = () => {
  return (
    <div className="p-4 flex items-center justify-center">
      <PrivacyToggle />
    </div>
  );
};

export const Enabled = () => {
  return (
    <div className="p-4 flex items-center justify-center">
      <div className="flex items-center gap-2">
        <span className="text-sm">Modo Privacidade: </span>
        <span className="font-semibold text-green-600">ATIVADO</span>
      </div>
    </div>
  );
};

export const Disabled = () => {
  return (
    <div className="p-4 flex items-center justify-center">
      <div className="flex items-center gap-2">
        <span className="text-sm">Modo Privacidade: </span>
        <span className="font-semibold text-gray-500">DESATIVADO</span>
      </div>
    </div>
  );
};

export const WithValue = () => {
  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-sm">Saldo:</span>
        <PrivacyToggle />
      </div>
      <div className="text-3xl font-bold">
        <span className="font-mono">R$ ****,**</span>
      </div>
      <p className="text-xs text-muted-foreground">
        Clique no ícone de olho para mostrar/ocultar valores.
      </p>
    </div>
  );
};

export const Usage = () => {
  return (
    <div className="p-4 max-w-sm border rounded-lg">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold">Minha Carteira</h3>
        <PrivacyToggle />
      </div>
      <div className="space-y-2">
        <div className="flex justify-between">
          <span className="text-sm text-muted-foreground">Saldo</span>
          <span className="font-mono">R$ ****,**</span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm text-muted-foreground">Receitas</span>
          <span className="font-mono text-green-600">+ R$ *.***,**</span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm text-muted-foreground">Despesas</span>
          <span className="font-mono text-red-600">- R$ *.***,**</span>
        </div>
      </div>
    </div>
  );
};
