import {
  ActivityIcon,
  EyeIcon,
  RadioIcon,
  Rows3Icon,
  TimerIcon,
} from "lucide-react";

import {
  MetricTile,
  PageHeader,
  Panel,
} from "@/components/app/route-shell";
import {
  getDemoManager,
  getDemoTeam,
} from "@/data/michigan-demo";
import { useDemoAdminStore } from "@/stores/use-demo-admin-store";

const boardLanes = [
  {
    title: "Pick clock",
    description: "A read-only clock area for the current draft slot and upcoming turn.",
    icon: TimerIcon,
  },
  {
    title: "Draft board",
    description: "A spectator-safe grid for selected FRC teams, alliance notes, and seed context.",
    icon: Rows3Icon,
  },
  {
    title: "Live ticker",
    description: "A compact activity stream for picks, skips, trades, and organizer notices.",
    icon: ActivityIcon,
  },
  {
    title: "Display mode",
    description: "Room for a high-contrast display variant suitable for projectors and pits.",
    icon: RadioIcon,
  },
];

export function DemoSpectatorPage() {
  const settings = useDemoAdminStore((state) => state.settings);
  const teams = useDemoAdminStore((state) => state.teams);
  const draftPicks = useDemoAdminStore((state) => state.draftPicks);
  const activity = useDemoAdminStore((state) => state.activity);

  return (
    <div className="space-y-10">
      <PageHeader
        eyebrow="Spectator demo"
        title={`${settings.leagueName} spectator board`}
        description={`${settings.location} demo draft for ${settings.dateRange}. This is read-only temporary data shaped like the live Convex board.`}
        icon={EyeIcon}
      />

      <div className="grid gap-3 md:grid-cols-3">
        <MetricTile
          label="Current pick"
          value={settings.currentPick}
          detail="Next snake turn"
          icon={TimerIcon}
        />
        <MetricTile
          label="On deck"
          value="Blue Banners"
          detail="Manager demo"
          icon={RadioIcon}
        />
        <MetricTile
          label="Teams drafted"
          value={`${draftPicks.length} / 16`}
          detail="Michigan teams"
          icon={Rows3Icon}
        />
      </div>

      <Panel
        title="Draft board"
        description="Temporary Michigan picks for testing the spectator route."
      >
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {draftPicks.map((pick) => {
            const team = teams.find((item) => item.key === pick.teamKey) ?? getDemoTeam(pick.teamKey);
            const manager = getDemoManager(pick.managerId);

            return (
              <div key={pick.pick} className="rounded-lg border bg-card p-4">
                <p className="text-xs font-medium text-muted-foreground">
                  Pick {pick.pick}
                </p>
                <h3 className="mt-2 font-semibold">
                  {team ? `${team.number} ${team.nickname}` : "Queued pick"}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {manager?.name ?? "Unassigned"}
                </p>
              </div>
            );
          })}
        </div>
      </Panel>

      <Panel title="Live ticker" description="Example league activity feed.">
        <div className="space-y-2">
          {activity.map((item) => (
            <div key={item} className="rounded-lg border bg-card px-4 py-3 text-sm">
              {item}
            </div>
          ))}
        </div>
      </Panel>

      <Panel title="Display zones" description="TV-mode sections available for public viewing.">
        <div className="grid gap-3 md:grid-cols-2">
          {boardLanes.map((lane) => (
            <div key={lane.title} className="rounded-lg border bg-card p-4">
              <lane.icon className="mb-3 size-5 text-muted-foreground" />
              <h3 className="font-medium">{lane.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{lane.description}</p>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}
