# Character Management API

## Requirements

- Node.js 20+
- pnpm

## Quick Start

```bash
pnpm install
```

Create `.env` in `character-management-api`:

```env
DATABASE_URL="file:./prisma/db/dev.db"
PORT=3001
CORS_ORIGIN=http://localhost:3000
```

Initialize database and seed data:

```bash
pnpm prisma:generate
pnpm prisma:migrate
pnpm prisma:seed
```

Start API:

```bash
pnpm start:dev
```

API runs on `http://localhost:3001/graphql`.
