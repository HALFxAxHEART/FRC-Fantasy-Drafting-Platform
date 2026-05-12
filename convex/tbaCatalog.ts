import { v } from "convex/values";

import { internal } from "./_generated/api";
import { internalMutation, internalQuery, mutation } from "./_generated/server";
import { requireSystemAdmin } from "./lib/rbac";
import type { TbaEvent, TbaTeam } from "./lib/tba";

export const syncSeasonCatalog = mutation({
  args: {
    seasonYear: v.number(),
  },
  handler: async (ctx, args) => {
    await requireSystemAdmin(ctx);
    await ctx.scheduler.runAfter(0, internal.tbaSync.downloadSeasonCatalog, args);
  },
});

export const getCacheEntry = internalQuery({
  args: {
    endpoint: v.string(),
  },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("tbaCacheEntries")
      .withIndex("by_endpoint", (q) => q.eq("endpoint", args.endpoint))
      .unique();
  },
});

export const writeRequestLog = internalMutation({
  args: {
    endpoint: v.string(),
    status: v.number(),
    cacheHit: v.boolean(),
    durationMs: v.number(),
  },
  handler: async (ctx, args) => {
    await ctx.db.insert("tbaRequestLogs", {
      ...args,
      requestedAt: Date.now(),
    });
  },
});

export const writeCacheEntry = internalMutation({
  args: {
    endpoint: v.string(),
    etag: v.optional(v.string()),
    lastStatus: v.number(),
    payload: v.optional(v.any()),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("tbaCacheEntries")
      .withIndex("by_endpoint", (q) => q.eq("endpoint", args.endpoint))
      .unique();
    const now = Date.now();

    if (existing) {
      await ctx.db.patch(existing._id, {
        etag: args.etag,
        lastStatus: args.lastStatus,
        payload: args.payload,
        lastFetchedAt: now,
        updatedAt: now,
      });
      return existing._id;
    }

    return await ctx.db.insert("tbaCacheEntries", {
      endpoint: args.endpoint,
      etag: args.etag,
      lastStatus: args.lastStatus,
      payload: args.payload,
      lastFetchedAt: now,
      updatedAt: now,
    });
  },
});

export const upsertEvents = internalMutation({
  args: {
    seasonYear: v.number(),
    events: v.array(v.any()),
  },
  handler: async (ctx, args) => {
    let changed = 0;
    const now = Date.now();

    for (const event of args.events as TbaEvent[]) {
      const existing = await ctx.db
        .query("events")
        .withIndex("by_event_key", (q) => q.eq("eventKey", event.key))
        .unique();
      const next = {
        seasonYear: args.seasonYear,
        eventKey: event.key,
        name: event.name,
        districtKey: event.district?.key,
        week: event.week ?? undefined,
        startDate: event.start_date,
        endDate: event.end_date,
        eventType: event.event_type,
        updatedAt: now,
      };

      if (existing) {
        await ctx.db.patch(existing._id, next);
      } else {
        await ctx.db.insert("events", next);
      }
      changed += 1;
    }

    return changed;
  },
});

export const upsertTeams = internalMutation({
  args: {
    seasonYear: v.number(),
    teams: v.array(v.any()),
  },
  handler: async (ctx, args) => {
    let changed = 0;
    const now = Date.now();

    for (const team of args.teams as TbaTeam[]) {
      const existing = await ctx.db
        .query("frcTeams")
        .withIndex("by_season_team_key", (q) =>
          q.eq("seasonYear", args.seasonYear).eq("teamKey", team.key),
        )
        .unique();
      const next = {
        seasonYear: args.seasonYear,
        teamKey: team.key,
        teamNumber: team.team_number,
        nickname: team.nickname ?? undefined,
        city: team.city ?? undefined,
        stateProv: team.state_prov ?? undefined,
        country: team.country ?? undefined,
        active: true,
        updatedAt: now,
      };

      if (existing) {
        await ctx.db.patch(existing._id, next);
      } else {
        await ctx.db.insert("frcTeams", next);
      }
      changed += 1;
    }

    return changed;
  },
});
