import { ConvexReactClient } from "convex/react";

const convexUrl = import.meta.env.VITE_CONVEX_URL as string | undefined;

if (!convexUrl) {
  throw new Error(
    "Missing VITE_CONVEX_URL. Run `bun run codex:run` or `bunx convex dev` to configure the Convex deployment.",
  );
}

export const convex = new ConvexReactClient(convexUrl);
