export const DISTRICT_QUALIFICATION_ALPHA = 1.07;

export const DISTRICT_PLAYOFF_BETA_BY_FINISH = {
  winner: 20,
  finalist: 20,
  thirdPlace: 13,
  fourthPlace: 7,
  didNotReachMatch12: 0,
} as const;

export const DISTRICT_AWARD_POINTS = {
  impact: 45,
  engineeringInspiration: 28,
  rookieAllStar: 8,
  otherJudgedTeamAward: 5,
} as const;

export type DistrictPlayoffFinish = keyof typeof DISTRICT_PLAYOFF_BETA_BY_FINISH;
export type DistrictAwardKind = keyof typeof DISTRICT_AWARD_POINTS;

export type AllianceSelectionResult =
  | {
      kind: "captain";
      allianceNumber: number;
    }
  | {
      kind: "draftAcceptance";
      draftOrderAcceptanceNumber: number;
    }
  | {
      kind: "none";
    };

export type DistrictPlayoffInput = {
  finish: DistrictPlayoffFinish;
  deMatchesWonByAlliance?: number;
  deMatchesWonPlayedByTeam?: number;
  finalsMatchesWonPlayedByTeam?: number;
};

export type DistrictTeamAgeBonusInput = {
  seasonYear: number;
  rookieYear: number;
};

export type DistrictScoringInput = {
  qualificationRank: number;
  teamCount: number;
  allianceSelection?: AllianceSelectionResult;
  playoff?: DistrictPlayoffInput;
  awards?: readonly DistrictAwardKind[];
  teamAge?: DistrictTeamAgeBonusInput;
};

export type DistrictScoringBreakdown = {
  qualificationPoints: number;
  allianceSelectionPoints: number;
  playoffPoints: number;
  awardPoints: number;
  ageBonusPoints: number;
  totalPoints: number;
};

export type MatchScore = {
  score: number;
};

export type OprEventContribution = {
  opr: number;
  matchesPlayed?: number;
};

export type OprTiebreakerAggregate = {
  averageOpr: number;
  weightedAverageOpr: number;
  bestOpr: number;
  eventCount: number;
  totalMatches: number;
};

export function calculateDistrictScoringBreakdown(
  input: DistrictScoringInput,
): DistrictScoringBreakdown {
  const qualificationPoints = calculateDistrictQualificationPoints({
    rank: input.qualificationRank,
    teamCount: input.teamCount,
  });
  const allianceSelectionPoints = calculateAllianceSelectionPoints(
    input.allianceSelection ?? { kind: "none" },
  );
  const playoffPoints = input.playoff
    ? calculateDistrictPlayoffPoints(input.playoff)
    : 0;
  const awardPoints = calculateDistrictAwardPoints(input.awards ?? []);
  const ageBonusPoints = input.teamAge
    ? calculateRookieSecondYearBonus(input.teamAge)
    : 0;

  return {
    qualificationPoints,
    allianceSelectionPoints,
    playoffPoints,
    awardPoints,
    ageBonusPoints,
    totalPoints:
      qualificationPoints +
      allianceSelectionPoints +
      playoffPoints +
      awardPoints +
      ageBonusPoints,
  };
}

export function calculateDistrictQualificationPoints(input: {
  rank: number;
  teamCount: number;
  alpha?: number;
}): number {
  const rank = assertPositiveInteger(input.rank, "rank");
  const teamCount = assertPositiveInteger(input.teamCount, "teamCount");
  const alpha = input.alpha ?? DISTRICT_QUALIFICATION_ALPHA;

  if (rank > teamCount) {
    throw new RangeError("rank cannot be greater than teamCount.");
  }

  if (!Number.isFinite(alpha) || alpha <= 1) {
    throw new RangeError("alpha must be a finite number greater than 1.");
  }

  const distributionPosition = (teamCount - 2 * rank + 2) / (alpha * teamCount);
  const normalizedScore =
    (inverseErrorFunction(distributionPosition) / inverseErrorFunction(1 / alpha)) *
    10;

  return Math.min(22, Math.ceil(normalizedScore + 12));
}

export function inverseErrorFunction(x: number): number {
  if (Number.isNaN(x) || x < -1 || x > 1) {
    throw new RangeError("x must be in the closed interval [-1, 1].");
  }

  if (x === -1) {
    return Number.NEGATIVE_INFINITY;
  }

  if (x === 1) {
    return Number.POSITIVE_INFINITY;
  }

  if (x === 0) {
    return 0;
  }

  const approximationConstant = 0.147;
  const sign = Math.sign(x);
  const logTerm = Math.log(1 - x * x);
  const firstTerm = 2 / (Math.PI * approximationConstant) + logTerm / 2;
  const initial =
    sign *
    Math.sqrt(
      Math.sqrt(firstTerm * firstTerm - logTerm / approximationConstant) -
        firstTerm,
    );

  return refineInverseErrorFunction(x, initial);
}

export function calculateAllianceSelectionPoints(
  result: AllianceSelectionResult,
): number {
  if (result.kind === "none") {
    return 0;
  }

  if (result.kind === "captain") {
    const allianceNumber = assertPositiveInteger(
      result.allianceNumber,
      "allianceNumber",
    );

    return Math.max(0, 17 - allianceNumber);
  }

  const draftOrderAcceptanceNumber = assertPositiveInteger(
    result.draftOrderAcceptanceNumber,
    "draftOrderAcceptanceNumber",
  );

  return Math.max(0, 17 - draftOrderAcceptanceNumber);
}

export function calculateDistrictPlayoffPoints(
  input: DistrictPlayoffInput,
): number {
  const beta = DISTRICT_PLAYOFF_BETA_BY_FINISH[input.finish];

  if (beta === 0) {
    return 0;
  }

  const deMatchesWonByAlliance = input.deMatchesWonByAlliance ?? 1;
  const deMatchesWonPlayedByTeam = input.deMatchesWonPlayedByTeam ?? deMatchesWonByAlliance;
  const finalsMatchesWonPlayedByTeam = input.finalsMatchesWonPlayedByTeam ?? 0;

  assertNonNegativeInteger(deMatchesWonByAlliance, "deMatchesWonByAlliance");
  assertNonNegativeInteger(deMatchesWonPlayedByTeam, "deMatchesWonPlayedByTeam");
  assertNonNegativeInteger(
    finalsMatchesWonPlayedByTeam,
    "finalsMatchesWonPlayedByTeam",
  );

  if (deMatchesWonByAlliance === 0) {
    throw new RangeError("deMatchesWonByAlliance must be greater than 0.");
  }

  if (deMatchesWonPlayedByTeam > deMatchesWonByAlliance) {
    throw new RangeError(
      "deMatchesWonPlayedByTeam cannot exceed deMatchesWonByAlliance.",
    );
  }

  const dePoints = Math.ceil(
    beta * (deMatchesWonPlayedByTeam / deMatchesWonByAlliance),
  );
  const finalsPoints = Math.min(10, finalsMatchesWonPlayedByTeam * 5);

  return dePoints + finalsPoints;
}

export function calculateDistrictAwardPoints(
  awards: readonly DistrictAwardKind[],
): number {
  return awards.reduce((total, award) => total + DISTRICT_AWARD_POINTS[award], 0);
}

export function calculateRookieSecondYearBonus(
  input: DistrictTeamAgeBonusInput,
): number {
  const seasonYear = assertPositiveInteger(input.seasonYear, "seasonYear");
  const rookieYear = assertPositiveInteger(input.rookieYear, "rookieYear");

  if (rookieYear === seasonYear) {
    return 10;
  }

  if (rookieYear === seasonYear - 1) {
    return 5;
  }

  return 0;
}

export function calculateAverageMatchScore(
  scores: readonly (number | MatchScore)[],
): number {
  if (scores.length === 0) {
    return 0;
  }

  const total = scores.reduce<number>((sum, score) => {
    const value = typeof score === "number" ? score : score.score;

    if (!Number.isFinite(value)) {
      throw new RangeError("match scores must be finite numbers.");
    }

    return sum + value;
  }, 0);

  return total / scores.length;
}

export function aggregateOprTiebreakers(
  contributions: readonly OprEventContribution[],
): OprTiebreakerAggregate {
  if (contributions.length === 0) {
    return {
      averageOpr: 0,
      weightedAverageOpr: 0,
      bestOpr: 0,
      eventCount: 0,
      totalMatches: 0,
    };
  }

  let totalOpr = 0;
  let weightedTotalOpr = 0;
  let totalMatches = 0;
  let bestOpr = Number.NEGATIVE_INFINITY;

  for (const contribution of contributions) {
    if (!Number.isFinite(contribution.opr)) {
      throw new RangeError("opr values must be finite numbers.");
    }

    const matchesPlayed = contribution.matchesPlayed ?? 1;
    assertNonNegativeInteger(matchesPlayed, "matchesPlayed");

    totalOpr += contribution.opr;
    weightedTotalOpr += contribution.opr * matchesPlayed;
    totalMatches += matchesPlayed;
    bestOpr = Math.max(bestOpr, contribution.opr);
  }

  return {
    averageOpr: totalOpr / contributions.length,
    weightedAverageOpr: totalMatches === 0 ? 0 : weightedTotalOpr / totalMatches,
    bestOpr,
    eventCount: contributions.length,
    totalMatches,
  };
}

function refineInverseErrorFunction(target: number, estimate: number): number {
  let refined = estimate;

  for (let iteration = 0; iteration < 2; iteration += 1) {
    refined -=
      (errorFunction(refined) - target) /
      ((2 / Math.sqrt(Math.PI)) * Math.exp(-refined * refined));
  }

  return refined;
}

function errorFunction(x: number): number {
  const sign = Math.sign(x);
  const absX = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * absX);
  const y =
    1 -
    (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t -
      0.284496736) *
      t +
      0.254829592) *
      t *
      Math.exp(-absX * absX));

  return sign * y;
}

function assertPositiveInteger(value: number, name: string): number {
  if (!Number.isInteger(value) || value <= 0) {
    throw new RangeError(`${name} must be a positive integer.`);
  }

  return value;
}

function assertNonNegativeInteger(value: number, name: string): number {
  if (!Number.isInteger(value) || value < 0) {
    throw new RangeError(`${name} must be a non-negative integer.`);
  }

  return value;
}
