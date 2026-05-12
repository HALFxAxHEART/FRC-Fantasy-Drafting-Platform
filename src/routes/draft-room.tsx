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
  PlaceholderList,
} from "@/components/app/route-shell";

const roomSections = [
  {
    title: "Pick queue",
    description: "Manager-controlled queue shell for shortlisted FRC teams and draft notes.",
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
    description: "Reserved collaboration surface for manager discussion or organizer messages.",
    icon: MessageSquareIcon,
  },
];

export function DraftRoomPage() {
  return (
    <div className="space-y-10">
      <PageHeader
        eyebrow="Draft room"
        title="Live drafting workspace"
        description="A placeholder room for the current pick, queue management, available teams, and draft history. It performs no reads or writes yet."
        icon={ClipboardListIcon}
      />

      <div className="grid gap-3 md:grid-cols-4">
        <MetricTile
          label="Clock"
          value="01:30"
          detail="Static pick timer"
          icon={Clock3Icon}
        />
        <MetricTile
          label="Current manager"
          value="Red Alliance"
          detail="Demo turn owner"
          icon={UsersIcon}
        />
        <MetricTile
          label="Draft lock"
          value="Unlocked"
          detail="Commissioner shell"
          icon={LockIcon}
        />
        <MetricTile
          label="Trades"
          value="Enabled"
          detail="Placeholder rule flag"
          icon={ArrowRightLeftIcon}
        />
      </div>

      <Panel
        title="Room panels"
        description="Functional zones for the draft flow once live state is connected."
      >
        <PlaceholderList items={roomSections} />
      </Panel>
    </div>
  );
}
