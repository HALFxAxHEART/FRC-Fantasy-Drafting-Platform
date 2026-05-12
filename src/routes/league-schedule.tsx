import { CalendarDaysIcon } from "lucide-react";

import { Panel } from "@/components/app/route-shell";
import { useDemoAdminStore } from "@/stores/use-demo-admin-store";

const schedule = [
  ["Monday 8:00 AM", "Trade window opens"],
  ["Wednesday 11:59 PM", "Trade window closes and pending trades expire"],
  ["Friday morning", "Qualification scoring watch begins"],
  ["Sunday evening", "Event scoring and awards finalize"],
];

export function LeagueSchedulePage() {
  const settings = useDemoAdminStore((state) => state.settings);

  return (
    <Panel
      title="Schedule"
      description={`${settings.eventName} · ${settings.dateRange}`}
    >
      <div className="grid gap-3 md:grid-cols-2">
        {schedule.map(([time, label]) => (
          <div key={time} className="rounded-lg border bg-card p-4">
            <CalendarDaysIcon className="mb-3 size-5 text-muted-foreground" />
            <h3 className="font-medium">{time}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{label}</p>
          </div>
        ))}
      </div>
    </Panel>
  );
}
