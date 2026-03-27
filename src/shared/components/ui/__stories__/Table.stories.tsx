import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "../table";
import { Meta } from "@ladle/react";

export default {
  title: "UI / Table",
  description: "Componente de tabela para exibição de dados estruturados.",
} as Meta;

export const Default = () => {
  return (
    <div className="p-4">
      <Table>
        <TableCaption>Lista de transações recentes.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Descrição</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Valor</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Salário Mensal</TableCell>
            <TableCell>Completo</TableCell>
            <TableCell className="text-right text-green-600">
              R$ 5.000,00
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Aluguel</TableCell>
            <TableCell>Completo</TableCell>
            <TableCell className="text-right text-red-600">
              - R$ 1.500,00
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Supermercado</TableCell>
            <TableCell>Pendente</TableCell>
            <TableCell className="text-right text-red-600">
              - R$ 800,00
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
};

export const WithFooter = () => {
  return (
    <div className="p-4">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Item</TableHead>
            <TableHead className="text-right">Qtd</TableHead>
            <TableHead className="text-right">Total</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Produto A</TableCell>
            <TableCell className="text-right">2</TableCell>
            <TableCell className="text-right">R$ 100,00</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Produto B</TableCell>
            <TableCell className="text-right">1</TableCell>
            <TableCell className="text-right">R$ 50,00</TableCell>
          </TableRow>
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={2}>Total</TableCell>
            <TableCell className="text-right">R$ 150,00</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  );
};

export const Hoverable = () => {
  return (
    <div className="p-4">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nome</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Cargo</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {Array.from({ length: 5 }, (_, i) => (
            <TableRow key={i} className="hover:bg-muted/50">
              <TableCell>Usuário {i + 1}</TableCell>
              <TableCell>usuario{i + 1}@email.com</TableCell>
              <TableCell>Cargo {i + 1}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export const Dense = () => {
  return (
    <div className="p-4">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="h-8">ID</TableHead>
            <TableHead className="h-8">Nome</TableHead>
            <TableHead className="h-8">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {Array.from({ length: 10 }, (_, i) => (
            <TableRow key={i}>
              <TableCell className="py-2">{i + 1}</TableCell>
              <TableCell className="py-2">Item {i + 1}</TableCell>
              <TableCell className="py-2">
                <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">
                  Ativo
                </span>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export const WithCheckbox = () => {
  return (
    <div className="p-4">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[50px]">
              <input type="checkbox" />
            </TableHead>
            <TableHead>Nome</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Cargo</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {Array.from({ length: 3 }, (_, i) => (
            <TableRow key={i}>
              <TableCell>
                <input type="checkbox" />
              </TableCell>
              <TableCell>Usuário {i + 1}</TableCell>
              <TableCell>usuario{i + 1}@email.com</TableCell>
              <TableCell>Cargo {i + 1}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export const Striped = () => {
  return (
    <div className="p-4">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Produto</TableHead>
            <TableHead>Preço</TableHead>
            <TableHead>Estoque</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {Array.from({ length: 6 }, (_, i) => (
            <TableRow
              key={i}
              className={i % 2 === 0 ? "bg-muted/30" : ""}
            >
              <TableCell>Produto {i + 1}</TableCell>
              <TableCell>R$ {(i + 1) * 100},00</TableCell>
              <TableCell>{(i + 1) * 10} unidades</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export const Responsive = () => {
  return (
    <div className="p-4 max-w-md">
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Transação</TableHead>
              <TableHead className="text-right">Valor</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>Salário</TableCell>
              <TableCell className="text-right">R$ 5.000,00</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Aluguel</TableCell>
              <TableCell className="text-right">- R$ 1.500,00</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Internet</TableCell>
              <TableCell className="text-right">- R$ 100,00</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Supermercado</TableCell>
              <TableCell className="text-right">- R$ 800,00</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Transporte</TableCell>
              <TableCell className="text-right">- R$ 200,00</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export const Empty = () => {
  return (
    <div className="p-4">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nome</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell colSpan={3} className="text-center py-8 text-muted-foreground">
              Nenhum dado encontrado.
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
};

export const Usage = () => {
  return (
    <div className="p-4">
      <h3 className="text-lg font-semibold mb-4">Extrato Bancário</h3>
      <Table>
        <TableCaption>Últimas transações da conta corrente.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Data</TableHead>
            <TableHead>Descrição</TableHead>
            <TableHead>Categoria</TableHead>
            <TableHead className="text-right">Valor</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>01/11/2024</TableCell>
            <TableCell>Salário Mensal</TableCell>
            <TableCell>Receita</TableCell>
            <TableCell className="text-right text-green-600">
              + R$ 5.000,00
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell>05/11/2024</TableCell>
            <TableCell>Aluguel</TableCell>
            <TableCell>Moradia</TableCell>
            <TableCell className="text-right text-red-600">
              - R$ 1.500,00
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell>10/11/2024</TableCell>
            <TableCell>Supermercado</TableCell>
            <TableCell>Alimentação</TableCell>
            <TableCell className="text-right text-red-600">
              - R$ 800,00
            </TableCell>
          </TableRow>
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={3}>Saldo Total</TableCell>
            <TableCell className="text-right font-bold">R$ 2.700,00</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  );
};
