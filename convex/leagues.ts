import { ConvexError, v } from "convex/values";

import { mutation, query } from "./_generated/server";
import {
  assertSeasonWritable,
  requireCommissioner,
  requireUserId,
} from "./lib/rbac";

function inviteCode() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from({ length: 8 }, () =>
    alphabet[Math.floor(Math.random() * alphabet.length)],
  ).join("");
}

export const myLeagues = query({
  args: {
    seasonYear: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const userId = await requireUserId(ctx);
    const memberships = await ctx.db
      .query("leagueMembers")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .collect();

    const leagues = await Promise.all(
      memberships.map(async (membership) => {
        const league = await ctx.db.get(membership.leagueId);
        if (!league) return null;
        if (args.seasonYear && league.seasonYear !== args.seasonYear) return null;
        return { league, membership };
      }),
    );

    return leagues.filter((league) => league !== null);
  },
});

export const createLeague = mutation({
  args: {
    seasonYear: v.number(),
    name: v.string(),
    slug: v.string(),
    topology: v.union(v.literal("global"), v.literal("district")),
    duration: v.union(v.literal("season"), v.literal("single_event")),
    districtKey: v.optional(v.string()),
    eventKey: v.optional(v.string()),
    managerSlots: v.number(),
    starterSlots: v.number(),
    benchSlots: v.number(),
    pickSeconds: v.optional(v.number()),
    draftStartsAt: v.optional(v.number()),
    tiebreaker: v.union(v.literal("average_match_score"), v.literal("opr")),
  },
  handler: async (ctx, args) => {
    const userId = await requireUserId(ctx);
    await assertSeasonWritable(ctx, args.seasonYear);

    if (args.topology === "district" && !args.districtKey) {
      throw new ConvexError("District leagues require a district key.");
    }

    if (args.duration === "single_event" && !args.eventKey) {
      throw new ConvexError("Single-event leagues require an event key.");
    }

    const now = Date.now();
    const leagueId = await ctx.db.insert("leagues", {
      ...args,
      status: "setup",
      commissionerUserId: userId,
      inviteCode: inviteCode(),
      tradeWindowOpen: true,
      createdAt: now,
      updatedAt: now,
    });

    await ctx.db.insert("leagueMembers", {
      leagueId,
      userId,
      role: "commissioner",
      slotNumber: 1,
      teamName: "Commissioner",
      invalidRoster: false,
      wins: 0,
      losses: 0,
      ties: 0,
      joinedAt: now,
      updatedAt: now,
    });

    return leagueId;
  },
});

export const regenerateInviteCode = mutation({
  args: {
    leagueId: v.id("leagues"),
  },
  handler: async (ctx, args) => {
    await requireCommissioner(ctx, args.leagueId);
    await ctx.db.patch(args.leagueId, {
      inviteCode: inviteCode(),
      updatedAt: Date.now(),
    });
  },
});
