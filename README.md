# Monorepo Boilerplate

A complete monorepo setup using Turborepo, pnpm workspaces, NestJS backend, and Next.js frontend.

## Structure

```
.
├── apps/
│   ├── backend/      # NestJS API
│   └── frontend/     # Next.js App
├── packages/
│   ├── database/     # Prisma ORM
│   └── shared/       # Shared packages
│       ├── shared-types/  # TypeScript types/interfaces
│       └── shared-utils/  # Common utility functions
```

## Getting Started

### Prerequisites

- Node.js >= 20
- pnpm >= 9
- PostgreSQL database

### Installation

```bash
# Install dependencies
pnpm install

# Generate Prisma client
pnpm --filter @database/prisma generate
```

### Environment Variables

#### Backend

1. Copy the example environment file:
   ```bash
   cp apps/backend/.env.example apps/backend/.env
   ```

2. Update `apps/backend/.env` with your values:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/mydb?schema=public"
   JWT_SECRET="your-super-secret-jwt-key-change-in-production"
   PORT=4000
   FRONTEND_URL="http://localhost:3000"
   ```

#### Frontend

1. Copy the example environment file:
   ```bash
   cp apps/frontend/.env.example apps/frontend/.env.local
   ```

2. Update `apps/frontend/.env.local` with your values:
   ```env
   NEXT_PUBLIC_API_URL="http://localhost:4000"
   ```

**Note:** `.env` and `.env.local` files are gitignored and should not be committed to version control.

### Database Setup

```bash
# Create and run migrations
pnpm --filter @database/prisma migrate:dev

# Or reset database (WARNING: deletes all data)
pnpm --filter @database/prisma migrate:reset
```

### Development

```bash
# Run all apps in development mode
pnpm dev

# Run specific app
pnpm --filter @backend/api dev
pnpm --filter @frontend/web dev
```

### Build

```bash
# Build all apps
pnpm build

# Build specific app
pnpm --filter @backend/api build
pnpm --filter @frontend/web build
```

### Production

```bash
# Start backend in production mode
pnpm --filter @backend/api start:prod

# Start frontend in production mode
pnpm --filter @frontend/web start
```

## API Documentation

Once the backend is running, visit:
- Swagger UI: http://localhost:4000/api

## Features

### Backend (NestJS)
- ✅ RESTful API structure
- ✅ JWT Authentication
- ✅ User CRUD operations
- ✅ Prisma ORM integration
- ✅ Swagger/OpenAPI documentation
- ✅ Validation pipes with class-validator
- ✅ TypeScript path aliases

### Frontend (Next.js)
- ✅ App Router (Next.js 16)
- ✅ TailwindCSS with dark/light theme
- ✅ ShadCN UI components
- ✅ Authentication flow
- ✅ Protected routes (proxy)
- ✅ API client with JWT support

### Shared Packages
- ✅ TypeScript types shared across apps
- ✅ Common utility functions

## Tech Stack

- **Monorepo**: Turborepo 2.2+ + pnpm 9+ workspaces
- **Backend**: NestJS 11+, Prisma 6.2+, PostgreSQL, JWT, Swagger
- **Frontend**: Next.js 16+ (App Router), React 19, TailwindCSS 3.4+, ShadCN UI, next-themes
- **Language**: TypeScript 5.6+
- **Package Manager**: pnpm 9+

## Path Aliases

- `@backend/*` → `apps/backend/src/*`
- `@frontend/*` → `apps/frontend/src/*`
- `@shared/*` → `packages/shared/*/src`
- `@database/*` → `packages/database/src`

## Project Structure

```
.
├── apps/
│   ├── backend/          # NestJS API
│   │   ├── src/
│   │   │   ├── auth/     # Authentication module
│   │   │   ├── users/    # Users CRUD module
│   │   │   └── common/   # Shared utilities
│   │   └── .eslintrc.js
│   └── frontend/         # Next.js App
│       ├── src/
│       │   ├── app/      # App Router pages
│       │   ├── components/  # React components
│       │   └── lib/      # Utilities & API client
│       └── proxy.ts      # Route protection (Next.js 16)
├── packages/
│   ├── database/         # Prisma ORM
│   │   └── prisma/
│   │       └── schema.prisma
│   └── shared/
│       ├── shared-types/  # TypeScript interfaces
│       └── shared-utils/  # Common utilities
└── package.json          # Root workspace config
```

## Troubleshooting

### Prisma Client not found
```bash
pnpm --filter @database/prisma generate
```

### Type errors after adding new packages
```bash
pnpm build
```

### Port already in use
- Backend: Change `PORT` in `apps/backend/.env`
- Frontend: Change port in `apps/frontend/package.json` scripts

### Peer Dependency Warnings
Some packages show peer dependency warnings but are fully compatible:
- NestJS packages work with NestJS 11 (even if peer says ^10.0.0)
- ESLint 8 works with Next.js 16 (even if it recommends ESLint 9)

These warnings are safe to ignore. Configuration in root `package.json` handles this.

