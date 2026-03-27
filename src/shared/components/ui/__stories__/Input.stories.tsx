import { Input } from "../input";
import { Meta } from "@ladle/react";

export default {
  title: "UI / Input",
  description: "Componente de input de texto com estilos do Tailwind.",
} as Meta;

export const Default = () => {
  return (
    <div className="w-64 p-4">
      <Input placeholder="Digite algo..." />
    </div>
  );
};

export const Types = () => {
  return (
    <div className="flex flex-col gap-4 p-4 max-w-xs">
      <Input type="text" placeholder="Texto" />
      <Input type="email" placeholder="Email" />
      <Input type="password" placeholder="Senha" />
      <Input type="number" placeholder="Número" />
      <Input type="tel" placeholder="Telefone" />
      <Input type="url" placeholder="URL" />
      <Input type="search" placeholder="Busca" />
      <Input type="date" />
      <Input type="time" />
      <Input type="datetime-local" />
    </div>
  );
};

export const Disabled = () => {
  return (
    <div className="w-64 p-4">
      <Input disabled placeholder="Desabilitado" />
    </div>
  );
};

export const WithValue = () => {
  return (
    <div className="w-64 p-4">
      <Input defaultValue="Valor pré-preenchido" />
    </div>
  );
};

export const WithPlaceholder = () => {
  return (
    <div className="w-64 p-4">
      <Input placeholder="Seu nome completo" />
    </div>
  );
};

export const Sizes = () => {
  return (
    <div className="flex flex-col gap-4 p-4 max-w-xs">
      <Input className="h-8 text-xs" placeholder="Small (h-8)" />
      <Input className="h-10 text-sm" placeholder="Default (h-10)" />
      <Input className="h-12 text-base" placeholder="Large (h-12)" />
    </div>
  );
};

export const WithLabel = () => {
  return (
    <div className="flex flex-col gap-2 w-64 p-4">
      <label className="text-sm font-medium" htmlFor="email">
        Email
      </label>
      <Input id="email" type="email" placeholder="seu@email.com" />
    </div>
  );
};

export const WithHelperText = () => {
  return (
    <div className="flex flex-col gap-2 w-64 p-4">
      <label className="text-sm font-medium" htmlFor="username">
        Nome de usuário
      </label>
      <Input id="username" placeholder="usuario123" />
      <span className="text-xs text-muted-foreground">
        Este é o nome que será exibido publicamente.
      </span>
    </div>
  );
};

export const WithError = () => {
  return (
    <div className="flex flex-col gap-2 w-64 p-4">
      <label className="text-sm font-medium" htmlFor="email-error">
        Email
      </label>
      <Input
        id="email-error"
        type="email"
        placeholder="seu@email.com"
        className="border-destructive focus-visible:ring-destructive"
      />
      <span className="text-xs text-destructive">
        Por favor, insira um email válido.
      </span>
    </div>
  );
};

export const WithIcon = () => {
  return (
    <div className="relative w-64 p-4">
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
        🔍
      </span>
      <Input className="pl-10" placeholder="Buscar..." />
    </div>
  );
};

export const WithButton = () => {
  return (
    <div className="flex gap-2 w-64 p-4">
      <Input placeholder="Digite algo..." />
      <button className="px-4 py-2 bg-primary text-primary-foreground rounded-md">
        Enviar
      </button>
    </div>
  );
};

export const ReadOnly = () => {
  return (
    <div className="w-64 p-4">
      <Input readOnly defaultValue="Somente leitura" />
    </div>
  );
};

export const Required = () => {
  return (
    <div className="w-64 p-4">
      <Input required placeholder="Campo obrigatório *" />
    </div>
  );
};

export const AutoComplete = () => {
  return (
    <div className="flex flex-col gap-4 p-4 max-w-xs">
      <Input type="text" autoComplete="name" placeholder="Nome" />
      <Input type="email" autoComplete="email" placeholder="Email" />
      <Input type="password" autoComplete="current-password" placeholder="Senha" />
      <Input
        type="tel"
        autoComplete="tel"
        placeholder="Telefone"
      />
    </div>
  );
};

export const Usage = () => {
  return (
    <div className="space-y-4 p-4 max-w-sm">
      <h3 className="text-lg font-semibold">Formulário de Cadastro</h3>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium" htmlFor="name">
            Nome
          </label>
          <Input id="name" placeholder="Seu nome" />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium" htmlFor="email">
            Email
          </label>
          <Input id="email" type="email" placeholder="seu@email.com" />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium" htmlFor="password">
            Senha
          </label>
          <Input id="password" type="password" placeholder="********" />
        </div>
      </div>
    </div>
  );
};
