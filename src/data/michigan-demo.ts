export const michiganDemoEvent = {
  seasonYear: 2025,
  eventKey: "2025miket",
  name: "FIM District Kettering University Event #1",
  shortName: "Kettering #1",
  districtKey: "2025fim",
  location: "Flint, Michigan",
  dateRange: "February 28 - March 2, 2025",
};

export const demoManagers = [
  {
    id: "red-alliance",
    name: "Red Alliance Capital",
    owner: "Maya",
    record: "3-1",
    points: 246,
  },
  {
    id: "blue-banners",
    name: "Blue Banners",
    owner: "Chris",
    record: "2-2",
    points: 232,
  },
  {
    id: "auto-quest",
    name: "Auto Quest",
    owner: "Jules",
    record: "2-2",
    points: 218,
  },
  {
    id: "coopertition-club",
    name: "Coopertition Club",
    owner: "Sam",
    record: "1-3",
    points: 205,
  },
];

export const demoTeams = [
  {
    key: "frc67",
    number: 67,
    nickname: "The HOT Team",
    location: "Milford, MI",
    managerId: "red-alliance",
    rosterSlot: "Starter",
    projectedPoints: 74,
    averageMatchScore: 112.4,
    opr: 38.2,
    tradeBlock: false,
  },
  {
    key: "frc33",
    number: 33,
    nickname: "Killer Bees",
    location: "Auburn Hills, MI",
    managerId: "blue-banners",
    rosterSlot: "Starter",
    projectedPoints: 69,
    averageMatchScore: 109.8,
    opr: 35.7,
    tradeBlock: true,
  },
  {
    key: "frc2767",
    number: 2767,
    nickname: "Stryke Force",
    location: "Kalamazoo, MI",
    managerId: "auto-quest",
    rosterSlot: "Starter",
    projectedPoints: 72,
    averageMatchScore: 111.1,
    opr: 37.5,
    tradeBlock: false,
  },
  {
    key: "frc27",
    number: 27,
    nickname: "Team RUSH",
    location: "Clarkston, MI",
    managerId: "coopertition-club",
    rosterSlot: "Starter",
    projectedPoints: 66,
    averageMatchScore: 106.9,
    opr: 34.3,
    tradeBlock: false,
  },
  {
    key: "frc3538",
    number: 3538,
    nickname: "RoboJackets",
    location: "Auburn Hills, MI",
    managerId: "red-alliance",
    rosterSlot: "Bench",
    projectedPoints: 51,
    averageMatchScore: 98.2,
    opr: 24.4,
    tradeBlock: true,
  },
  {
    key: "frc1718",
    number: 1718,
    nickname: "The Fighting Pi",
    location: "Armada, MI",
    managerId: "blue-banners",
    rosterSlot: "Bench",
    projectedPoints: 48,
    averageMatchScore: 95.5,
    opr: 22.8,
    tradeBlock: false,
  },
  {
    key: "frc2054",
    number: 2054,
    nickname: "Tech Vikes",
    location: "Hopkins, MI",
    managerId: "auto-quest",
    rosterSlot: "Bench",
    projectedPoints: 46,
    averageMatchScore: 94.7,
    opr: 21.9,
    tradeBlock: false,
  },
  {
    key: "frc862",
    number: 862,
    nickname: "Lightning Robotics",
    location: "Canton, MI",
    managerId: "coopertition-club",
    rosterSlot: "Bench",
    projectedPoints: 43,
    averageMatchScore: 91.3,
    opr: 19.6,
    tradeBlock: true,
  },
];

export const demoDraftPicks = [
  { pick: "1.01", managerId: "red-alliance", teamKey: "frc67" },
  { pick: "1.02", managerId: "blue-banners", teamKey: "frc33" },
  { pick: "1.03", managerId: "auto-quest", teamKey: "frc2767" },
  { pick: "1.04", managerId: "coopertition-club", teamKey: "frc27" },
  { pick: "2.01", managerId: "coopertition-club", teamKey: "frc862" },
  { pick: "2.02", managerId: "auto-quest", teamKey: "frc2054" },
  { pick: "2.03", managerId: "blue-banners", teamKey: "frc1718" },
  { pick: "2.04", managerId: "red-alliance", teamKey: "frc3538" },
];

export const demoActivity = [
  "Red Alliance Capital drafted 67 The HOT Team.",
  "Blue Banners placed 33 Killer Bees on the trade block.",
  "Auto Quest offered a 2025 second-round pick for 3538 RoboJackets.",
  "Commissioner opened TV mode for the Kettering demo draft.",
];

export function getDemoManager(managerId: string) {
  return demoManagers.find((manager) => manager.id === managerId);
}

export function getDemoTeam(teamKey: string) {
  return demoTeams.find((team) => team.key === teamKey);
}
