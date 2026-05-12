import { SettingsIcon } from "lucide-react";

import { DemoSettingsForm } from "@/components/app/demo-settings-form";
import { PageHeader, Panel } from "@/components/app/route-shell";
import { Button } from "@/components/ui/button";
import { useDemoAdminStore } from "@/stores/use-demo-admin-store";
import { Link } from "react-router";

export function LeagueSettingsPage() {
  const currentRole = useDemoAdminStore((state) => state.currentRole);
  const canEdit = currentRole === "system_admin" || currentRole === "commissioner";

  if (!canEdit) {
    return (
      <PageHeader
        eyebrow="Settings"
        title="Draft commissioner access required."
        description="Only the league creator or a system administrator can edit draft settings."
        icon={SettingsIcon}
        actions={
          <Button render={<Link to="/login" />}>
            Change demo role
          </Button>
        }
      />
    );
  }

  return (
    <Panel
      title="Draft and league settings"
      description="Commissioner controls for the demo league. Changes update the draft room and league pages during this session."
    >
      <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
        <SettingsIcon className="size-4" />
        Demo commissioner mode
      </div>
      <DemoSettingsForm />
    </Panel>
  );
}
