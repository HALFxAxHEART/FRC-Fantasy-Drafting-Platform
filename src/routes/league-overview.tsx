import {
  ActivityIcon,
  BarChart3Icon,
  CalendarDaysIcon,
  ClipboardListIcon,
  UsersIcon,
} from "lucide-react";

import {
  MetricTile,
  Panel,
} from "@/components/app/route-shell";
import { useDemoAdminStore } from "@/stores/use-demo-admin-store";

const overviewSections = [
  {
    title: "Recent activity",
    description: "A league feed for picks, roster edits, commissioner notes, and scoring imports.",
    icon: ActivityIcon,
  },
  {
    title: "Manager summary",
    description: "Participant status, roster counts, and invite state for each fantasy manager.",
    icon: UsersIcon,
  },
  {
    title: "Event schedule",
    description: "Competition milestones that influence lock windows and scoring updates.",
    icon: CalendarDaysIcon,
  },
  {
    title: "Standings preview",
    description: "A compact leaderboard snapshot once scoring data is available.",
    icon: BarChart3Icon,
  },
];

export function LeagueOverviewPage() {
  const settings = useDemoAdminStore((state) => state.settings);
  const managers = useDemoAdminStore((state) => state.managers);
  const teams = useDemoAdminStore((state) => state.teams);
  const activity = useDemoAdminStore((state) => state.activity);

  return (
    <div className="space-y-8">
      <div className="grid gap-3 md:grid-cols-3">
        <MetricTile
          label="Managers"
          value={String(managers.length)}
          detail="Demo participants"
          icon={UsersIcon}
        />
        <MetricTile
          label="Roster slots"
          value="2"
          detail="Starter + bench demo"
          icon={ClipboardListIcon}
        />
        <MetricTile
          label="Scoring"
          value="District"
          detail={settings.eventKey}
          icon={BarChart3Icon}
        />
      </div>

      <Panel
        title={settings.eventName}
        description={`${settings.location} · ${settings.dateRange}`}
      >
        <div className="grid gap-3 md:grid-cols-2">
          {managers.map((manager) => {
            const roster = teams.filter((team) => team.managerId === manager.id);

            return (
              <div key={manager.id} className="rounded-lg border bg-card p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-semibold">{manager.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {manager.owner} · {manager.record}
                    </p>
                  </div>
                  <p className="text-sm font-medium">{manager.points} pts</p>
                </div>
                <div className="mt-4 space-y-2">
                  {roster.map((team) => (
                    <div
                      key={team.key}
                      className="flex items-center justify-between rounded-md bg-muted px-3 py-2 text-sm"
                    >
                      <span>
                        {team.number} {team.nickname}
                      </span>
                      <span className="text-muted-foreground">{team.rosterSlot}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </Panel>

      <Panel title="League activity" description="Temporary activity feed for the demo league.">
        <div className="space-y-2">
          {activity.map((item) => (
            <div key={item} className="rounded-lg border bg-card px-4 py-3 text-sm">
              {item}
            </div>
          ))}
        </div>
      </Panel>

      <Panel title="League dashboard modules" description="Manager, activity, schedule, and standings areas for the demo league.">
        <div className="grid gap-3 md:grid-cols-2">
          {overviewSections.map((section) => (
            <div key={section.title} className="rounded-lg border bg-card p-4">
              <section.icon className="mb-3 size-5 text-muted-foreground" />
              <h3 className="font-medium">{section.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {section.description}
              </p>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}
