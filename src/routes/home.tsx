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
} from "@/components/app/route-shell";
import { Button } from "@/components/ui/button";
import { michiganDemoEvent } from "@/data/michigan-demo";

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
        description={`Explore a temporary ${michiganDemoEvent.shortName} league with managers, teams, a draft board, trade block, activity, and rules while Convex/TBA live data is being wired.`}
        icon={TrophyIcon}
        actions={
          <>
            <Button render={<Link to="/leagues/fim-kettering-demo" />}>
              Open demo league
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
          value={String(michiganDemoEvent.seasonYear)}
          detail={michiganDemoEvent.shortName}
          icon={CalendarDaysIcon}
        />
        <MetricTile
          label="Draft modes"
          value="Snake"
          detail="4 manager demo"
          icon={ListChecksIcon}
        />
        <MetricTile
          label="Access"
          value="Demo"
          detail="No login required"
          icon={ShieldCheckIcon}
        />
      </div>

      <Panel
        title="Product surface"
        description={`${michiganDemoEvent.name} in ${michiganDemoEvent.location}.`}
      >
        <div className="grid gap-3 md:grid-cols-2">
          {homeFeatures.map((feature) => (
            <div key={feature.title} className="rounded-lg border bg-card p-4">
              <feature.icon className="mb-3 size-5 text-muted-foreground" />
              <h3 className="font-medium">{feature.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}
