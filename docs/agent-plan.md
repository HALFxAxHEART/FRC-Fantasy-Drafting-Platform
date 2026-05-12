# AI Agent Work Packages

Use these as bounded implementation lanes. Agents should own disjoint file sets
and avoid broad rewrites.

## Agent 1: Infrastructure And Auth

- Owns `convex/schema.ts`, `convex/auth.ts`, `convex/lib/rbac.ts`, and core auth
  mutations.
- Configures Discord OAuth through Convex Auth.
- Adds user profile enrichment from Discord identity.
- Keeps all RBAC checks server-side.

## Agent 2: TBA Integration And Crons

- Owns `convex/lib/tba.ts`, `convex/tbaSync.ts`, and TBA cache/update mutations.
- Uses ETag and `If-None-Match` on every repeat request.
- Writes request logs and avoids database updates on 304 responses.
- Expands the 4:00 AM UTC cron into the full current-week sync pipeline.

## Agent 3: Scoring Engine

- Owns `src/domain/scoring` and shared scoring tests.
- Converts TBA district point, match, award, and OPR payloads into fantasy scores.
- Keeps algorithms pure and portable so Convex actions can reuse them later.

## Agent 4: Draft Board And Base UI

- Owns the draft-room route and draft-specific components.
- Uses shadcn Base UI components and custom structural markup for the horizontal
  board, queue, commissioner controls, and TV mode.
- Treats Convex draft queries as the source of truth.

## Agent 5: Roster And Market Mechanics

- Owns roster, trade block, and trade proposal UI plus associated mutations.
- Implements lazy roster enforcement after accepted trades.
- Ensures closed trade windows reject backend mutations.

## Verification Expectations

Every agent should run:

```powershell
bun run typecheck
bun run lint
```

When frontend behavior changes, also run:

```powershell
bun run build
```
