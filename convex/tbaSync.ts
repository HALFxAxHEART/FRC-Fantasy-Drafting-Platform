import { v } from "convex/values";

import { internal } from "./_generated/api";
import { internalAction, type ActionCtx } from "./_generated/server";
import {
  fetchTba,
  tbaEndpoint,
  type TbaEvent,
  type TbaFetchResult,
  type TbaTeam,
} from "./lib/tba";

type CatalogResult = {
  events: TbaFetchResult<TbaEvent[]>["type"];
  eventsChanged: number;
  teamPagesChanged: number;
  teamsChanged: number;
};

export const downloadSeasonCatalog = internalAction({
  args: {
    seasonYear: v.number(),
    maxTeamPages: v.optional(v.number()),
  },
  handler: async (ctx, args): Promise<CatalogResult> => {
    const events = await fetchCached<TbaEvent[]>(
      ctx,
      tbaEndpoint.events(args.seasonYear),
    );
    let eventsChanged = 0;

    if (events.type === "ok") {
      eventsChanged = await ctx.runMutation(internal.tbaCatalog.upsertEvents, {
        seasonYear: args.seasonYear,
        events: events.data,
      });
    }

    let teamPagesChanged = 0;
    let teamsChanged = 0;
    const maxTeamPages = args.maxTeamPages ?? 25;

    for (let page = 0; page < maxTeamPages; page += 1) {
      const teams = await fetchCached<TbaTeam[]>(
        ctx,
        tbaEndpoint.teamsPage(args.seasonYear, page),
      );

      if (teams.type === "notModified") {
        continue;
      }

      if (teams.type === "error" || teams.data.length === 0) {
        break;
      }

      teamPagesChanged += 1;
      teamsChanged += await ctx.runMutation(internal.tbaCatalog.upsertTeams, {
        seasonYear: args.seasonYear,
        teams: teams.data,
      });
    }

    return {
      events: events.type,
      eventsChanged,
      teamPagesChanged,
      teamsChanged,
    };
  },
});

export const syncCurrentWeek = internalAction({
  args: {},
  handler: async () => {
    return { ok: true };
  },
});

async function fetchCached<T>(
  ctx: ActionCtx,
  endpoint: string,
): Promise<TbaFetchResult<T>> {
  const startedAt = Date.now();
  const cache = await ctx.runQuery(internal.tbaCatalog.getCacheEntry, { endpoint });
  const result = await fetchTba<T>({
    endpoint,
    etag: cache?.etag,
  });
  const status =
    result.type === "error" ? (result.statusCode ?? 0) : result.statusCode;

  await ctx.runMutation(internal.tbaCatalog.writeRequestLog, {
    endpoint,
    status,
    cacheHit: result.type === "notModified",
    durationMs: Date.now() - startedAt,
  });

  if (result.type === "ok") {
    await ctx.runMutation(internal.tbaCatalog.writeCacheEntry, {
      endpoint,
      etag: result.etag ?? undefined,
      lastStatus: result.statusCode,
      payload: result.data,
    });
  } else if (result.type === "notModified") {
    await ctx.runMutation(internal.tbaCatalog.writeCacheEntry, {
      endpoint,
      etag: result.etag ?? undefined,
      lastStatus: result.statusCode,
      payload: cache?.payload,
    });
  }

  return result;
}
