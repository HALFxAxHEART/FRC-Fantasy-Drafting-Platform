# TBA Sync Helpers

The Convex helper in `convex/lib/tba.ts` centralizes The Blue Alliance API v3 requests for future actions.

## Environment

Set the TBA read API key as a Convex environment variable. The app supports
`TBA_API` as the preferred name and `TBA_AUTH_KEY` as a backwards-compatible
alias:

```sh
TBA_API=...
```

The helper reads `process.env.TBA_AUTH_KEY`, which is supported in the Convex action runtime. Tests or scripts can pass `authKey` directly to `fetchTba` to avoid depending on process environment.

## Requests

Use the `tbaEndpoint` path builders instead of hand-written strings:

```ts
const result = await fetchTba<TbaEvent[]>({
  endpoint: tbaEndpoint.events(2026),
  etag: previousEtag,
});
```

`fetchTba` sends `X-TBA-Auth-Key` on every request. When an `etag` is provided, it also sends `If-None-Match`.

## Results

The helper returns a typed, serializable discriminated union:

- `type: "ok"` includes parsed `data`, the response `etag`, `statusCode`, and `url`.
- `type: "notModified"` represents HTTP 304 and includes the current or previous `etag`.
- `type: "error"` includes a stable `code`, message, optional HTTP status/body, `etag`, and `url`.

Future sync actions should store the ETag next to the cached payload and skip writes when the result is `notModified`.

## Catalog Download

`convex/tbaCatalog.ts` and `convex/tbaSync.ts` implement the first catalog cache:

- `/events/{year}` downloads event metadata for the selected season.
- `/teams/{year}/{page}` downloads paginated team metadata.
- Each endpoint stores its response payload and ETag in `tbaCacheEntries`.
- Later syncs send `If-None-Match`; HTTP 304 responses skip database upserts.
- Events are upserted into `events`; teams are upserted into `frcTeams`.

From the app, System Admins can queue the catalog sync from `/admin`. From the
CLI, after Convex auth/admin setup is complete:

```sh
bunx convex run tbaCatalog:syncSeasonCatalog '{"seasonYear":2025}'
```
