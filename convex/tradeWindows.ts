import { internalMutation } from "./_generated/server";

export const openWeeklyTradeWindow = internalMutation({
  args: {},
  handler: async (ctx) => {
    const leagues = await ctx.db.query("leagues").collect();
    const now = Date.now();

    for (const league of leagues) {
      if (league.status === "active" || league.status === "drafting") {
        await ctx.db.patch(league._id, {
          tradeWindowOpen: true,
          updatedAt: now,
        });

        await ctx.db.insert("leagueMessages", {
          leagueId: league._id,
          seasonYear: league.seasonYear,
          kind: "system",
          body: "The weekly trade window is open.",
          createdAt: now,
        });
      }
    }
  },
});

export const closeWeeklyTradeWindow = internalMutation({
  args: {},
  handler: async (ctx) => {
    const leagues = await ctx.db.query("leagues").collect();
    const pendingTrades = await ctx.db
      .query("trades")
      .withIndex("by_status", (q) => q.eq("status", "proposed"))
      .collect();
    const now = Date.now();

    for (const league of leagues) {
      if (league.status === "active" || league.status === "drafting") {
        await ctx.db.patch(league._id, {
          tradeWindowOpen: false,
          updatedAt: now,
        });

        await ctx.db.insert("leagueMessages", {
          leagueId: league._id,
          seasonYear: league.seasonYear,
          kind: "system",
          body: "The weekly trade window is closed. Pending trades were expired.",
          createdAt: now,
        });
      }
    }

    for (const trade of pendingTrades) {
      await ctx.db.patch(trade._id, {
        status: "expired",
        updatedAt: now,
      });
    }
  },
});
