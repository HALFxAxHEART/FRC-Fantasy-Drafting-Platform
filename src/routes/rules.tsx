import {
  BadgeCheckIcon,
  ClipboardCheckIcon,
  LockKeyholeIcon,
  ScaleIcon,
  ShieldCheckIcon,
  TrophyIcon,
} from "lucide-react";

import {
  MetricTile,
  PageHeader,
  Panel,
  PlaceholderList,
} from "@/components/app/route-shell";

const ruleSections = [
  {
    title: "Roster construction",
    description: "Shell for roster size, eligible teams, replacement windows, and drop rules.",
    icon: ClipboardCheckIcon,
  },
  {
    title: "Scoring model",
    description: "Reserved space for event results, awards, ranking points, and custom scoring.",
    icon: TrophyIcon,
  },
  {
    title: "Draft order",
    description: "Snake, linear, randomized, and commissioner-edited order descriptions can live here.",
    icon: ScaleIcon,
  },
  {
    title: "Locks and disputes",
    description: "Organizer policy area for late picks, missed turns, and rule clarifications.",
    icon: LockKeyholeIcon,
  },
];

export function RulesPage() {
  return (
    <div className="space-y-10">
      <PageHeader
        eyebrow="Rules"
        title="League rules and scoring reference"
        description="This route shell gives every league a durable rules destination before actual rule configuration is connected."
        icon={ShieldCheckIcon}
      />

      <div className="grid gap-3 md:grid-cols-3">
        <MetricTile
          label="Draft type"
          value="Snake"
          detail="Static rule placeholder"
          icon={ScaleIcon}
        />
        <MetricTile
          label="Roster size"
          value="6 teams"
          detail="Placeholder limit"
          icon={ClipboardCheckIcon}
        />
        <MetricTile
          label="Scoring status"
          value="Unpublished"
          detail="Awaiting admin setup"
          icon={BadgeCheckIcon}
        />
      </div>

      <Panel
        title="Rule sections"
        description="Content shells for league-specific rules and scoring logic."
      >
        <PlaceholderList items={ruleSections} />
      </Panel>
    </div>
  );
}
