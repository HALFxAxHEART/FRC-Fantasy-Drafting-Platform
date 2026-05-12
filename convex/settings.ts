import { v } from "convex/values";

import { mutation, query } from "./_generated/server";
import { requireSystemAdmin } from "./lib/rbac";

const SETTINGS_KEY = "global";

export const getPlatformSettings = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("platformSettings")
      .withIndex("by_key", (q) => q.eq("key", SETTINGS_KEY))
      .unique();
  },
});

export const upsertPlatformSettings = mutation({
  args: {
    activeSeasonYear: v.number(),
    tradeWindowOpen: v.boolean(),
    currentWeekEventKeys: v.array(v.string()),
  },
  handler: async (ctx, args) => {
    await requireSystemAdmin(ctx);

    const existing = await ctx.db
      .query("platformSettings")
      .withIndex("by_key", (q) => q.eq("key", SETTINGS_KEY))
      .unique();

    const now = Date.now();

    if (existing) {
      await ctx.db.patch(existing._id, {
        ...args,
        updatedAt: now,
      });
      return existing._id;
    }

    return await ctx.db.insert("platformSettings", {
      key: SETTINGS_KEY,
      ...args,
      updatedAt: now,
    });
  },
});

export const setTradeWindow = mutation({
  args: {
    open: v.boolean(),
  },
  handler: async (ctx, args) => {
    await requireSystemAdmin(ctx);

    const settings = await ctx.db
      .query("platformSettings")
      .withIndex("by_key", (q) => q.eq("key", SETTINGS_KEY))
      .unique();

    if (!settings) {
      throw new Error("Platform settings have not been initialized.");
    }

    await ctx.db.patch(settings._id, {
      tradeWindowOpen: args.open,
      updatedAt: Date.now(),
    });
  },
});
