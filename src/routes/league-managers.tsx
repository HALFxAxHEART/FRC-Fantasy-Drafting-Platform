import { UsersIcon } from "lucide-react";

import { Panel } from "@/components/app/route-shell";
import { useDemoAdminStore } from "@/stores/use-demo-admin-store";

export function LeagueManagersPage() {
  const managers = useDemoAdminStore((state) => state.managers);
  const teams = useDemoAdminStore((state) => state.teams);

  return (
    <Panel title="Managers" description="Roster ownership for the Michigan demo league.">
      <div className="grid gap-3 md:grid-cols-2">
        {managers.map((manager) => {
          const roster = teams.filter((team) => team.managerId === manager.id);

          return (
            <div key={manager.id} className="rounded-lg border bg-card p-4">
              <UsersIcon className="mb-3 size-5 text-muted-foreground" />
              <h3 className="font-semibold">{manager.name}</h3>
              <p className="text-sm text-muted-foreground">
                {manager.owner} · {manager.record} · {manager.points} points
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {roster.map((team) => (
                  <span key={team.key} className="rounded-md bg-muted px-2 py-1 text-xs">
                    {team.number} {team.nickname}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}
