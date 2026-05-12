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
} from "@/components/app/route-shell";
import { useDemoAdminStore } from "@/stores/use-demo-admin-store";

const ruleSections = [
  {
    title: "Roster construction",
    description: "Shell for roster size, eligible teams, replacement windows, and drop rules.",
    icon: ClipboardCheckIcon,
  },
  {
    title: "Scoring model",
    description: "Event results, awards, ranking points, and custom scoring.",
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
  const settings = useDemoAdminStore((state) => state.settings);

  return (
    <div className="space-y-10">
      <PageHeader
        eyebrow="Rules"
        title="FIM Kettering demo rules"
        description={`Commissioner constitution for ${settings.eventName}. These values mirror the intended product rules and respond to demo settings.`}
        icon={ShieldCheckIcon}
      />

      <div className="grid gap-3 md:grid-cols-3">
        <MetricTile
          label="Draft type"
          value="Snake"
          detail="Commissioner setting"
          icon={ScaleIcon}
        />
        <MetricTile
          label="Roster size"
          value={`${settings.starterSlots + settings.benchSlots} teams`}
          detail={`${settings.starterSlots} starter, ${settings.benchSlots} bench`}
          icon={ClipboardCheckIcon}
        />
        <MetricTile
          label="Scoring status"
          value={settings.tradeWindowOpen ? "Trades open" : "Trades closed"}
          detail={settings.draftStatus}
          icon={BadgeCheckIcon}
        />
      </div>

      <Panel
        title="Rule sections"
        description="Concrete temporary rules for the Michigan demo."
      >
        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-lg border bg-card p-4">
            <h3 className="font-semibold">Scoring</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Qualification rank, alliance selection, playoff advancement,
              awards, rookie bonuses, average match score, and OPR are modeled
              from the product spec.
            </p>
          </div>
          <div className="rounded-lg border bg-card p-4">
            <h3 className="font-semibold">Trade window</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Trades open Monday at 8:00 AM and close Wednesday at 11:59 PM.
              Closed-window trades are rejected server-side.
            </p>
          </div>
          <div className="rounded-lg border bg-card p-4">
            <h3 className="font-semibold">Draft</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Four managers draft in snake order from the Michigan event pool.
              Commissioner controls update the demo draft state immediately.
            </p>
          </div>
          <div className="rounded-lg border bg-card p-4">
            <h3 className="font-semibold">Roster enforcement</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Lazy enforcement will permit uneven trades, then lock invalid
              rosters from lineup edits and new trades until corrected.
            </p>
          </div>
        </div>
      </Panel>

      <Panel title="Constitution sections" description="The league rulebook is organized into these enforceable areas.">
        <div className="grid gap-3 md:grid-cols-2">
          {ruleSections.map((section) => (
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
