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
  PlaceholderList,
} from "@/components/app/route-shell";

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
  return (
    <div className="space-y-8">
      <div className="grid gap-3 md:grid-cols-3">
        <MetricTile
          label="Managers"
          value="8"
          detail="Placeholder participants"
          icon={UsersIcon}
        />
        <MetricTile
          label="Roster slots"
          value="6"
          detail="Per manager shell"
          icon={ClipboardListIcon}
        />
        <MetricTile
          label="Scoring"
          value="Event points"
          detail="Rules page owns details"
          icon={BarChart3Icon}
        />
      </div>

      <Panel
        title="League overview"
        description="Static league areas for dashboard data once routes are integrated."
      >
        <PlaceholderList items={overviewSections} />
      </Panel>
    </div>
  );
}
