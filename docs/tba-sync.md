# TBA Sync Helpers

The Convex helper in `convex/lib/tba.ts` centralizes The Blue Alliance API v3 requests for future actions.

## Environment

Set the TBA read API key as a Convex environment variable:

```sh
TBA_AUTH_KEY=...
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
