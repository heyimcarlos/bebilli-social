# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

This is a create-t3-turbo monorepo containing multiple web/mobile apps with shared packages. The project uses **pnpm workspaces**, **Turborepo** for build orchestration, and implements type-safe APIs with **tRPC**.

## Quick Start

```bash
pnpm i                    # Install dependencies
cp .env.example .env      # Configure environment variables
pnpm db:push              # Push Drizzle schema to database
pnpm auth:generate        # Generate Better Auth schema
pnpm dev                  # Start all apps in dev mode
```

## Key Commands

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start all apps in development mode |
| `pnpm dev:next` | Start only the Next.js app |
| `pnpm build` | Build all packages and apps |
| `pnpm typecheck` | Type-check all packages |
| `pnpm lint` | Lint all packages |
| `pnpm lint:fix` | Fix linting errors |
| `pnpm format:fix` | Fix formatting issues |
| `pnpm db:push` | Push Drizzle schema to database |
| `pnpm db:studio` | Open Drizzle Studio |
| `pnpm auth:generate` | Regenerate Better Auth schema |
| `pnpm ui-add` | Add new shadcn/ui component (interactive) |

### Running Individual Tests/Apps
```bash
pnpm -F @bebilli-social/nextjs dev    # Run Next.js only
pnpm -F @bebilli-social/expo dev      # Run Expo only
pnpm -F @bebilli-social/tanstack-start dev  # Run Tanstack Start only
```

## Architecture

```
apps/
├── nextjs/        # Next.js 15 + React 19 web app
├── expo/          # Expo SDK 54 + React Native mobile app
└── tanstack-start/ # Tanstack Start v1 web app

packages/
├── api/           # tRPC router definitions (appRouter in src/root.ts)
├── auth/          # Better Auth configuration + CLI script
├── db/            # Drizzle ORM schema + Postgres client
├── ui/            # Shared shadcn/ui components
└── validators/    # Shared Zod validation schemas
```

### API Layer (packages/api)

- **Root router**: `packages/api/src/root.ts` exports `appRouter`
- **Context**: `createTRPCContext` in `packages/api/src/trpc.ts` provides `db`, `authApi`, and `session`
- **Procedures**: `publicProcedure` (unauthenticated) and `protectedProcedure` (requires session) defined in `packages/api/src/trpc.ts`
- **Routers**: Add new routers in `packages/api/src/router/` and register them in `root.ts`

### Database (packages/db)

- Uses **Drizzle ORM** with **Vercel Postgres** driver (edge-compatible)
- Schema defined in `packages/db/src/schema.ts`
- Auth schema (generated) in `packages/db/src/auth-schema.ts`
- Run `pnpm db:push` after schema changes

### Authentication (packages/auth)

- Uses **Better Auth** with Discord OAuth provider
- Auth config in `packages/auth/src/index.ts`
- CLI generation script: `packages/auth/script/auth-cli.ts`
- Auth proxy plugin enables OAuth for Expo/preview deployments

### UI Package (packages/ui)

- shadcn/ui components installed via `pnpm ui-add`
- Components exported from `packages/ui/src/`

## Environment Variables

Required in `.env`:
- `POSTGRES_URL` - Supabase Postgres connection string
- `AUTH_SECRET` - Better Auth secret (generate with `openssl rand -base64 32`)
- `AUTH_DISCORD_ID` / `AUTH_DISCORD_SECRET` - Discord OAuth credentials
- `AUTH_REDIRECT_PROXY_URL` - Auth proxy URL for OAuth in Expo

## Tech Stack

- **Framework**: Turborepo monorepo
- **Web**: Next.js 15, React 19, Tanstack Start v1
- **Mobile**: Expo SDK 54, React Native 0.81
- **API**: tRPC v11 with superjson transformer
- **Database**: Drizzle ORM + Supabase Postgres
- **Auth**: Better Auth with Discord OAuth
- **Styling**: Tailwind CSS v4 with shadcn/ui
- **Validation**: Zod v4
- **State**: Tanstack React Query v5
