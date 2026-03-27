import { useState } from "react";
import { Button, buttonVariants } from "../button";
import { Args, Meta } from "@ladle/react";
import { cn } from "@shared/lib/utils";

export default {
  title: "UI / Button",
  description: "Componente de botão com múltiplas variantes e tamanhos.",
} as Meta;

export const Variants = ({
  variant,
  size,
  children,
}: Args<{
  variant: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
  size: "default" | "sm" | "lg" | "icon";
  children: string;
}>) => {
  return (
    <div className="flex flex-wrap gap-4 p-4">
      <Button variant={variant} size={size}>
        {children}
      </Button>
    </div>
  );
};

Variants.args = {
  variant: "default",
  size: "default",
  children: "Clique aqui",
};

Variants.argTypes = {
  variant: {
    options: ["default", "destructive", "outline", "secondary", "ghost", "link"],
    control: { type: "select" },
  },
  size: {
    options: ["default", "sm", "lg", "icon"],
    control: { type: "select" },
  },
};

export const AllVariants = () => {
  return (
    <div className="flex flex-wrap gap-4 p-4">
      <Button variant="default">Default</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
    </div>
  );
};

export const AllSizes = () => {
  return (
    <div className="flex flex-wrap items-center gap-4 p-4">
      <Button size="sm">Small (sm)</Button>
      <Button size="default">Default</Button>
      <Button size="lg">Large (lg)</Button>
      <Button size="icon">📷</Button>
    </div>
  );
};

export const Disabled = () => {
  return (
    <div className="flex flex-wrap gap-4 p-4">
      <Button disabled>Default Disabled</Button>
      <Button variant="destructive" disabled>
        Destructive Disabled
      </Button>
      <Button variant="outline" disabled>
        Outline Disabled
      </Button>
    </div>
  );
};

export const AsChild = () => {
  return (
    <div className="flex flex-wrap gap-4 p-4">
      <Button asChild>
        <a href="#link">Link como Button</a>
      </Button>
      <Button variant="outline" asChild>
        <a href="#link-outline">Outline como Link</a>
      </Button>
    </div>
  );
};

export const WithIcon = () => {
  return (
    <div className="flex flex-wrap gap-4 p-4">
      <Button>
        <span className="mr-2">📤</span>
        Enviar
      </Button>
      <Button variant="outline">
        <span className="mr-2">🔍</span>
        Buscar
      </Button>
      <Button variant="destructive">
        <span className="mr-2">🗑️</span>
        Excluir
      </Button>
    </div>
  );
};

export const Loading = () => {
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 2000);
  };

  return (
    <div className="flex flex-wrap gap-4 p-4">
      <Button onClick={handleClick} disabled={isLoading}>
        {isLoading ? (
          <span className="flex items-center gap-2">
            <span className="animate-spin">⏳</span>
            Carregando...
          </span>
        ) : (
          "Clique para Carregar"
        )}
      </Button>
    </div>
  );
};

export const Block = () => {
  return (
    <div className="w-64 p-4">
      <Button className="w-full">Button em Block (w-full)</Button>
    </div>
  );
};

export const VariantsGrid = () => {
  const variants = [
    "default",
    "destructive",
    "outline",
    "secondary",
    "ghost",
    "link",
  ] as const;

  const sizes = ["sm", "default", "lg"] as const;

  return (
    <div className="p-4">
      <div className="grid grid-cols-3 gap-4">
        {sizes.map((size) =>
          variants.map((variant) => (
            <Button key={`${variant}-${size}`} variant={variant} size={size}>
              {variant} ({size})
            </Button>
          )),
        )}
      </div>
    </div>
  );
};

export const Usage = () => {
  return (
    <div className="space-y-4 p-4">
      <h3 className="text-lg font-semibold">Exemplo de Uso</h3>
      <div className="flex gap-4">
        <Button onClick={() => alert("Clicado!")}>Ação Primária</Button>
        <Button variant="outline">Cancelar</Button>
      </div>
    </div>
  );
};
