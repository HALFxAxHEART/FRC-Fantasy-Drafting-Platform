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
  PlaceholderList,
} from "@/components/app/route-shell";
import { Button } from "@/components/ui/button";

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
      "Scheduled draft cards for event leagues waiting on participants or organizer launch.",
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
      "Name and event search shell for finding public leagues or returning to private ones.",
    icon: SearchIcon,
  },
];

export function DraftsPage() {
  return (
    <div className="space-y-10">
      <PageHeader
        eyebrow="All drafts"
        title="Find leagues, active drafts, and event rooms."
        description="This route is the public and signed-in entry point for draft discovery. It keeps list, filter, and create actions ready for real data."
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
          value="12"
          detail="Static discovery count"
          icon={UsersIcon}
        />
        <MetricTile
          label="Drafting now"
          value="4"
          detail="Placeholder live status"
          icon={ClipboardListIcon}
        />
        <MetricTile
          label="Upcoming"
          value="8"
          detail="Scheduled placeholders"
          icon={CalendarClockIcon}
        />
      </div>

      <Panel
        title="Draft directory shells"
        description="Static zones for the eventual searchable draft list."
      >
        <PlaceholderList items={draftListSections} />
      </Panel>
    </div>
  );
}
