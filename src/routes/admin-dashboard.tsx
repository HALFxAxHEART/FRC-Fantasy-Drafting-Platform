import {
  AlertTriangleIcon,
  CalendarClockIcon,
  DatabaseIcon,
  GaugeIcon,
  ShieldCheckIcon,
  SlidersHorizontalIcon,
  UsersRoundIcon,
} from "lucide-react";

import {
  MetricTile,
  PageHeader,
  Panel,
  PlaceholderList,
} from "@/components/app/route-shell";
import { Button } from "@/components/ui/button";

const adminSections = [
  {
    title: "League moderation",
    description: "Review league visibility, draft readiness, manager access, and status transitions.",
    icon: ShieldCheckIcon,
  },
  {
    title: "Event operations",
    description: "Placeholder controls for event calendars, eligible teams, and scoring windows.",
    icon: CalendarClockIcon,
  },
  {
    title: "Data health",
    description: "Admin-only observability area for imports, sync status, and data quality flags.",
    icon: DatabaseIcon,
  },
  {
    title: "Platform settings",
    description: "Reserved surface for season configuration and global drafting constraints.",
    icon: SlidersHorizontalIcon,
  },
];

export function AdminDashboardPage() {
  return (
    <div className="space-y-10">
      <PageHeader
        eyebrow="Admin"
        title="Organizer dashboard"
        description="A static admin shell for league stewardship, event operations, and platform health. No privileged actions are wired here yet."
        icon={GaugeIcon}
        actions={
          <>
            <Button variant="outline">Export snapshot</Button>
            <Button>Review queue</Button>
          </>
        }
      />

      <div className="grid gap-3 md:grid-cols-4">
        <MetricTile
          label="Pending leagues"
          value="5"
          detail="Placeholder review count"
          icon={ShieldCheckIcon}
        />
        <MetricTile
          label="Managers"
          value="146"
          detail="Static platform total"
          icon={UsersRoundIcon}
        />
        <MetricTile
          label="Imports"
          value="Queued"
          detail="Data health shell"
          icon={DatabaseIcon}
        />
        <MetricTile
          label="Alerts"
          value="2"
          detail="Demo moderation flags"
          icon={AlertTriangleIcon}
        />
      </div>

      <Panel
        title="Admin work areas"
        description="Future privileged tools are represented as inert placeholders."
      >
        <PlaceholderList items={adminSections} />
      </Panel>
    </div>
  );
}
