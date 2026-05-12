import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useDemoAdminStore, type DemoDraftStatus } from "@/stores/use-demo-admin-store";

const statuses: DemoDraftStatus[] = ["Scheduled", "Live", "Paused", "Complete"];

export function DemoSettingsForm() {
  const settings = useDemoAdminStore((state) => state.settings);
  const updateSettings = useDemoAdminStore((state) => state.updateSettings);
  const addActivity = useDemoAdminStore((state) => state.addActivity);
  const resetDemo = useDemoAdminStore((state) => state.resetDemo);

  const saveNotice = (message: string) => {
    addActivity(message);
    toast.success(message);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <div className="grid gap-4 rounded-lg border bg-card p-5 md:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="leagueName">League name</Label>
          <Input
            id="leagueName"
            value={settings.leagueName}
            onChange={(event) =>
              updateSettings({ leagueName: event.target.value })
            }
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="eventName">Event name</Label>
          <Input
            id="eventName"
            value={settings.eventName}
            onChange={(event) => updateSettings({ eventName: event.target.value })}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="eventKey">TBA event key</Label>
          <Input
            id="eventKey"
            value={settings.eventKey}
            onChange={(event) => updateSettings({ eventKey: event.target.value })}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="location">Location</Label>
          <Input
            id="location"
            value={settings.location}
            onChange={(event) => updateSettings({ location: event.target.value })}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="currentPick">Current pick</Label>
          <Input
            id="currentPick"
            value={settings.currentPick}
            onChange={(event) =>
              updateSettings({ currentPick: event.target.value })
            }
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="pickClock">Pick clock</Label>
          <Input
            id="pickClock"
            value={settings.pickClock}
            onChange={(event) => updateSettings({ pickClock: event.target.value })}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="starterSlots">Starter slots</Label>
          <Input
            id="starterSlots"
            type="number"
            min={1}
            value={settings.starterSlots}
            onChange={(event) =>
              updateSettings({ starterSlots: Number(event.target.value) })
            }
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="benchSlots">Bench slots</Label>
          <Input
            id="benchSlots"
            type="number"
            min={0}
            value={settings.benchSlots}
            onChange={(event) =>
              updateSettings({ benchSlots: Number(event.target.value) })
            }
          />
        </div>
      </div>

      <div className="space-y-4 rounded-lg border bg-card p-5">
        <div className="space-y-2">
          <Label>Draft status</Label>
          <div className="grid grid-cols-2 gap-2">
            {statuses.map((status) => (
              <Button
                key={status}
                variant={settings.draftStatus === status ? "default" : "outline"}
                onClick={() => {
                  updateSettings({ draftStatus: status });
                  saveNotice(`Admin changed draft status to ${status}.`);
                }}
              >
                {status}
              </Button>
            ))}
          </div>
        </div>

        <label className="flex items-center gap-3 rounded-md border p-3 text-sm">
          <Checkbox
            checked={settings.tradeWindowOpen}
            onCheckedChange={(checked) => {
              updateSettings({ tradeWindowOpen: checked === true });
              saveNotice(
                checked === true
                  ? "Admin opened the trade window."
                  : "Admin closed the trade window.",
              );
            }}
          />
          Trade window open
        </label>

        <label className="flex items-center gap-3 rounded-md border p-3 text-sm">
          <Checkbox
            checked={settings.tvModeEnabled}
            onCheckedChange={(checked) => {
              updateSettings({ tvModeEnabled: checked === true });
              saveNotice(
                checked === true
                  ? "Admin enabled TV mode."
                  : "Admin disabled TV mode.",
              );
            }}
          />
          TV mode enabled
        </label>

        <Button
          className="w-full"
          onClick={() => saveNotice("Admin saved demo draft settings.")}
        >
          Save demo settings
        </Button>
        <Button variant="outline" className="w-full" onClick={resetDemo}>
          Reset demo
        </Button>
      </div>
    </div>
  );
}
