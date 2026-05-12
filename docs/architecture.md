# FRC Fantasy Drafting Platform Architecture

## Product Shape

FRC teams are the draftable assets. Fantasy scoring follows the platform scoring
spec: district-point-style performance, award bonuses, rookie bonuses, average
match score tiebreakers, and optional OPR tiebreakers.

Convex is the source of truth for persisted domain data:

- seasons and archival locks
- FRC teams and events synced from The Blue Alliance
- leagues, league members, roles, invite codes, and settings
- draft boards, draft picks, and commissioner overrides
- roster entries, trade block state, and multi-team trades
- team event scores and matchup inputs
- TBA ETag cache entries and request logs
- league activity/chat messages

Zustand is reserved for ephemeral client UI only, such as active panel, command
dialog state, local draft-room presentation preferences, temporary editor state,
and drag state.

## Authentication And RBAC

Convex Auth runs inside the Convex backend. Discord OAuth is configured as the
primary provider, with password auth retained as a local development fallback
until Discord credentials are available in Convex env.

RBAC is enforced server-side in Convex helpers:

- `system_admin`: global dashboard, TBA sync controls, season archiving
- `commissioner`: league-specific draft and roster controls
- `manager`: team-specific roster, draft queue, and trade actions

Frontend guards are helpful for UX, but every sensitive operation must call the
Convex RBAC helpers before mutating data.

## League Topologies

The schema supports:

- global leagues across all active FRC teams
- district leagues scoped by TBA district key
- season leagues spanning the full FRC season
- single-event leagues scoped by TBA event key

All major entities carry `seasonYear` so historical seasons can be queried and
locked independently.

## TBA Synchronization

TBA integration lives in Convex actions and uses the official API v3 base URL.
Requests must include `X-TBA-Auth-Key`. Repeated requests should send the stored
`ETag` value as `If-None-Match`; 304 responses skip database writes.

The daily sync cron runs at 4:00 AM UTC and is responsible for identifying active
events, fetching event teams, matches, rankings, district points, and OPRs, then
batching score updates through Convex mutations.

## Trade Windows

Convex crons enforce the trade market:

- Monday 8:00 AM: opens the weekly trade window
- Wednesday 11:59 PM: closes the window and expires pending trades

Trade mutations reject writes when the league trade window is closed. Accepted
trades may temporarily create invalid rosters; affected managers are flagged with
`invalidRoster` and must drop teams before lineup changes or new trades.

## Route Hierarchy

The React Router 7 app should keep these landing zones distinct:

- `/`: public home, rules overview, Discord sign-in entry
- `/demo`: unauthenticated read-only demo/spectator mode
- `/drafts`: all leagues for the current user
- `/leagues/:leagueId`: league manager workspace
- `/leagues/:leagueId/draft`: live draft room and TV mode
- `/leagues/:leagueId/rules`: generated league constitution
- `/admin`: system administrator dashboard

Each route should read Convex query data directly. Do not duplicate query results
into Zustand.
