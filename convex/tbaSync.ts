import { internalAction } from "./_generated/server";

export const syncCurrentWeek = internalAction({
  args: {},
  handler: async () => {
    // The concrete TBA fetch/update pipeline lives behind this scheduled action.
    // It is intentionally thin until the Convex deployment and API key are configured.
    return { ok: true };
  },
});
