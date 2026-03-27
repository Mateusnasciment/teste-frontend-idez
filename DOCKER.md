# 🐳 Docker & CI/CD

## Visão Geral

Este projeto utiliza Docker para containerização e GitHub Actions para CI/CD.

## 🚀 Quick Start

### Build e Deploy Local

```bash
# Build e deploy em um comando
npm run deploy

# Ou manualmente
npm run docker:build
npm run docker:run
```

### Acessar Aplicação

Após o deploy, a aplicação estará disponível em: **http://localhost**

## 📦 Comandos Docker

| Comando | Descrição |
|---------|-----------|
| `npm run docker:build` | Build da imagem Docker |
| `npm run docker:run` | Inicia container |
| `npm run docker:stop` | Para container |
| `npm run docker:logs` | Visualiza logs |
| `npm run deploy` | Build + Deploy completo |

## 🏗️ Arquitetura

### Dockerfile

Multi-stage build para otimização:

1. **Builder** - Node.js 20 Alpine para build
2. **Production** - Nginx Alpine para servir arquivos estáticos

### Nginx

Configuração inclui:
- ✅ Gzip compression
- ✅ Security headers
- ✅ Cache para assets estáticos
- ✅ SPA routing
- ✅ Health check endpoint

## 🔧 CI/CD Pipeline

### Fluxo

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│  Push/PR    │ ──> │  Build &    │ ──> │   Docker    │
│  (GitHub)   │     │    Test     │     │ Build & Push│
└─────────────┘     └─────────────┘     └─────────────┘
                                               │
                                               v
                                        ┌─────────────┐
                                        │   Deploy    │
                                        │ (Production)│
                                        └─────────────┘
```

### Jobs

1. **build-and-test**
   - Checkout do código
   - Setup Node.js 20
   - Install dependencies
   - Lint
   - Type check
   - Tests com coverage
   - Build
   - Upload artifacts

2. **docker-build** (apenas push)
   - Setup Docker Buildx
   - Login no GitHub Container Registry
   - Build e push da imagem
   - Cache com GitHub Actions

3. **deploy** (apenas main)
   - Deploy notification

### Registry

As imagens são publicadas no **GitHub Container Registry (GHCR)**:

```
ghcr.io/{owner}/{repo}:{tag}
```

Tags geradas automaticamente:
- `main` - branch main
- `develop` - branch develop
- `{branch}-sha` - hash do commit
- `v{version}` - tags semânticas

## 📝 Variáveis de Ambiente

Para deploy em produção, configure as seguintes secrets no GitHub:

| Secret | Descrição |
|--------|-----------|
| `GITHUB_TOKEN` | Automático (pacotes) |
| `DEPLOY_HOST` | Host de deploy (opcional) |
| `DEPLOY_SSH_KEY` | SSH key para deploy (opcional) |

## 🔍 Health Check

Endpoint de saúde da aplicação:

```bash
curl http://localhost/health
# Retorna: healthy
```

## 🛠️ Troubleshooting

### Container não inicia

```bash
# Ver logs
npm run docker:logs

# Para container
npm run docker:stop

# Rebuild
npm run docker:build
```

### Erro de build

```bash
# Limpa cache do Docker
docker system prune -a

# Rebuild limpo
npm run build
npm run docker:build
```

### Porta 80 ocupada

Edite `docker-compose.yml`:

```yaml
ports:
  - "8080:80"  # Usa porta 8080 ao invés de 80
```

## 📚 Comandos Úteis

```bash
# Ver containers rodando
docker ps

# Ver imagens
docker images

# Acessar container
docker exec -it digital-account-frontend sh

# Remover tudo
docker-compose down -v --rmi all
```
