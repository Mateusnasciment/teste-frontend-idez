import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "../select";
import { Meta } from "@ladle/react";

export default {
  title: "UI / Select",
  description: "Componente de seleção dropdown com suporte a grupos e separadores.",
} as Meta;

export const Default = () => {
  return (
    <div className="w-56 p-4">
      <Select>
        <SelectTrigger>
          <SelectValue placeholder="Selecione uma fruta" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectItem value="apple">Maçã</SelectItem>
            <SelectItem value="banana">Banana</SelectItem>
            <SelectItem value="orange">Laranja</SelectItem>
            <SelectItem value="grape">Uva</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
};

export const WithGroups = () => {
  return (
    <div className="w-56 p-4">
      <Select>
        <SelectTrigger>
          <SelectValue placeholder="Selecione um animal" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Mamíferos</SelectLabel>
            <SelectItem value="dog">Cachorro</SelectItem>
            <SelectItem value="cat">Gato</SelectItem>
            <SelectItem value="elephant">Elefante</SelectItem>
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>Aves</SelectLabel>
            <SelectItem value="eagle">Águia</SelectItem>
            <SelectItem value="parrot">Papagaio</SelectItem>
            <SelectItem value="owl">Coruja</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
};

export const Disabled = () => {
  return (
    <div className="w-56 p-4">
      <Select disabled>
        <SelectTrigger>
          <SelectValue placeholder="Desabilitado" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="option1">Opção 1</SelectItem>
          <SelectItem value="option2">Opção 2</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};

export const DisabledItem = () => {
  return (
    <div className="w-56 p-4">
      <Select>
        <SelectTrigger>
          <SelectValue placeholder="Selecione" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="option1">Opção 1</SelectItem>
          <SelectItem value="option2" disabled>
            Opção 2 (Desabilitada)
          </SelectItem>
          <SelectItem value="option3">Opção 3</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};

export const WithDefaultValue = () => {
  return (
    <div className="w-56 p-4">
      <Select defaultValue="banana">
        <SelectTrigger>
          <SelectValue placeholder="Selecione uma fruta" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="apple">Maçã</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
          <SelectItem value="orange">Laranja</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};

export const WithLongContent = () => {
  return (
    <div className="w-56 p-4">
      <Select>
        <SelectTrigger>
          <SelectValue placeholder="Selecione um país" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectItem value="br">
              🇧🇷 Brasil - República Federativa do Brasil
            </SelectItem>
            <SelectItem value="us">
              🇺🇸 Estados Unidos da América
            </SelectItem>
            <SelectItem value="pt">
              🇵🇹 Portugal - República Portuguesa
            </SelectItem>
            <SelectItem value="jp">
              🇯🇵 Japão
            </SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
};

export const Scrollable = () => {
  const items = Array.from({ length: 20 }, (_, i) => ({
    value: `item-${i + 1}`,
    label: `Item ${i + 1}`,
  }));

  return (
    <div className="w-56 p-4">
      <Select>
        <SelectTrigger>
          <SelectValue placeholder="Selecione um item" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {items.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
};

export const WithControlledValue = () => {
  return (
    <div className="w-56 p-4">
      <Select defaultValue="email">
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Meio de contato preferido</SelectLabel>
            <SelectItem value="email">Email</SelectItem>
            <SelectItem value="phone">Telefone</SelectItem>
            <SelectItem value="whatsapp">WhatsApp</SelectItem>
            <SelectItem value="sms">SMS</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
};

export const Positions = () => {
  return (
    <div className="flex gap-4 p-4">
      <div>
        <p className="text-sm mb-2">Popper (padrão)</p>
        <Select>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Popper" />
          </SelectTrigger>
          <SelectContent position="popper">
            <SelectItem value="1">Opção 1</SelectItem>
            <SelectItem value="2">Opção 2</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div>
        <p className="text-sm mb-2">Item-aligned</p>
        <Select>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Item-aligned" />
          </SelectTrigger>
          <SelectContent position="item-aligned">
            <SelectItem value="1">Opção 1</SelectItem>
            <SelectItem value="2">Opção 2</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};

export const Usage = () => {
  return (
    <div className="space-y-4 p-4 max-w-sm">
      <h3 className="text-lg font-semibold">Formulário de Cadastro</h3>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium">País</label>
          <Select defaultValue="br">
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="br">Brasil</SelectItem>
              <SelectItem value="us">Estados Unidos</SelectItem>
              <SelectItem value="pt">Portugal</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium">Estado</label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Selecione o estado" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Região Sudeste</SelectLabel>
                <SelectItem value="sp">São Paulo</SelectItem>
                <SelectItem value="rj">Rio de Janeiro</SelectItem>
                <SelectItem value="mg">Minas Gerais</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
};
