import { useMutation } from "convex/react";
import { DatabaseIcon } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { api } from "../../../convex/_generated/api";
import { Button } from "@/components/ui/button";
import { convex } from "@/lib/convex";

export function CatalogSyncCard() {
  if (!convex) {
    return <CatalogSyncUnavailable />;
  }

  return <CatalogSyncConnected />;
}

function CatalogSyncConnected() {
  const syncSeasonCatalog = useMutation(api.tbaCatalog.syncSeasonCatalog);
  const [isSyncing, setIsSyncing] = useState(false);

  const startSync = async () => {
    setIsSyncing(true);
    try {
      await syncSeasonCatalog({ seasonYear: 2025 });
      toast.success("TBA catalog sync queued for 2025.");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unable to queue TBA sync.",
      );
    } finally {
      setIsSyncing(false);
    }
  };

  return (
    <div className="rounded-lg border bg-card p-4">
      <DatabaseIcon className="mb-3 size-5 text-muted-foreground" />
      <h3 className="font-semibold">TBA catalog cache</h3>
      <p className="mt-1 text-sm text-muted-foreground">
        Downloads 2025 TBA events and team pages into Convex, stores ETags, and
        skips unchanged responses on the next sync.
      </p>
      <Button className="mt-4" disabled={isSyncing} onClick={() => void startSync()}>
        {isSyncing ? "Queueing..." : "Download team and event data"}
      </Button>
    </div>
  );
}

function CatalogSyncUnavailable() {
  return (
    <div className="rounded-lg border bg-card p-4">
      <DatabaseIcon className="mb-3 size-5 text-muted-foreground" />
      <h3 className="font-semibold">TBA catalog cache</h3>
      <p className="mt-1 text-sm text-muted-foreground">
        Convex is not connected in this browser session. Run `bun run codex:run`,
        then use this card to cache team and event data.
      </p>
      <Button className="mt-4" disabled>
        Download team and event data
      </Button>
    </div>
  );
}
