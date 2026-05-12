import {
  CalendarClockIcon,
  ClipboardListIcon,
  FilterIcon,
  PlusIcon,
  SearchIcon,
  TrophyIcon,
  UsersIcon,
} from "lucide-react";
import { Link } from "react-router";

import {
  MetricTile,
  PageHeader,
  Panel,
} from "@/components/app/route-shell";
import { Button } from "@/components/ui/button";
import { useDemoAdminStore } from "@/stores/use-demo-admin-store";

const draftListSections = [
  {
    title: "Active drafts",
    description:
      "List rows for leagues currently drafting, including pick clock, current manager, and access state.",
    icon: ClipboardListIcon,
  },
  {
    title: "Upcoming drafts",
    description:
      "Scheduled draft cards for event leagues with participant and organizer status.",
    icon: CalendarClockIcon,
  },
  {
    title: "Filters",
    description:
      "Controls for season, event, league visibility, draft format, and manager participation.",
    icon: FilterIcon,
  },
  {
    title: "Search",
    description:
      "Name and event search for finding public leagues or returning to private ones.",
    icon: SearchIcon,
  },
];

export function DraftsPage() {
  const settings = useDemoAdminStore((state) => state.settings);
  const managers = useDemoAdminStore((state) => state.managers);
  const teams = useDemoAdminStore((state) => state.teams);

  return (
    <div className="space-y-10">
      <PageHeader
        eyebrow="All drafts"
        title="Find leagues, active drafts, and event rooms."
        description="The temporary directory is seeded with a Michigan event demo so navigation works before live Convex league creation is enabled."
        icon={TrophyIcon}
        actions={
          <>
            <Button variant="outline" render={<Link to="/demo" />}>
              Spectator demo
            </Button>
            <Button>
              <PlusIcon data-icon="inline-start" />
              New league
            </Button>
          </>
        }
      />

      <div className="grid gap-3 md:grid-cols-3">
        <MetricTile
          label="Open leagues"
          value="1"
          detail={settings.eventKey}
          icon={UsersIcon}
        />
        <MetricTile
          label="Drafting now"
          value="1"
          detail={settings.draftStatus}
          icon={ClipboardListIcon}
        />
        <MetricTile
          label="Upcoming"
          value={String(teams.length)}
          detail="Teams loaded"
          icon={CalendarClockIcon}
        />
      </div>

      <Panel
        title="Draft directory"
        description="A usable temporary league card for the Michigan demo."
      >
        <div className="rounded-lg border bg-card p-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                {settings.eventKey}
              </p>
              <h2 className="text-xl font-semibold">{settings.eventName}</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {managers.length} managers, {teams.length} drafted teams,
                {settings.draftStatus.toLowerCase()} snake draft, district scoring.
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" render={<Link to="/demo" />}>
                Spectate
              </Button>
              <Button render={<Link to="/leagues/fim-kettering-demo" />}>
                Open league
              </Button>
            </div>
          </div>
        </div>
      </Panel>

      <Panel title="Directory tools" description="Search and filter surfaces for the demo directory.">
        <div className="grid gap-3 md:grid-cols-2">
          {draftListSections.map((section) => (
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
