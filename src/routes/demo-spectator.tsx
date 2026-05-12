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
  PlaceholderList,
} from "@/components/app/route-shell";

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
  return (
    <div className="space-y-10">
      <PageHeader
        eyebrow="Spectator demo"
        title="A public board for watching a draft unfold."
        description="This placeholder keeps the spectator experience independent from manager tools. It is intentionally read-only and ready for live draft state later."
        icon={EyeIcon}
      />

      <div className="grid gap-3 md:grid-cols-3">
        <MetricTile
          label="Current pick"
          value="Round 3.04"
          detail="Demo position"
          icon={TimerIcon}
        />
        <MetricTile
          label="On deck"
          value="Blue Banners"
          detail="Placeholder league manager"
          icon={RadioIcon}
        />
        <MetricTile
          label="Teams drafted"
          value="28 / 64"
          detail="Static board count"
          icon={Rows3Icon}
        />
      </div>

      <Panel
        title="Spectator zones"
        description="The eventual board can hydrate these areas with live Convex state."
      >
        <PlaceholderList items={boardLanes} />
      </Panel>
    </div>
  );
}
