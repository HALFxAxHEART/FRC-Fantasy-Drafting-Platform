import {
  BarChart3Icon,
  CalendarDaysIcon,
  ClipboardListIcon,
  SettingsIcon,
  ShieldIcon,
  TrophyIcon,
  UsersIcon,
} from "lucide-react";
import { NavLink, Outlet, useParams } from "react-router";

import { PageHeader } from "@/components/app/route-shell";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useDemoAdminStore } from "@/stores/use-demo-admin-store";
import { cn } from "@/lib/utils";

const leagueTabs = [
  { label: "Overview", path: "", icon: TrophyIcon },
  { label: "Draft", path: "draft", icon: ClipboardListIcon },
  { label: "Standings", path: "standings", icon: BarChart3Icon },
  { label: "Managers", path: "managers", icon: UsersIcon },
  { label: "Schedule", path: "schedule", icon: CalendarDaysIcon },
  { label: "Rules", path: "rules", icon: ShieldIcon },
  { label: "Settings", path: "settings", icon: SettingsIcon },
];

export function LeagueLayout() {
  const { leagueId = "fim-kettering-demo" } = useParams();
  const settings = useDemoAdminStore((state) => state.settings);
  const currentRole = useDemoAdminStore((state) => state.currentRole);
  const canEdit = currentRole === "system_admin" || currentRole === "commissioner";
  const visibleTabs = leagueTabs.filter((tab) => tab.path !== "settings" || canEdit);

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="League workspace"
        title={settings.leagueName}
        description={`${settings.eventName} (${leagueId}) · ${settings.location} · draft ${settings.draftStatus.toLowerCase()}`}
        icon={TrophyIcon}
      />

      <Tabs defaultValue="overview" className="gap-4">
        <TabsList
          variant="line"
          className="w-full justify-start overflow-x-auto rounded-none border-b p-0"
        >
          {visibleTabs.map((tab) => (
            <TabsTrigger
              key={tab.label}
              value={tab.path || "overview"}
              render={
                <NavLink
                  to={tab.path}
                  end={tab.path === ""}
                  className={({ isActive }) =>
                    cn(
                      "min-h-9 px-3",
                      isActive && "text-foreground after:opacity-100",
                    )
                  }
                />
              }
            >
              <tab.icon data-icon="inline-start" />
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <Outlet />
    </div>
  );
}
