<p align="center">
  <a href="https://contatocaiomenin.netlify.app">
    <img src="https://github.com/ApenasCaio/Christmas-Tree-3D/raw/main/assets/menin-logo.png" alt="Menin Logo" width="100%" />
  </a>
</p>

---

# Projeto API — Backend Boilerplate 🚀
### NestJS • Prisma • PostgreSQL • TypeScript

<p align="center">
  <img alt="Status" src="https://img.shields.io/badge/status-em--dev-yellow">
  <img alt="Type" src="https://img.shields.io/badge/tipo-boilerplate_pessoal-blue">
</p>

---

## ℹ️ Visão Geral do Projeto

### 📝 Resumo
Este projeto é um **boilerplate reutilizável de backend** construído com **NestJS**, **Prisma** e **PostgreSQL**. Inclui autenticação JWT (access + refresh token), controle de acesso por roles (`USER` e `ADMIN`), documentação automática com Swagger, rate limiting, validação de dados, e boas práticas de segurança (Helmet, CORS, bcrypt).

### 🎯 Propósito
Servir como base para desenvolvimento de APIs REST, demonstrando arquitetura modular, autenticação completa, CRUD de usuários, paginação, logging, interceptors e filtros de exceção.

### ✨ Palavras-chave
NestJS, Prisma, PostgreSQL, JWT, TypeScript, REST API, Swagger, Passport, bcrypt, Zod, class-validator

---

## 🕹️ Funcionalidades Implementadas

- **Autenticação completa**: registro, login, refresh token e endpoint `/me`
- **Controle de acesso**: roles `USER` e `ADMIN` com guards
- **CRUD de usuários**: listagem paginada, criação, atualização e remoção (apenas ADMIN)
- **Validação de ambiente**: configuração via Zod com validação em tempo de inicialização
- **Documentação Swagger**: disponível em `/docs` com suporte a Bearer token
- **Segurança**: Helmet, CORS configurável, rate limiting (Throttler)
- **Logging e interceptors**: request ID, transformação de resposta, tratamento de exceções
- **Base reutilizável**: `BaseController`, `BaseService`, `BaseRepository` para extensão
- **Health check**: endpoint `/v1/example/health` para monitoramento
- **Versionamento de API**: rotas prefixadas com `/v1`

---

## ⚡ Tecnologias e Versões

| Tecnologia | Versão |
|------------|--------|
| **NestJS** | 10.4.x |
| **Prisma** | 5.22.x |
| **PostgreSQL** | 14+ |
| **TypeScript** | 5.6.x |
| **Node.js** | 18+ |

**Principais dependências:**
- `@nestjs/jwt`, `@nestjs/passport`, `passport-jwt` — autenticação
- `class-validator`, `class-transformer` — validação de DTOs
- `@nestjs/swagger` — documentação da API
- `@nestjs/throttler` — rate limiting
- `bcrypt` — hash de senhas
- `zod` — validação de variáveis de ambiente
- `helmet` — headers de segurança HTTP

---

## 🔧 Ambiente de Desenvolvimento

- **Editor**: Visual Studio Code
- **Runtime**: Node.js 18+
- **Banco**: PostgreSQL 14+
- **Package manager**: npm ou yarn

---

## 🎓 Notas Técnicas

### Autenticação
- **Access Token**: JWT com expiração curta (ex: 15m). Usado no header `Authorization: Bearer <token>`.
- **Refresh Token**: JWT com expiração longa (ex: 7d). Usado em `POST /v1/auth/refresh` para obter novos tokens.
- **Roles**: `USER` e `ADMIN`. Endpoints protegidos usam `@Roles(Role.ADMIN)` e `RolesGuard`.

### Banco de Dados (Prisma)
- **User**: `id`, `email`, `password`, `roles`, `refreshTokenHash`, `createdAt`
- **Role**: enum `USER` | `ADMIN`

### Segurança
- **Helmet**: headers de segurança HTTP
- **CORS**: configurável via `CORS_ORIGIN`
- **Rate limiting**: Throttler global (100 req/min por padrão)
- **Validação**: class-validator + ValidationPipe com `whitelist` e `forbidUnknownValues`
- **Senhas**: bcrypt para hash
- **JWT**: access e refresh com secrets separados

### Variáveis de Ambiente (obrigatórias)
| Variável | Descrição | Padrão |
|----------|-----------|--------|
| `APP_NAME` | Nome da aplicação | — |
| `APP_ENV` | Ambiente (development, production) | — |
| `APP_PORT` | Porta do servidor | `3000` |
| `DATABASE_URL` | URL PostgreSQL | — |
| `JWT_ACCESS_SECRET` | Segredo access token (mín. 10 chars) | — |
| `JWT_REFRESH_SECRET` | Segredo refresh token (mín. 10 chars) | — |
| `JWT_ACCESS_EXPIRES_IN` | Expiração access token | — |
| `JWT_REFRESH_EXPIRES_IN` | Expiração refresh token | — |
| `CORS_ORIGIN` | Origens permitidas | `*` |
| `RATE_LIMIT_TTL` | Janela rate limit (segundos) | `60` |
| `RATE_LIMIT_LIMIT` | Máx. requisições por janela | `100` |

---

## 📡 API Endpoints

### Autenticação (`/v1/auth`)

| Método | Rota | Descrição | Auth |
|--------|------|-----------|------|
| POST | `/auth/register` | Registro de usuário | Não |
| POST | `/auth/login` | Login (email + senha) | Não |
| POST | `/auth/refresh` | Renovar tokens com refresh token | Refresh Bearer |
| GET | `/auth/me` | Dados do usuário autenticado | Bearer |

### Usuários (`/v1/users`)

| Método | Rota | Descrição | Auth |
|--------|------|-----------|------|
| GET | `/users` | Listar usuários (paginação) | Bearer (ADMIN) |
| GET | `/users/:id` | Buscar por ID | Bearer (ADMIN) |
| POST | `/users` | Criar usuário | Bearer (ADMIN) |
| PATCH | `/users/:id` | Atualizar usuário | Bearer (ADMIN) |
| DELETE | `/users/:id` | Remover usuário | Bearer (ADMIN) |

### Exemplo (`/v1/example`)

| Método | Rota | Descrição | Auth |
|--------|------|-----------|------|
| GET | `/example/health` | Health check | Não |

---

## 🚀 Como Executar

1. **Clone o repositório** ou copie os arquivos do projeto.

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Configure o ambiente:**
   ```bash
   cp .env.example .env
   ```
   Edite o `.env` com suas credenciais (PostgreSQL, JWT secrets, etc.).

4. **Gere o Prisma Client e execute as migrations:**
   ```bash
   npm run prisma:generate
   npm run prisma:migrate
   ```

5. **Inicie o servidor:**
   ```bash
   npm run start:dev
   ```

6. Acesse a aplicação em `http://localhost:3000` e a documentação Swagger em `http://localhost:3000/docs`.

> 💡 Para endpoints protegidos no Swagger, clique em **Authorize** e informe `Bearer <seu_access_token>`.

---

## 📜 Scripts Disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm run start` | Inicia a aplicação |
| `npm run start:dev` | Inicia em modo desenvolvimento (hot-reload) |
| `npm run start:prod` | Inicia em modo produção (após build) |
| `npm run build` | Compila o projeto |
| `npm run lint` | Executa o ESLint |
| `npm run format` | Formata o código com Prettier |
| `npm run test` | Executa os testes (Jest) |
| `npm run prisma:generate` | Gera o Prisma Client |
| `npm run prisma:migrate` | Executa migrations em desenvolvimento |
| `npm run prisma:deploy` | Aplica migrations em produção |

---

## 🧾 Changelog

### 2026-03-17
- Respostas de erro padronizadas com códigos estáveis.
- Logs mais legíveis (pretty por padrão; JSON via `LOG_PRETTY=false`).
- Correção do import do bcrypt em CommonJS (evita `undefined`).
- Registro agora retorna 409 quando o email já existe.

---

## 📂 Estrutura do Repositório

```
projeto-api/
├── prisma/
│   └── schema.prisma           # Modelo do banco e migrations
├── src/
│   ├── main.ts                 # Bootstrap da aplicação
│   ├── app.module.ts           # Módulo principal
│   ├── core/                   # Infraestrutura compartilhada
│   │   ├── config/             # Configuração e validação (Zod)
│   │   ├── database/           # Prisma (module + service)
│   │   ├── filters/            # Filtros de exceção HTTP
│   │   ├── interceptors/       # Logging e transformação de resposta
│   │   ├── logger/             # Serviço de log
│   │   ├── middlewares/        # Request ID
│   │   ├── security/           # JWT, roles, password, guards
│   │   └── base/               # Controller, service e repository base
│   ├── modules/
│   │   ├── auth/               # Registro, login, refresh, /me
│   │   ├── user/               # CRUD de usuários (admin)
│   │   └── example/            # Health check
│   └── shared/                 # DTOs, decorators, interfaces, utils
├── .env.example                # Variáveis de ambiente de exemplo
├── package.json
├── tsconfig.json
├── nest-cli.json
├── README.md                   # Documentação (EN)
└── README-PT.BR.md             # Documentação (PT-BR)
```

---

## 👤 Autor

**Caio Menin**
- 🌐 [Portfólio / Contato](https://contatocaiomenin.netlify.app)

---

## 📋 Licença

Projeto de uso pessoal — Personal Boilerplate. Livre para uso em aprendizado e experimentação.
