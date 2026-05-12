import { create } from "zustand";
import { persist } from "zustand/middleware";

import {
  demoActivity,
  demoDraftPicks,
  demoManagers,
  demoTeams,
  michiganDemoEvent,
} from "@/data/michigan-demo";

export type DemoDraftStatus = "Scheduled" | "Live" | "Paused" | "Complete";
export type DemoUserRole = "system_admin" | "commissioner" | "manager";

export type DemoLeagueSettings = {
  leagueName: string;
  eventName: string;
  eventKey: string;
  location: string;
  dateRange: string;
  draftStatus: DemoDraftStatus;
  currentPick: string;
  pickClock: string;
  tradeWindowOpen: boolean;
  tvModeEnabled: boolean;
  starterSlots: number;
  benchSlots: number;
};

type DemoAdminState = {
  settings: DemoLeagueSettings;
  managers: typeof demoManagers;
  teams: typeof demoTeams;
  draftPicks: typeof demoDraftPicks;
  activity: string[];
  currentRole: DemoUserRole;
  updateSettings: (settings: Partial<DemoLeagueSettings>) => void;
  setCurrentRole: (role: DemoUserRole) => void;
  toggleTradeBlock: (teamKey: string) => void;
  assignTeam: (teamKey: string, managerId: string) => void;
  addActivity: (message: string) => void;
  resetDemo: () => void;
};

const initialSettings: DemoLeagueSettings = {
  leagueName: "FIM Kettering Demo League",
  eventName: michiganDemoEvent.name,
  eventKey: michiganDemoEvent.eventKey,
  location: michiganDemoEvent.location,
  dateRange: michiganDemoEvent.dateRange,
  draftStatus: "Live",
  currentPick: "3.01",
  pickClock: "01:30",
  tradeWindowOpen: true,
  tvModeEnabled: true,
  starterSlots: 1,
  benchSlots: 1,
};

export const useDemoAdminStore = create<DemoAdminState>()(
  persist(
    (set) => ({
      settings: initialSettings,
      managers: demoManagers,
      teams: demoTeams,
      draftPicks: demoDraftPicks,
      activity: demoActivity,
      currentRole: "system_admin",
      updateSettings: (settings) =>
        set((state) => ({
          settings: {
            ...state.settings,
            ...settings,
          },
        })),
      setCurrentRole: (currentRole) => set({ currentRole }),
      toggleTradeBlock: (teamKey) =>
        set((state) => ({
          teams: state.teams.map((team) =>
            team.key === teamKey ? { ...team, tradeBlock: !team.tradeBlock } : team,
          ),
        })),
      assignTeam: (teamKey, managerId) =>
        set((state) => ({
          teams: state.teams.map((team) =>
            team.key === teamKey ? { ...team, managerId } : team,
          ),
        })),
      addActivity: (message) =>
        set((state) => ({
          activity: [message, ...state.activity],
        })),
      resetDemo: () =>
        set({
          settings: initialSettings,
          managers: demoManagers,
          teams: demoTeams,
          draftPicks: demoDraftPicks,
          activity: demoActivity,
          currentRole: "system_admin",
        }),
    }),
    {
      name: "frc-fantasy-demo-state",
    },
  ),
);
