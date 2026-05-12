import { ConvexError, v } from "convex/values";

import { mutation } from "./_generated/server";
import {
  assertSeasonWritable,
  requireLeagueMember,
} from "./lib/rbac";

export const expirePendingTradesForClosedWindow = mutation({
  args: {},
  handler: async (ctx) => {
    const pending = await ctx.db
      .query("trades")
      .withIndex("by_status", (q) => q.eq("status", "proposed"))
      .collect();

    const now = Date.now();

    for (const trade of pending) {
      await ctx.db.patch(trade._id, {
        status: "expired",
        updatedAt: now,
      });
    }
  },
});

export const proposeTrade = mutation({
  args: {
    leagueId: v.id("leagues"),
    participantMemberIds: v.array(v.id("leagueMembers")),
    assets: v.array(
      v.object({
        assetType: v.union(v.literal("frc_team"), v.literal("draft_pick")),
        fromMemberId: v.id("leagueMembers"),
        toMemberId: v.id("leagueMembers"),
        frcTeamId: v.optional(v.id("frcTeams")),
        draftPickId: v.optional(v.id("draftPicks")),
      }),
    ),
    note: v.optional(v.string()),
    expiresAt: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const league = await ctx.db.get(args.leagueId);

    if (!league) {
      throw new ConvexError("League not found.");
    }

    await assertSeasonWritable(ctx, league.seasonYear);

    if (!league.tradeWindowOpen) {
      throw new ConvexError("The trade window is closed.");
    }

    const member = await requireLeagueMember(ctx, args.leagueId);

    if (member.invalidRoster) {
      throw new ConvexError("Roster must be valid before proposing trades.");
    }

    const participantIds = new Set(args.participantMemberIds);
    participantIds.add(member._id);

    const now = Date.now();

    return await ctx.db.insert("trades", {
      leagueId: args.leagueId,
      seasonYear: league.seasonYear,
      status: "proposed",
      proposedByMemberId: member._id,
      participantMemberIds: [...participantIds],
      assets: args.assets,
      note: args.note,
      expiresAt: args.expiresAt,
      createdAt: now,
      updatedAt: now,
    });
  },
});
