# Stratum

Mobile-first task tracking app — areas, epics, tasks, steps.

Built with Next.js 14 App Router, Drizzle ORM, SQLite, and Tailwind CSS. Deployed on Railway with a persistent volume.

## Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database:** SQLite via `better-sqlite3`
- **ORM:** Drizzle ORM
- **Deployment:** Railway

## Data Model

```
areas  →  epics  →  tasks  →  steps
```

- **Area** — a business unit (e.g. "Marketing", "Dev", "Finance")
- **Epic** — a large body of work owned by an area
- **Task** — an individual unit of work within an epic
- **Step** — a checklist item within a task

## Local Development

```bash
cp .env.example .env.local
npm install
npm run db:migrate
npm run dev
```

App runs at http://localhost:3000.

## Database

```bash
npm run db:generate   # generate migrations from schema changes
npm run db:migrate    # run pending migrations
npm run db:seed       # seed sample data
npm run db:studio     # open Drizzle Studio
```

## Deployment (Railway)

1. Create a new Railway project and link this repo
2. Add a Railway Volume mounted at `/data`
3. Set environment variables:
   - `DATABASE_URL=/data/stratum.db`
   - `APP_PASSWORD=<your-password>`
4. Deploy — Railway auto-detects Next.js via Nixpacks

## MCP Server

A companion MCP server in `mcp/` exposes all CRUD operations for use in Claude Code.

```json
{
  "mcpServers": {
    "stratum": {
      "command": "node",
      "args": ["/path/to/stratum/mcp/index.js"],
      "env": { "DATABASE_URL": "/path/to/stratum.db" }
    }
  }
}
```
