import {
  ArrowRightIcon,
  CalendarDaysIcon,
  EyeIcon,
  ListChecksIcon,
  ShieldCheckIcon,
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

const homeFeatures = [
  {
    title: "League setup",
    description:
      "Create leagues around events, invite managers, and keep scoring rules close to the draft.",
    icon: UsersIcon,
  },
  {
    title: "Live draft flow",
    description:
      "Reserve a focused draft room for pick order, team queues, pick history, and spectator visibility.",
    icon: ListChecksIcon,
  },
  {
    title: "Spectator mode",
    description:
      "Give classrooms, pits, and watch parties a read-only board that can sit on a shared display.",
    icon: EyeIcon,
  },
  {
    title: "Admin controls",
    description:
      "Expose organizer tools for league status, draft locks, and event stewardship without data wiring here.",
    icon: ShieldCheckIcon,
  },
];

export function HomePage() {
  return (
    <div className="space-y-10">
      <PageHeader
        eyebrow="FRC Fantasy Drafting"
        title="Draft robots, follow events, and run leagues in one focused workspace."
        description="This frontend shell maps the public, league, draft, rules, spectator, and admin surfaces for the platform. Data hooks can be attached later without reshaping the route experience."
        icon={TrophyIcon}
        actions={
          <>
            <Button render={<Link to="/drafts" />}>
              Browse drafts
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
            <Button variant="outline" render={<Link to="/demo" />}>
              Demo board
            </Button>
          </>
        }
      />

      <div className="grid gap-3 md:grid-cols-3">
        <MetricTile
          label="Season"
          value="2026"
          detail="Placeholder event cycle"
          icon={CalendarDaysIcon}
        />
        <MetricTile
          label="Draft modes"
          value="Live + async"
          detail="Room shells prepared"
          icon={ListChecksIcon}
        />
        <MetricTile
          label="Access"
          value="Public, league, admin"
          detail="Route surfaces separated"
          icon={ShieldCheckIcon}
        />
      </div>

      <Panel
        title="Product surface"
        description="Static placeholders for the workflows the spec calls out."
      >
        <PlaceholderList items={homeFeatures} />
      </Panel>
    </div>
  );
}
