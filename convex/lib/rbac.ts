import { ConvexError } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

import type { Id } from "../_generated/dataModel";
import type { MutationCtx, QueryCtx } from "../_generated/server";

type Ctx = QueryCtx | MutationCtx;

export async function requireUserId(ctx: Ctx): Promise<Id<"users">> {
  const userId = await getAuthUserId(ctx);

  if (!userId) {
    throw new ConvexError("Authentication required.");
  }

  return userId;
}

export async function requireSystemAdmin(ctx: Ctx): Promise<Id<"users">> {
  const userId = await requireUserId(ctx);
  const profile = await ctx.db
    .query("userProfiles")
    .withIndex("by_user", (q) => q.eq("userId", userId))
    .unique();

  if (profile?.platformRole !== "system_admin") {
    throw new ConvexError("System administrator access required.");
  }

  return userId;
}

export async function requireLeagueMember(
  ctx: Ctx,
  leagueId: Id<"leagues">,
) {
  const userId = await requireUserId(ctx);
  const member = await ctx.db
    .query("leagueMembers")
    .withIndex("by_league_user", (q) =>
      q.eq("leagueId", leagueId).eq("userId", userId),
    )
    .unique();

  if (!member) {
    throw new ConvexError("League membership required.");
  }

  return member;
}

export async function requireCommissioner(
  ctx: Ctx,
  leagueId: Id<"leagues">,
) {
  const member = await requireLeagueMember(ctx, leagueId);

  if (member.role !== "commissioner") {
    throw new ConvexError("Draft commissioner access required.");
  }

  return member;
}

export async function assertSeasonWritable(ctx: Ctx, seasonYear: number) {
  const season = await ctx.db
    .query("seasons")
    .withIndex("by_year", (q) => q.eq("year", seasonYear))
    .unique();

  if (season?.locked) {
    throw new ConvexError(`The ${seasonYear} season is archived and locked.`);
  }
}
