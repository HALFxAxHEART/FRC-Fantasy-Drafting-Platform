import {
  ArrowRightLeftIcon,
  ClipboardListIcon,
  Clock3Icon,
  ListOrderedIcon,
  LockIcon,
  MessageSquareIcon,
  SearchIcon,
  UsersIcon,
} from "lucide-react";

import {
  MetricTile,
  PageHeader,
  Panel,
} from "@/components/app/route-shell";
import {
  getDemoManager,
  getDemoTeam,
} from "@/data/michigan-demo";
import { useDemoAdminStore } from "@/stores/use-demo-admin-store";

const roomSections = [
  {
    title: "Pick queue",
    description: "Manager-controlled queue for shortlisted FRC teams and draft notes.",
    icon: ListOrderedIcon,
  },
  {
    title: "Available teams",
    description: "Searchable team pool area ready for event team data and availability rules.",
    icon: SearchIcon,
  },
  {
    title: "Pick history",
    description: "Chronological log for selections, skips, reversals, and commissioner actions.",
    icon: ClipboardListIcon,
  },
  {
    title: "Room chat",
    description: "Manager discussion and organizer messages for the room.",
    icon: MessageSquareIcon,
  },
];

export function DraftRoomPage() {
  const settings = useDemoAdminStore((state) => state.settings);
  const managers = useDemoAdminStore((state) => state.managers);
  const teams = useDemoAdminStore((state) => state.teams);
  const draftPicks = useDemoAdminStore((state) => state.draftPicks);
  const activity = useDemoAdminStore((state) => state.activity);

  return (
    <div className="space-y-10">
      <PageHeader
        eyebrow="Draft room"
        title={`${settings.leagueName} draft room`}
        description={`${settings.eventName} · ${settings.location}. Admin settings update this room during the current session.`}
        icon={ClipboardListIcon}
      />

      <div className="grid gap-3 md:grid-cols-4">
        <MetricTile
          label="Clock"
          value={settings.pickClock}
          detail="Demo pick timer"
          icon={Clock3Icon}
        />
        <MetricTile
          label="Current manager"
          value={managers[0].name}
          detail={managers[0].owner}
          icon={UsersIcon}
        />
        <MetricTile
          label="Draft lock"
          value={settings.draftStatus}
          detail={`Pick ${settings.currentPick}`}
          icon={LockIcon}
        />
        <MetricTile
          label="Trades"
          value={settings.tradeWindowOpen ? "Open" : "Closed"}
          detail={settings.tvModeEnabled ? "TV mode on" : "TV mode off"}
          icon={ArrowRightLeftIcon}
        />
      </div>

      <Panel
        title="Draft board"
        description="Snake draft picks for the Michigan demo."
      >
        <div className="grid gap-3 lg:grid-cols-4">
          {draftPicks.map((pick) => {
            const team = teams.find((item) => item.key === pick.teamKey) ?? getDemoTeam(pick.teamKey);
            const manager = getDemoManager(pick.managerId);

            return (
              <div key={pick.pick} className="rounded-lg border bg-card p-4">
                <p className="text-xs font-medium text-muted-foreground">
                  {pick.pick} · {manager?.name}
                </p>
                <h3 className="mt-2 font-semibold">
                  {team?.number} {team?.nickname}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {team?.projectedPoints} projected points
                </p>
              </div>
            );
          })}
        </div>
      </Panel>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <Panel title="Available teams" description="Temporary free-agent pool.">
          <div className="grid gap-3 md:grid-cols-2">
            {teams.slice(4).map((team) => (
              <div key={team.key} className="rounded-lg border bg-card p-4">
                <p className="text-xs text-muted-foreground">{team.location}</p>
                <h3 className="font-semibold">
                  {team.number} {team.nickname}
                </h3>
                <p className="text-sm text-muted-foreground">
                  Avg score {team.averageMatchScore} · OPR {team.opr}
                </p>
              </div>
            ))}
          </div>
        </Panel>

        <Panel title="Room chat" description="Demo system activity.">
          <div className="space-y-2">
            {activity.map((item) => (
              <div key={item} className="rounded-lg border bg-card p-3 text-sm">
                {item}
              </div>
            ))}
          </div>
        </Panel>
      </div>

      <Panel title="Draft controls" description="Operational areas available in the room.">
        <div className="grid gap-3 md:grid-cols-2">
          {roomSections.map((section) => (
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
