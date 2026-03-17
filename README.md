<p align="center">
  <a href="https://contatocaiomenin.netlify.app">
    <img src="https://github.com/ApenasCaio/Christmas-Tree-3D/raw/main/assets/menin-logo.png" alt="Menin Logo" width="100%" />
  </a>
</p>

---

# Project API — Backend Boilerplate 🚀
### NestJS • Prisma • PostgreSQL • TypeScript

<p align="center">
  <img alt="Status" src="https://img.shields.io/badge/status-in--dev-yellow">
  <img alt="Type" src="https://img.shields.io/badge/type-personal_boilerplate-blue">
</p>

---

## ℹ️ Project Overview

### 📝 Summary
This project is a **reusable backend boilerplate** built with **NestJS**, **Prisma**, and **PostgreSQL**. It includes JWT authentication (access + refresh tokens), role-based access control (`USER` and `ADMIN`), automatic Swagger documentation, rate limiting, data validation, and security best practices (Helmet, CORS, bcrypt).

### 🎯 Purpose
To serve as a foundation for REST API development, showcasing modular architecture, complete authentication, user CRUD, pagination, logging, interceptors, and exception filters.

### ✨ Keywords
NestJS, Prisma, PostgreSQL, JWT, TypeScript, REST API, Swagger, Passport, bcrypt, Zod, class-validator

---

## 🕹️ Implemented Features

- **Complete authentication**: register, login, refresh token, and `/me` endpoint
- **Access control**: `USER` and `ADMIN` roles with guards
- **User CRUD**: paginated listing, create, update, and delete (ADMIN only)
- **Environment validation**: Zod-based configuration with startup validation
- **Swagger documentation**: available at `/docs` with Bearer token support
- **Security**: Helmet, configurable CORS, rate limiting (Throttler)
- **Logging and interceptors**: request ID, response transformation, exception handling
- **Reusable base**: `BaseController`, `BaseService`, `BaseRepository` for extension
- **Health check**: `/v1/example/health` endpoint for monitoring
- **API versioning**: routes prefixed with `/v1`

---

## ⚡ Technologies & Versions

| Technology | Version |
|------------|---------|
| **NestJS** | 10.4.x |
| **Prisma** | 5.22.x |
| **PostgreSQL** | 14+ |
| **TypeScript** | 5.6.x |
| **Node.js** | 18+ |

**Main dependencies:**
- `@nestjs/jwt`, `@nestjs/passport`, `passport-jwt` — authentication
- `class-validator`, `class-transformer` — DTO validation
- `@nestjs/swagger` — API documentation
- `@nestjs/throttler` — rate limiting
- `bcrypt` — password hashing
- `zod` — environment variable validation
- `helmet` — HTTP security headers

---

## 🔧 Development Environment

- **Editor**: Visual Studio Code
- **Runtime**: Node.js 18+
- **Database**: PostgreSQL 14+
- **Package manager**: npm or yarn

---

## 🎓 Technical Notes

### Authentication
- **Access Token**: JWT with short expiration (e.g. 15m). Used in header `Authorization: Bearer <token>`.
- **Refresh Token**: JWT with long expiration (e.g. 7d). Used at `POST /v1/auth/refresh` to obtain new tokens.
- **Roles**: `USER` and `ADMIN`. Protected endpoints use `@Roles(Role.ADMIN)` and `RolesGuard`.

### Database (Prisma)
- **User**: `id`, `email`, `password`, `roles`, `refreshTokenHash`, `createdAt`
- **Role**: enum `USER` | `ADMIN`

### Security
- **Helmet**: HTTP security headers
- **CORS**: configurable via `CORS_ORIGIN`
- **Rate limiting**: global Throttler (100 req/min by default)
- **Validation**: class-validator + ValidationPipe with `whitelist` and `forbidUnknownValues`
- **Passwords**: bcrypt for hashing
- **JWT**: access and refresh with separate secrets

### Environment Variables (required)
| Variable | Description | Default |
|----------|-------------|---------|
| `APP_NAME` | Application name | — |
| `APP_ENV` | Environment (development, production) | — |
| `APP_PORT` | Server port | `3000` |
| `DATABASE_URL` | PostgreSQL URL | — |
| `JWT_ACCESS_SECRET` | Access token secret (min. 10 chars) | — |
| `JWT_REFRESH_SECRET` | Refresh token secret (min. 10 chars) | — |
| `JWT_ACCESS_EXPIRES_IN` | Access token expiration | — |
| `JWT_REFRESH_EXPIRES_IN` | Refresh token expiration | — |
| `CORS_ORIGIN` | Allowed origins | `*` |
| `RATE_LIMIT_TTL` | Rate limit window (seconds) | `60` |
| `RATE_LIMIT_LIMIT` | Max requests per window | `100` |

---

## 📡 API Endpoints

### Authentication (`/v1/auth`)

| Method | Route | Description | Auth |
|--------|-------|-------------|------|
| POST | `/auth/register` | User registration | No |
| POST | `/auth/login` | Login (email + password) | No |
| POST | `/auth/refresh` | Renew tokens with refresh token | Refresh Bearer |
| GET | `/auth/me` | Authenticated user data | Bearer |

### Users (`/v1/users`)

| Method | Route | Description | Auth |
|--------|-------|-------------|------|
| GET | `/users` | List users (paginated) | Bearer (ADMIN) |
| GET | `/users/:id` | Find by ID | Bearer (ADMIN) |
| POST | `/users` | Create user | Bearer (ADMIN) |
| PATCH | `/users/:id` | Update user | Bearer (ADMIN) |
| DELETE | `/users/:id` | Delete user | Bearer (ADMIN) |

### Example (`/v1/example`)

| Method | Route | Description | Auth |
|--------|-------|-------------|------|
| GET | `/example/health` | Health check | No |

---

## 🚀 How to Run

1. **Clone the repository** or copy the project files.

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure the environment:**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your credentials (PostgreSQL, JWT secrets, etc.).

4. **Generate Prisma Client and run migrations:**
   ```bash
   npm run prisma:generate
   npm run prisma:migrate
   ```

5. **Start the server:**
   ```bash
   npm run start:dev
   ```

6. Access the application at `http://localhost:3000` and Swagger documentation at `http://localhost:3000/docs`.

> 💡 For protected endpoints in Swagger, click **Authorize** and enter `Bearer <your_access_token>`.

---

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run start` | Start the application |
| `npm run start:dev` | Start in development mode (hot-reload) |
| `npm run start:prod` | Start in production mode (after build) |
| `npm run build` | Build the project |
| `npm run lint` | Run ESLint |
| `npm run format` | Format code with Prettier |
| `npm run test` | Run tests (Jest) |
| `npm run prisma:generate` | Generate Prisma Client |
| `npm run prisma:migrate` | Run migrations in development |
| `npm run prisma:deploy` | Deploy migrations in production |

---

## 🧾 Changelog

### 2026-03-17
- Added standardized error responses with stable error codes.
- Improved logging readability (pretty logs by default; JSON via `LOG_PRETTY=false`).
- Fixed bcrypt import for CommonJS to avoid runtime `undefined`.
- Registration now returns 409 when email already exists.

---

## 📂 Repository Structure

```
projeto-api/
├── prisma/
│   └── schema.prisma           # Database model and migrations
├── src/
│   ├── main.ts                 # Application bootstrap
│   ├── app.module.ts           # Main module
│   ├── core/                   # Shared infrastructure
│   │   ├── config/             # Configuration and validation (Zod)
│   │   ├── database/           # Prisma (module + service)
│   │   ├── filters/            # HTTP exception filters
│   │   ├── interceptors/       # Logging and response transformation
│   │   ├── logger/             # Log service
│   │   ├── middlewares/        # Request ID
│   │   ├── security/           # JWT, roles, password, guards
│   │   └── base/               # Base controller, service and repository
│   ├── modules/
│   │   ├── auth/               # Register, login, refresh, /me
│   │   ├── user/               # User CRUD (admin)
│   │   └── example/            # Health check
│   └── shared/                 # DTOs, decorators, interfaces, utils
├── .env.example                # Environment variables example
├── package.json
├── tsconfig.json
├── nest-cli.json
├── README.md                   # Documentation (EN)
└── README-PT.BR.md             # Documentation (PT-BR)
```

---

## 👤 Author

**Caio Menin**
- 🌐 [Portfolio / Contact](https://contatocaiomenin.netlify.app)

---

## 📋 License

Personal project — Personal Boilerplate. Free for learning and experimentation use.
