# Local Development Setup

## Prerequisites

| Tool | Version | Purpose |
|------|---------|---------|
| Node.js | 18+ | Runtime |
| npm | 9+ | Package manager |
| PostgreSQL | 14+ | Database |
| Git | Any | Version control |

---

## Quick Start

### 1. Clone & Install

```bash
git clone <repo-url>
cd findr
npm install
```

### 2. Environment Setup

Copy the example env file and fill in your values:

```bash
cp .env.example .env.development.local
```

Edit `.env.development.local`:

```env
# Database — update user/password to match your local PostgreSQL
DATABASE_URL=postgresql://your_user:your_password@localhost:5432/findr_db

# JWT secrets — generate random strings
JWT_ACCESS_SECRET_KEY=your_random_access_secret_32chars
JWT_ACCESS_EXPIRES=15m
JWT_REFRESH_SECRET_KEY=your_random_refresh_secret_32chars
JWT_REFRESH_EXPIRES=15d

# Server
PORT=3000
NODE_ENV=development
```

### 3. Database Setup

Create the PostgreSQL database:

```bash
createdb findr_db
# Or via psql:
psql -c "CREATE DATABASE findr_db;"
```

Run migrations and seed data:

```bash
npm run db:migrate    # Apply all migrations
npm run db:seed       # Seed categories & sub-categories
```

### 4. Start Development Server

```bash
npm run start:dev
```

The server runs at `http://localhost:3000`. Test with:

```bash
curl http://localhost:3000/health
# → { "success": true, "data": "Server is running!" }
```

---

## Automated Setup (Alternative)

The `scripts/` directory contains shell scripts for full server setup:

```bash
cd scripts
bash setup-server.sh      # System dependencies
bash setup-node.sh         # Node.js
bash setup-postgres.sh     # PostgreSQL + database creation
bash setup-ngrok.sh        # ngrok for mobile testing
bash start-project.sh      # Start everything
```

---

## Common Commands

| Command | Purpose |
|---------|---------|
| `npm run start:dev` | Start dev server (file watching) |
| `npm run build` | Build for production |
| `npm run start:prod` | Run production build |
| `npm run db:generate` | Generate migration from schema changes |
| `npm run db:migrate` | Apply pending migrations to database |
| `npm run db:studio` | Open Drizzle Studio (visual DB explorer) |
| `npm run db:seed` | Run seed scripts |
| `npm run lint` | Lint & fix code |
| `npm run format` | Format code with Prettier |
| `npm run test` | Run unit tests |

---

## Database Schema Changes Workflow

When you modify any file in `src/db/schema/`:

```bash
# 1. Make your schema changes in TypeScript
# 2. Generate the SQL migration
npm run db:generate

# 3. Review the generated SQL in drizzle/migrations/
# 4. Apply to your local database
npm run db:migrate

# 5. Verify via Drizzle Studio
npm run db:studio
```

---

## API Testing

The project includes a [Bruno](https://www.usebruno.com/) API collection in the `bruno/` directory. Open it in Bruno to test endpoints interactively.

Alternatively, use curl:

```bash
# Health check
curl http://localhost:3000/health

# Send OTP (public endpoint)
curl -X POST http://localhost:3000/auth/send-otp \
  -H "Content-Type: application/json" \
  -d '{"phoneNumber": "+919876543210", "purpose": "login"}'

# Authenticated request (after login)
curl http://localhost:3000/lookup/categories \
  -H "Authorization: Bearer <access_token>"
```

---

## Mobile App Testing

For testing with Flutter mobile apps on a physical device, use ngrok to expose your local server:

```bash
# Set NGROK_DOMAIN in your .env.development.local
ngrok http --domain=your-domain.ngrok-free.dev 3000
```

Then point your Flutter app's API base URL to `https://your-domain.ngrok-free.dev`.

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| `DATABASE_URL` connection error | Check PostgreSQL is running: `pg_isready` |
| Migration fails | Check `drizzle/migrations/` for conflicts, run `npm run db:generate` again |
| `drizzle-kit generate` asks for TTY | Run in a real terminal, not piped/CI |
| Port 3000 in use | Change `PORT` in `.env.development.local` or kill the process |
| JWT errors | Regenerate secrets in `.env.development.local` |
