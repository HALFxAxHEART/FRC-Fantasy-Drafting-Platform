# FRC Fantasy Drafting Platform

Framework baseline for the FRC fantasy drafting app.

## Stack

- Bun package manager and script runner
- Vite, React, React Router 7 SPA mode, and strict TypeScript
- Tailwind CSS v4 with shadcn/ui Base UI components and CSS variables
- Lucide icons, next-themes, and shadcn Sonner
- Convex for persisted domain data, live queries, mutations, and auth
- Zustand reserved for ephemeral client UI state only

## Run In Codex

```powershell
bun run codex:run
```

The command installs dependencies, performs the Convex setup/codegen pass, initializes Convex Auth, sets the local `SITE_URL`, and runs Convex with the Vite dev server. On the first run, Convex may ask you to log in and choose a team; choose your personal team.

For Discord auth and TBA sync, set these Convex environment variables after the project is configured:

```powershell
bunx convex env set DISCORD_CLIENT_ID your_client_id
bunx convex env set DISCORD_CLIENT_SECRET your_client_secret
bunx convex env set GOOGLE_CLIENT_ID your_client_id
bunx convex env set GOOGLE_CLIENT_SECRET your_client_secret
bunx convex env set TBA_API your_tba_read_api_key
```

## Common Commands

```powershell
bun run dev
bun run convex:dev
bun run typecheck
bun run lint
bun run build
```

Convex creates `.env.local` with `CONVEX_DEPLOYMENT` and `VITE_CONVEX_URL` after project setup. `.env.local.example` shows the expected local variables.

Architecture notes live in [docs/architecture.md](docs/architecture.md). Agent work packages live in [docs/agent-plan.md](docs/agent-plan.md).

Team and event catalog caching is documented in [docs/tba-sync.md](docs/tba-sync.md). System Admins can queue the 2025 catalog download from `/admin`.
