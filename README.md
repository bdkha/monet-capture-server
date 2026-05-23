# money-cat-server

REST API backend for the Money Cat personal finance app. Built with NestJS, PostgreSQL, and Prisma.

## Stack

- **Framework:** NestJS 11
- **Database:** PostgreSQL 16
- **ORM:** Prisma 7
- **Runtime:** Node.js

## Prerequisites

- Node.js 20+
- Docker & Docker Compose (for local DB)
- npm

## Getting Started

```bash
# Install dependencies
npm install

# Start the database
docker compose up db -d

# Copy env and configure
cp .env.example .env

# Run migrations
npm run prisma:migrate

# Start dev server
npm run start:dev
```

Server runs at `http://localhost:3000`.

## Environment Variables

| Variable | Description | Example |
|---|---|---|
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://postgres:postgres@localhost:5432/money_cat?schema=public` |
| `PORT` | HTTP port | `3000` |

## API Endpoints

### Expenses

| Method | Path | Description |
|---|---|---|
| `GET` | `/expenses` | List all expenses |
| `GET` | `/expenses/:id` | Get expense by ID |
| `POST` | `/expenses` | Create expense |
| `PUT` | `/expenses/:id` | Update expense |
| `DELETE` | `/expenses/:id` | Delete expense |

**Expense fields:** `id`, `amount` (integer, in cents), `category`, `note`, `date` (YYYY-MM-DD), `photoUri`, `createdAt`, `mood`

### Categories

| Method | Path | Description |
|---|---|---|
| `GET` | `/categories` | List all categories |
| `GET` | `/categories/:id` | Get category by ID |
| `POST` | `/categories` | Create category |
| `PUT` | `/categories/:id` | Update category |
| `DELETE` | `/categories/:id` | Delete category |

**Category fields:** `id`, `key`, `kind` (`default` or `custom`), `emoji`, `color`, `sortOrder`

### Budgets

| Method | Path | Description |
|---|---|---|
| `GET` | `/budgets` | List all budgets |
| `GET` | `/budgets/:month` | Get budget by month (YYYY-MM) |
| `POST` | `/budgets` | Create budget |
| `PUT` | `/budgets/:month` | Update budget |

**Budget fields:** `month` (YYYY-MM), `totalCap` (integer, in cents), `categories` (array of `{ category, capCents }`)

### Health

| Method | Path | Description |
|---|---|---|
| `GET` | `/health` | Health check — returns `{ status: "ok" }` |

## NPM Scripts

```bash
npm run start:dev       # Dev server with watch mode
npm run build           # Compile TypeScript
npm run start           # Run compiled output

npm run prisma:generate # Regenerate Prisma client
npm run prisma:migrate  # Run pending migrations
npm run prisma:studio   # Open Prisma Studio GUI
```

## Docker

Run the full stack (app + database):

```bash
docker compose up
```

Run only the database (for local development):

```bash
docker compose up db -d
```
