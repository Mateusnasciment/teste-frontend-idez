import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../dialog";
import { Button } from "../button";
import { Meta } from "@ladle/react";

export default {
  title: "UI / Dialog",
  description: "Componente de modal/dialog para sobreposição de conteúdo.",
} as Meta;

export const Default = () => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Abrir Dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Título do Dialog</DialogTitle>
          <DialogDescription>
            Esta é uma descrição do dialog. Você pode colocar aqui mais informações.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <p>Conteúdo do dialog vai aqui.</p>
        </div>
        <DialogFooter>
          <Button variant="outline">Cancelar</Button>
          <Button>Confirmar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export const WithForm = () => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Nova Transação</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Nova Transação</DialogTitle>
          <DialogDescription>
            Preencha os dados abaixo para criar uma nova transação.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-4 py-4">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium" htmlFor="description">
              Descrição
            </label>
            <input
              id="description"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              placeholder="Ex: Salário"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium" htmlFor="amount">
              Valor
            </label>
            <input
              id="amount"
              type="number"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              placeholder="0.00"
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline">Cancelar</Button>
          <Button>Salvar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export const Alert = () => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="destructive">Excluir Item</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Tem certeza?</DialogTitle>
          <DialogDescription>
            Esta ação não pode ser desfeita. Isso irá permanentmente excluir
            o item selecionado.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline">Cancelar</Button>
          <Button variant="destructive">Excluir</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export const Small = () => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Dialog Pequeno</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Dialog Compacto</DialogTitle>
          <DialogDescription>
            Este dialog tem largura máxima limitada.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button>OK</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export const Large = () => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Dialog Grande</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[800px]">
        <DialogHeader>
          <DialogTitle>Dialog Largo</DialogTitle>
          <DialogDescription>
            Este dialog tem uma largura máxima maior para conteúdo extenso.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <p className="text-sm">
            Conteúdo extenso pode ser colocado aqui, como formulários complexos,
            tabelas grandes, ou qualquer outro conteúdo que necessite de mais espaço.
          </p>
        </div>
        <DialogFooter>
          <Button variant="outline">Fechar</Button>
          <Button>Salvar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export const WithoutOverlay = () => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Sem Overlay</Button>
      </DialogTrigger>
      <DialogContent className="bg-white shadow-lg">
        <DialogHeader>
          <DialogTitle>Sem Overlay Escuro</DialogTitle>
          <DialogDescription>
            Este dialog não tem o overlay escuro de fundo.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button>OK</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export const MultipleSteps = () => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Wizard Multi-passos</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Cadastro em 3 Passos</DialogTitle>
          <DialogDescription>
            Complete as etapas abaixo para finalizar o cadastro.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <div className="flex justify-between mb-4">
            <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
              1
            </span>
            <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
              2
            </span>
            <span className="w-8 h-8 rounded-full bg-muted text-muted-foreground flex items-center justify-center">
              3
            </span>
          </div>
          <p>Passo 2 de 3: Informações de Contato</p>
        </div>
        <DialogFooter>
          <Button variant="outline">Voltar</Button>
          <Button>Próximo</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export const Usage = () => {
  return (
    <div className="flex gap-4 p-4">
      <Dialog>
        <DialogTrigger asChild>
          <Button>Confirmar Ação</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmar Operação</DialogTitle>
            <DialogDescription>
              Deseja realmente continuar com esta operação?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline">Cancelar</Button>
            <Button>Confirmar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};
