import { BarChart3Icon } from "lucide-react";

import { Panel } from "@/components/app/route-shell";
import { useDemoAdminStore } from "@/stores/use-demo-admin-store";

export function LeagueStandingsPage() {
  const managers = useDemoAdminStore((state) => state.managers);

  return (
    <Panel title="Standings" description="Live demo standings sorted by fantasy points.">
      <div className="overflow-hidden rounded-lg border">
        <div className="grid grid-cols-[64px_1fr_90px_90px] gap-3 bg-muted px-4 py-3 text-sm font-medium">
          <span>Rank</span>
          <span>Manager</span>
          <span>Record</span>
          <span>Points</span>
        </div>
        {[...managers]
          .sort((a, b) => b.points - a.points)
          .map((manager, index) => (
            <div
              key={manager.id}
              className="grid grid-cols-[64px_1fr_90px_90px] gap-3 border-t px-4 py-3 text-sm"
            >
              <span className="flex items-center gap-2">
                <BarChart3Icon className="size-4 text-muted-foreground" />
                {index + 1}
              </span>
              <span>
                <span className="font-medium">{manager.name}</span>
                <span className="ml-2 text-muted-foreground">{manager.owner}</span>
              </span>
              <span>{manager.record}</span>
              <span>{manager.points}</span>
            </div>
          ))}
      </div>
    </Panel>
  );
}
