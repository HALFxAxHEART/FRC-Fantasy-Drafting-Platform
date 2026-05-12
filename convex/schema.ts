import { authTables } from "@convex-dev/auth/server";
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

const platformRole = v.union(
  v.literal("system_admin"),
  v.literal("user"),
);

const leagueRole = v.union(
  v.literal("commissioner"),
  v.literal("manager"),
);

const leagueStatus = v.union(
  v.literal("setup"),
  v.literal("drafting"),
  v.literal("active"),
  v.literal("complete"),
  v.literal("archived"),
);

const draftStatus = v.union(
  v.literal("scheduled"),
  v.literal("live"),
  v.literal("paused"),
  v.literal("complete"),
);

const rosterSlot = v.union(
  v.literal("starter"),
  v.literal("bench"),
  v.literal("reserve"),
);

const topology = v.union(
  v.literal("global"),
  v.literal("district"),
);

const duration = v.union(
  v.literal("season"),
  v.literal("single_event"),
);

const tradeStatus = v.union(
  v.literal("proposed"),
  v.literal("accepted"),
  v.literal("commissioner_review"),
  v.literal("processed"),
  v.literal("rejected"),
  v.literal("expired"),
  v.literal("canceled"),
);

const tradeAsset = v.object({
  assetType: v.union(v.literal("frc_team"), v.literal("draft_pick")),
  fromMemberId: v.id("leagueMembers"),
  toMemberId: v.id("leagueMembers"),
  frcTeamId: v.optional(v.id("frcTeams")),
  draftPickId: v.optional(v.id("draftPicks")),
});

export default defineSchema({
  ...authTables,

  userProfiles: defineTable({
    userId: v.id("users"),
    platformRole,
    displayName: v.optional(v.string()),
    avatarUrl: v.optional(v.string()),
    discordId: v.optional(v.string()),
    discordUsername: v.optional(v.string()),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_user", ["userId"])
    .index("by_platform_role", ["platformRole"]),

  platformSettings: defineTable({
    key: v.string(),
    activeSeasonYear: v.number(),
    tradeWindowOpen: v.boolean(),
    currentWeekEventKeys: v.array(v.string()),
    updatedAt: v.number(),
  }).index("by_key", ["key"]),

  seasons: defineTable({
    year: v.number(),
    locked: v.boolean(),
    archivedAt: v.optional(v.number()),
    createdAt: v.number(),
  }).index("by_year", ["year"]),

  frcTeams: defineTable({
    seasonYear: v.number(),
    teamKey: v.string(),
    teamNumber: v.number(),
    nickname: v.optional(v.string()),
    city: v.optional(v.string()),
    stateProv: v.optional(v.string()),
    country: v.optional(v.string()),
    rookieYear: v.optional(v.number()),
    districtKey: v.optional(v.string()),
    active: v.boolean(),
    updatedAt: v.number(),
  })
    .index("by_season", ["seasonYear"])
    .index("by_team_key", ["teamKey"])
    .index("by_season_team_key", ["seasonYear", "teamKey"])
    .index("by_season_district", ["seasonYear", "districtKey"]),

  events: defineTable({
    seasonYear: v.number(),
    eventKey: v.string(),
    name: v.string(),
    districtKey: v.optional(v.string()),
    week: v.optional(v.number()),
    startDate: v.optional(v.string()),
    endDate: v.optional(v.string()),
    eventType: v.optional(v.number()),
    updatedAt: v.number(),
  })
    .index("by_season", ["seasonYear"])
    .index("by_event_key", ["eventKey"])
    .index("by_season_district", ["seasonYear", "districtKey"]),

  leagues: defineTable({
    seasonYear: v.number(),
    name: v.string(),
    slug: v.string(),
    status: leagueStatus,
    topology,
    duration,
    districtKey: v.optional(v.string()),
    eventKey: v.optional(v.string()),
    commissionerUserId: v.id("users"),
    inviteCode: v.string(),
    managerSlots: v.number(),
    starterSlots: v.number(),
    benchSlots: v.number(),
    pickSeconds: v.optional(v.number()),
    draftStartsAt: v.optional(v.number()),
    tiebreaker: v.union(v.literal("average_match_score"), v.literal("opr")),
    tradeWindowOpen: v.boolean(),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_season", ["seasonYear"])
    .index("by_invite_code", ["inviteCode"])
    .index("by_commissioner", ["commissionerUserId"])
    .index("by_status", ["status"]),

  leagueMembers: defineTable({
    leagueId: v.id("leagues"),
    userId: v.optional(v.id("users")),
    role: leagueRole,
    slotNumber: v.number(),
    teamName: v.optional(v.string()),
    avatarUrl: v.optional(v.string()),
    invalidRoster: v.boolean(),
    wins: v.number(),
    losses: v.number(),
    ties: v.number(),
    joinedAt: v.optional(v.number()),
    updatedAt: v.number(),
  })
    .index("by_league", ["leagueId"])
    .index("by_user", ["userId"])
    .index("by_league_user", ["leagueId", "userId"])
    .index("by_league_slot", ["leagueId", "slotNumber"]),

  drafts: defineTable({
    leagueId: v.id("leagues"),
    seasonYear: v.number(),
    status: draftStatus,
    currentPickNumber: v.number(),
    paused: v.boolean(),
    tvModeEnabled: v.boolean(),
    startedAt: v.optional(v.number()),
    completedAt: v.optional(v.number()),
    updatedAt: v.number(),
  })
    .index("by_league", ["leagueId"])
    .index("by_season", ["seasonYear"])
    .index("by_status", ["status"]),

  draftPicks: defineTable({
    leagueId: v.id("leagues"),
    draftId: v.id("drafts"),
    seasonYear: v.number(),
    round: v.number(),
    pickInRound: v.number(),
    overallPick: v.number(),
    originalOwnerMemberId: v.id("leagueMembers"),
    currentOwnerMemberId: v.id("leagueMembers"),
    selectedFrcTeamId: v.optional(v.id("frcTeams")),
    pickedAt: v.optional(v.number()),
    expiresAt: v.optional(v.number()),
  })
    .index("by_league", ["leagueId"])
    .index("by_draft_order", ["draftId", "overallPick"])
    .index("by_current_owner", ["currentOwnerMemberId"])
    .index("by_selected_team", ["selectedFrcTeamId"]),

  rosterEntries: defineTable({
    leagueId: v.id("leagues"),
    memberId: v.id("leagueMembers"),
    frcTeamId: v.id("frcTeams"),
    slot: rosterSlot,
    onTradeBlock: v.boolean(),
    lockedUntil: v.optional(v.number()),
    acquiredVia: v.union(
      v.literal("draft"),
      v.literal("trade"),
      v.literal("waiver"),
      v.literal("commissioner"),
    ),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_league", ["leagueId"])
    .index("by_member", ["memberId"])
    .index("by_team", ["frcTeamId"])
    .index("by_trade_block", ["leagueId", "onTradeBlock"]),

  trades: defineTable({
    leagueId: v.id("leagues"),
    seasonYear: v.number(),
    status: tradeStatus,
    proposedByMemberId: v.id("leagueMembers"),
    participantMemberIds: v.array(v.id("leagueMembers")),
    assets: v.array(tradeAsset),
    note: v.optional(v.string()),
    expiresAt: v.optional(v.number()),
    createdAt: v.number(),
    updatedAt: v.number(),
    processedAt: v.optional(v.number()),
  })
    .index("by_league", ["leagueId"])
    .index("by_status", ["status"])
    .index("by_league_status", ["leagueId", "status"])
    .index("by_season", ["seasonYear"]),

  leagueMessages: defineTable({
    leagueId: v.id("leagues"),
    seasonYear: v.number(),
    authorUserId: v.optional(v.id("users")),
    kind: v.union(
      v.literal("chat"),
      v.literal("draft_pick"),
      v.literal("trade"),
      v.literal("waiver"),
      v.literal("system"),
    ),
    body: v.string(),
    createdAt: v.number(),
  })
    .index("by_league", ["leagueId"])
    .index("by_league_created", ["leagueId", "createdAt"])
    .index("by_season", ["seasonYear"]),

  teamEventScores: defineTable({
    seasonYear: v.number(),
    eventKey: v.string(),
    frcTeamId: v.id("frcTeams"),
    qualificationPoints: v.number(),
    allianceSelectionPoints: v.number(),
    playoffPoints: v.number(),
    awardPoints: v.number(),
    ageBonusPoints: v.number(),
    totalDistrictPoints: v.number(),
    averageMatchScore: v.optional(v.number()),
    opr: v.optional(v.number()),
    rawTbaDistrictPoints: v.optional(v.any()),
    updatedAt: v.number(),
  })
    .index("by_season", ["seasonYear"])
    .index("by_event", ["eventKey"])
    .index("by_team", ["frcTeamId"])
    .index("by_event_team", ["eventKey", "frcTeamId"]),

  tbaCacheEntries: defineTable({
    endpoint: v.string(),
    etag: v.optional(v.string()),
    lastModified: v.optional(v.string()),
    lastStatus: v.number(),
    lastFetchedAt: v.number(),
    payload: v.optional(v.any()),
    updatedAt: v.number(),
  }).index("by_endpoint", ["endpoint"]),

  tbaRequestLogs: defineTable({
    endpoint: v.string(),
    status: v.number(),
    cacheHit: v.boolean(),
    durationMs: v.number(),
    requestedAt: v.number(),
  })
    .index("by_endpoint", ["endpoint"])
    .index("by_requested_at", ["requestedAt"]),
});
