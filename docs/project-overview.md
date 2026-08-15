# Project Overview

## What is Findr?

Findr is an **off-collar job marketplace** connecting users who need home services (electrician, plumber, cleaner, painter, driver, etc.) with skilled labours in their area. The platform uses an **admin-mediated booking flow** where an operator manually triages requests, matches labours, negotiates pricing, and manages the end-to-end booking lifecycle.

**Phase 1** (current): Admin-mediated flow with manual triage.
**Phase 2** (planned): Automate matching, pricing, and booking — admin becomes an oversight role.

---

## Client Applications

| App | Platform | Auth Method | Description |
|-----|----------|-------------|-------------|
| **User App** | Flutter (iOS/Android) | Phone OTP | End-users who need services |
| **Partner App** | Flutter (iOS/Android) | Phone OTP (planned) | Labours who provide services |
| **Admin Panel** | Web (SSR — planned) | Email/Password | Operators who manage bookings |

---

## Tech Stack

### Backend (this repo)
| Layer | Technology | Version |
|-------|-----------|---------|
| Framework | NestJS | 11.x |
| Language | TypeScript | 5.x |
| Database | PostgreSQL | — |
| ORM | Drizzle ORM | 0.45.x |
| Migration | Drizzle Kit | 0.31.x |
| Auth | JWT (access + refresh tokens) | — |
| Validation | Zod (via nestjs-zod) | 4.x |
| Runtime | Node.js | — |

### Key Design Decisions
- **Drizzle ORM over Prisma**: Lighter, SQL-closer, better control over migrations.
- **Zod for validation**: Shared schema validation between request parsing and DB types.
- **VARCHAR + TypeScript const objects over PG enums**: Easier to evolve without migration headaches. See `src/db/schema/_enums.ts`.
- **Separate admin_users table**: Admins have different auth (email/password) and permissions. No role column overloading on the `users` table.
- **Polymorphic file_attachments + dedicated service_request_images**: General-purpose attachment system plus a clean typed table for the core booking flow.

---

## Project Structure

```
findr/
├── docs/                          # ← You are here
├── drizzle/
│   └── migrations/                # Generated SQL migrations
├── scripts/                       # Shell scripts for setup & deployment
│   ├── setup-server.sh
│   ├── setup-node.sh
│   ├── setup-postgres.sh
│   ├── setup-ngrok.sh
│   ├── start-project.sh
│   └── restart-project.sh
├── bruno/                         # Bruno API collection for testing
├── src/
│   ├── index.ts                   # Entry point (bootstrap)
│   ├── app.module.ts              # Root NestJS module
│   ├── app.controller.ts          # Health check endpoint
│   ├── app.service.ts
│   ├── db/
│   │   ├── drizzle.module.ts      # DI module for database
│   │   ├── drizzle.service.ts     # Database connection pool
│   │   ├── schema/                # ⭐ All Drizzle table definitions
│   │   │   ├── _enums.ts          # Centralized status constants
│   │   │   ├── index.ts           # Barrel export
│   │   │   ├── admin/             # admin_users
│   │   │   ├── auth/              # auth_codes, user_sessions
│   │   │   ├── bookings/          # service_requests, bookings, etc.
│   │   │   ├── external/          # file_attachments, notifications
│   │   │   ├── labours/           # labours, locations, sub-categories
│   │   │   ├── payments/          # payments, labour_payouts
│   │   │   ├── pre-set/           # categories, sub_categories
│   │   │   ├── reviews/           # reviews
│   │   │   └── users/             # users, user_sessions
│   │   └── seed-files/            # Database seeding scripts
│   ├── middlewares/
│   │   ├── auth/                  # JWT guard, @Public() decorator
│   │   └── response/              # success() response wrapper
│   └── modules/
│       ├── auth/                  # OTP send/verify, login, refresh, logout
│       ├── lookup/                # Categories & listings queries
│       └── users/                 # User registration
├── drizzle.config.ts              # Drizzle Kit config
├── package.json
└── tsconfig.json
```

---

## Conventions

### Module Pattern
Each NestJS module follows this structure:
```
modules/<name>/
├── <name>.module.ts          # NestJS module definition
├── <name>.controller.ts      # Route handlers
├── <name>.service.ts         # Business logic
├── <name>.repository.ts      # Database queries (optional, for complex modules)
├── types/                    # Zod schemas & TypeScript types
│   └── <name>.api.schema.ts
├── repository/               # For modules with multiple repos
│   └── <name>.repository.ts
├── service/                  # For modules with multiple services
│   └── <name>.service.ts
└── index.ts                  # Barrel export
```

### Schema Pattern
Each Drizzle schema file:
- Exports the table definition (`export const tableName = pgTable(...)`)
- Exports inferred types (`export type X = typeof tableName.$inferSelect`)
- Uses a barrel `index.ts` in each domain folder
- All domains re-exported from `src/db/schema/index.ts`

### API Response Format
All endpoints return a standardized response via the `success()` helper:
```json
{
  "success": true,
  "data": { ... },
  "message": "Optional message",
  "statusCode": 200
}
```

### Auth
- Most endpoints are **protected** by default (global `JwtAuthGuard`).
- Use `@Public()` decorator to make an endpoint publicly accessible.
- Auth flow: phone OTP → verify → login (returns access + refresh tokens).

### NPM Scripts
| Script | Purpose |
|--------|---------|
| `npm run start:dev` | Start dev server with file watching |
| `npm run db:generate` | Generate Drizzle migration from schema changes |
| `npm run db:migrate` | Apply pending migrations |
| `npm run db:studio` | Open Drizzle Studio (visual DB explorer) |
| `npm run db:seed` | Run seed scripts |
| `npm run build` | Production build |
| `npm run start:prod` | Start production server |
