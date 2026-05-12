import {
  AlertTriangleIcon,
  CalendarClockIcon,
  DatabaseIcon,
  GaugeIcon,
  ShieldCheckIcon,
  SlidersHorizontalIcon,
  UsersRoundIcon,
} from "lucide-react";
import { Link } from "react-router";

import { CatalogSyncCard } from "@/components/app/catalog-sync-card";
import { DemoSettingsForm } from "@/components/app/demo-settings-form";
import {
  MetricTile,
  PageHeader,
  Panel,
} from "@/components/app/route-shell";
import { Button } from "@/components/ui/button";
import { useDemoAdminStore } from "@/stores/use-demo-admin-store";

export function AdminDashboardPage() {
  const currentRole = useDemoAdminStore((state) => state.currentRole);
  const settings = useDemoAdminStore((state) => state.settings);
  const managers = useDemoAdminStore((state) => state.managers);
  const teams = useDemoAdminStore((state) => state.teams);
  const activity = useDemoAdminStore((state) => state.activity);

  if (currentRole !== "system_admin") {
    return (
      <div className="space-y-8">
        <PageHeader
          eyebrow="Admin"
          title="System administrator access required."
          description="Only system administrators can open the global admin dashboard. Draft commissioners can edit their own league from the league Settings tab."
          icon={ShieldCheckIcon}
          actions={
            <Button render={<Link to="/login" />}>
              Change demo role
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <PageHeader
        eyebrow="Admin"
        title="Organizer dashboard"
        description="Manage the demo draft, review league health, and jump directly into the draft room. These controls use local demo state until Convex mutations are connected."
        icon={GaugeIcon}
        actions={
          <>
            <Button variant="outline" render={<Link to="/leagues/fim-kettering-demo" />}>
              Open league
            </Button>
            <Button render={<Link to="/leagues/fim-kettering-demo/draft" />}>
              Open draft room
            </Button>
          </>
        }
      />

      <div className="grid gap-3 md:grid-cols-4">
        <MetricTile
          label="Pending leagues"
          value="1"
          detail={settings.eventKey}
          icon={ShieldCheckIcon}
        />
        <MetricTile
          label="Managers"
          value={String(managers.length)}
          detail="Demo league"
          icon={UsersRoundIcon}
        />
        <MetricTile
          label="Imports"
          value="Healthy"
          detail="TBA_API configured name"
          icon={DatabaseIcon}
        />
        <MetricTile
          label="Alerts"
          value={String(teams.filter((team) => team.tradeBlock).length)}
          detail="Teams on block"
          icon={AlertTriangleIcon}
        />
      </div>

      <Panel
        title="Demo draft settings"
        description="Edit the active Michigan demo. Changes apply immediately to league and draft pages."
      >
        <DemoSettingsForm />
      </Panel>

      <Panel title="Draft operations" description="Administrative views into the current demo draft.">
        <div className="grid gap-3 lg:grid-cols-3">
          <div className="rounded-lg border bg-card p-4">
            <SlidersHorizontalIcon className="mb-3 size-5 text-muted-foreground" />
            <h3 className="font-semibold">Trade window</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {settings.tradeWindowOpen ? "Open for manager trades." : "Closed for scoring lock."}
            </p>
          </div>
          <div className="rounded-lg border bg-card p-4">
            <CalendarClockIcon className="mb-3 size-5 text-muted-foreground" />
            <h3 className="font-semibold">Draft clock</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Current pick {settings.currentPick} with {settings.pickClock} remaining.
            </p>
          </div>
          <div className="rounded-lg border bg-card p-4">
            <DatabaseIcon className="mb-3 size-5 text-muted-foreground" />
            <h3 className="font-semibold">Activity feed</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {activity.length} admin, draft, and trade events tracked in demo state.
            </p>
          </div>
          <CatalogSyncCard />
        </div>
      </Panel>
    </div>
  );
}
