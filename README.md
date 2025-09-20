# TemplateFy

Um template moderno para aplicações full-stack usando Elysia.js, React e Bun em uma arquitetura monorepo.

## 🚀 Stack Tecnológica

- **Backend**: [Elysia.js](https://elysiajs.com/) - Framework web rápido e type-safe para Bun
- **Frontend**: [React 19](https://react.dev/) com TypeScript
- **Runtime**: [Bun](https://bun.sh/) - Runtime JavaScript/TypeScript rápido
- **Banco de Dados**: PostgreSQL com [Drizzle ORM](https://orm.drizzle.team/)
- **Autenticação**: [Better Auth](https://www.better-auth.com/)
- **Monorepo**: [Turbo](https://turbo.build/) para gerenciamento de build
- **Estilização**: [Tailwind CSS](https://tailwindcss.com/) com [Radix UI](https://www.radix-ui.com/)
- **Code Quality**: [Biome](https://biomejs.dev/) para linting e formatação

## 📁 Estrutura do Projeto

```
templatefy/
├── admin/          # Dashboard administrativo (React + Vite)
├── client/         # Aplicação cliente (React + Vite)
├── server/         # API backend (Elysia.js)
├── shared/         # Componentes e tipos compartilhados
├── terraform/      # Infraestrutura como código
└── docker-compose.dev.yml
```

### 📦 Workspaces

#### `server/` - Backend API
- **Elysia.js** com TypeScript
- **Drizzle ORM** para banco de dados
- **Better Auth** para autenticação
- **Redis** para cache
- **AWS S3** para upload de arquivos
- **Swagger** para documentação da API

#### `client/` - Aplicação Cliente
- **React 19** com TypeScript
- **React Router 7** para roteamento
- **React Hook Form** para formulários
- **i18next** para internacionalização
- **Tailwind CSS** para estilização

#### `admin/` - Dashboard Administrativo
- **React 19** com TypeScript
- **React Router 7** para roteamento
- **React Hook Form** para formulários
- **Tailwind CSS** para estilização

#### `shared/` - Código Compartilhado
- **Componentes UI** com Radix UI
- **Eden** para cliente type-safe da API
- **Tipos TypeScript** compartilhados
- **Utilitários** comuns

## 🛠️ Desenvolvimento

### Pré-requisitos

- [Bun](https://bun.sh/) >= 1.2.22
- [Docker](https://www.docker.com/) e Docker Compose
- [PostgreSQL](https://www.postgresql.org/) (via Docker)

### Instalação

```bash
# Clone o repositório
git clone <url-do-repositorio>
cd templatefy

# Instale as dependências
bun install
```

### Configuração do Ambiente

1. Configure as variáveis de ambiente necessárias no servidor
2. Configure o banco de dados PostgreSQL (via Docker Compose)

### Executar em Desenvolvimento

```bash
# Inicia todos os serviços (banco + todos os workspaces)
bun run dev
```

Este comando irá:
1. Iniciar o Docker Compose para desenvolvimento
2. Executar todos os workspaces em modo de desenvolvimento usando Turbo

#### Executar Workspaces Individualmente

```bash
# Servidor (API)
cd server && bun run dev

# Cliente
cd client && bun run dev

# Admin
cd admin && bun run dev
```

## 🏗️ Build e Deploy

### Build de Produção

```bash
# Build de todos os workspaces
bun run build
```

A ordem de build é gerenciada pelo Turbo:
1. `client` → 2. `admin` → 3. `server`

### Scripts Disponíveis

```bash
# Desenvolvimento
bun run dev                 # Inicia desenvolvimento completo
bun run docker:dev          # Apenas serviços Docker

# Build
bun run build              # Build de produção
bun run build:copy         # Copia builds para distribuição

# Code Quality
bun run format             # Formatar código
bun run format:write       # Formatar e salvar
bun run lint               # Verificar linting
bun run lint:write         # Corrigir linting
bun run check              # Verificar código
bun run fix                # Corrigir problemas
```

### Banco de Dados

```bash
# Dentro do workspace server/
bun run db:generate        # Gerar migrações
bun run db:migrate         # Executar migrações
bun run db:push            # Push schema para dev
bun run db:studio          # Abrir Drizzle Studio
```

## 🚀 Deploy

O projeto inclui:
- **Dockerfile** para containerização
- **Terraform** para infraestrutura
- Build otimizado com minificação

## 🔧 Funcionalidades

- ✅ Arquitetura type-safe completa
- ✅ Autenticação robusta com Better Auth
- ✅ Upload de arquivos para S3
- ✅ Cache com Redis
- ✅ Documentação automática da API
- ✅ Internacionalização (i18n)
- ✅ Dashboard administrativo
- ✅ Componentes UI reutilizáveis
- ✅ Hot reload em desenvolvimento
- ✅ Build otimizado para produção

## 📄 Licença

Este projeto é um template inicial para desenvolvimento de aplicações full-stack modernas.