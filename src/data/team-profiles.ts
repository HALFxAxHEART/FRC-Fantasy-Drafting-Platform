export type TeamSeasonProfile = {
  year: number;
  events: number;
  districtPoints: number;
  epa: number;
  opr: number;
  awards: number;
  record: string;
};

export type TeamProfile = {
  key: string;
  number: number;
  nickname: string;
  location: string;
  rookieYear: number;
  summary: string;
  seasons: TeamSeasonProfile[];
};

export const teamProfiles: TeamProfile[] = [
  {
    key: "frc67",
    number: 67,
    nickname: "The HOT Team",
    location: "Milford, Michigan",
    rookieYear: 1996,
    summary: "Long-running Michigan contender with strong award and playoff upside.",
    seasons: [
      { year: 2021, events: 1, districtPoints: 46, epa: 31.4, opr: 27.8, awards: 1, record: "9-3-0" },
      { year: 2022, events: 3, districtPoints: 151, epa: 39.8, opr: 34.6, awards: 2, record: "34-12-1" },
      { year: 2023, events: 3, districtPoints: 139, epa: 37.1, opr: 32.2, awards: 1, record: "30-14-0" },
      { year: 2024, events: 3, districtPoints: 162, epa: 42.7, opr: 38.1, awards: 2, record: "38-10-0" },
      { year: 2025, events: 2, districtPoints: 118, epa: 41.2, opr: 38.2, awards: 1, record: "24-8-0" },
    ],
  },
  {
    key: "frc33",
    number: 33,
    nickname: "Killer Bees",
    location: "Auburn Hills, Michigan",
    rookieYear: 1996,
    summary: "High-ceiling fantasy asset with consistent alliance selection value.",
    seasons: [
      { year: 2021, events: 1, districtPoints: 39, epa: 28.2, opr: 24.9, awards: 0, record: "8-4-0" },
      { year: 2022, events: 3, districtPoints: 132, epa: 35.7, opr: 31.8, awards: 1, record: "29-14-0" },
      { year: 2023, events: 3, districtPoints: 145, epa: 38.9, opr: 34.1, awards: 2, record: "32-13-0" },
      { year: 2024, events: 3, districtPoints: 149, epa: 40.3, opr: 36.0, awards: 1, record: "33-11-1" },
      { year: 2025, events: 2, districtPoints: 109, epa: 39.1, opr: 35.7, awards: 1, record: "22-9-0" },
    ],
  },
  {
    key: "frc2767",
    number: 2767,
    nickname: "Stryke Force",
    location: "Kalamazoo, Michigan",
    rookieYear: 2009,
    summary: "Elite scoring profile and frequent top-end draft board target.",
    seasons: [
      { year: 2021, events: 1, districtPoints: 42, epa: 30.6, opr: 26.3, awards: 1, record: "10-3-0" },
      { year: 2022, events: 3, districtPoints: 165, epa: 43.4, opr: 39.2, awards: 2, record: "37-9-0" },
      { year: 2023, events: 3, districtPoints: 171, epa: 45.2, opr: 40.5, awards: 2, record: "39-8-0" },
      { year: 2024, events: 3, districtPoints: 158, epa: 42.9, opr: 37.7, awards: 1, record: "35-10-1" },
      { year: 2025, events: 2, districtPoints: 121, epa: 42.0, opr: 37.5, awards: 1, record: "25-7-0" },
    ],
  },
  {
    key: "frc27",
    number: 27,
    nickname: "Team RUSH",
    location: "Clarkston, Michigan",
    rookieYear: 1997,
    summary: "Reliable district point producer with strong playoff and award history.",
    seasons: [
      { year: 2021, events: 1, districtPoints: 37, epa: 25.8, opr: 23.1, awards: 1, record: "7-5-0" },
      { year: 2022, events: 3, districtPoints: 126, epa: 33.1, opr: 29.5, awards: 1, record: "28-15-0" },
      { year: 2023, events: 3, districtPoints: 134, epa: 35.6, opr: 31.2, awards: 1, record: "29-13-1" },
      { year: 2024, events: 3, districtPoints: 141, epa: 37.5, opr: 33.8, awards: 2, record: "31-12-0" },
      { year: 2025, events: 2, districtPoints: 102, epa: 36.8, opr: 34.3, awards: 1, record: "21-10-0" },
    ],
  },
];

export function findTeamProfile(query: string) {
  const normalized = query.trim().toLowerCase();

  return teamProfiles.find(
    (team) =>
      String(team.number) === normalized ||
      team.key.toLowerCase() === normalized ||
      team.nickname.toLowerCase().includes(normalized),
  );
}
