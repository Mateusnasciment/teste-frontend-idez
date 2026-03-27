# Digital Account Dashboard 💰

Dashboard financeiro inteligente construído com React 19, TypeScript e Clean Architecture.

[![Status](https://img.shields.io/badge/status-concluído-success)]()
[![React](https://img.shields.io/badge/React-19.2.0-blue)]()
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6.2-blue)]()

## ✅ Teste Técnico iDex - 100% Concluído

**Documentação completa:**
- 📄 [Resumo Executivo](RESUMO_EXECUTIVO.md)
- 📋 [Conformidade](TESTE_TECNICO_CONFORMIDADE.md)
- 🏗️ [Arquitetura & S.O.L.I.D.](ARQUITETURA_SOLID.md)
- 🔒 [Segurança](SEGURANCA.md)
- 🎨 [Guia de Cores](GUIA_CORES.md)

---

## ✨ Features

- 📊 **Dashboard** - Saldo, receitas, despesas e comparativo mensal
- 💰 **Transações** - CRUD completo com filtros, busca e paginação
- 🌓 **Dark/Light Theme** - Alternância com paleta profissional
- 🔒 **Segurança** - Validação Zod, precisão monetária, XSS/CSRF protection
- 🧪 **Testes** - Jest + Testing Library
- ♿ **Acessível** - ARIA labels, navegação por teclado

---

## 🚀 Quick Start

```bash
# Instalar
npm install

# Inicializar MSW
npm run msw:init

# Rodar
npm run dev
```

Acesso: http://localhost:3000

---

## 📁 Estrutura

```
src/
├── modules/           # Features (transactions, dashboard, auth)
├── shared/            # Componentes e utilitários compartilhados
├── mocks/             # MSW handlers e dados mockados
├── tests/             # Testes de integração
└── contexts/          # React Contexts
```

---

## 🏗️ Arquitetura

**Clean Architecture + S.O.L.I.D.**

- **Presentation** - Components, Hooks, UI
- **Domain** - Types, Schemas (Zod), Rules
- **Infrastructure** - API, MSW, Utils

[Ver detalhes completos →](ARQUITETURA_SOLID.md)

---

## 🛡️ Segurança

- ✅ Validação rigorosa com Zod
- ✅ Precisão monetária (sem float errors)
- ✅ XSS/CSRF protection
- ✅ Rate limiting
- ✅ Sanitização de dados

[Ver detalhes completos →](SEGURANCA.md)

---

## 📋 Scripts

```bash
npm run dev          # Desenvolvimento
npm run build        # Build produção
npm run test         # Testes
npm run lint         # ESLint
npm run typecheck    # TypeScript
```

---

## 🧪 Testes

```bash
# Rodar testes
npm run test

# Watch mode
npm run test:watch

# Coverage
npm run test:coverage
```

---

## 📊 Tecnologias

| Categoria | Tecnologia |
|-----------|-----------|
| Framework | React 19 |
| Linguagem | TypeScript |
| Build | Vite |
| Estado | TanStack Query |
| Forms | React Hook Form + Zod |
| UI | Tailwind CSS |
| Mock | MSW |
| Testes | Jest + RTL |

---

## 🎯 Requisitos Implementados

- [x] Dashboard com resumo financeiro
- [x] Listagem com paginação e filtros
- [x] Cadastro de transações
- [x] API mockada (MSW)
- [x] Testes unitários
- [x] Documentação completa

---

## 📚 Documentação

| Arquivo | Descrição |
|---------|-----------|
| [README.md](README.md) | Este arquivo |
| [RESUMO_EXECUTIVO.md](RESUMO_EXECUTIVO.md) | Visão geral executiva |
| [TESTE_TECNICO_CONFORMIDADE.md](TESTE_TECNICO_CONFORMIDADE.md) | Checklist de requisitos |
| [ARQUITETURA_SOLID.md](ARQUITETURA_SOLID.md) | Arquitetura e S.O.L.I.D. |
| [SEGURANCA.md](SEGURANCA.md) | Práticas de segurança |
| [GUIA_CORES.md](GUIA_CORES.md) | Paleta de cores e temas |

---

## 🚀 Melhorias Futuras


- [ ] CI/CD pipeline
- [ ] Gráficos avançados

---

## 📄 License

MIT - Projeto de teste técnico para fins educacionais.

---

**Desenvolvido com ❤️ para iDez**

*React 19 • TypeScript • Clean Architecture • Security First*
