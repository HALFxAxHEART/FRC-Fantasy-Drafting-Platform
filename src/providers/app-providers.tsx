import { ConvexAuthProvider } from "@convex-dev/auth/react";
import type { PropsWithChildren } from "react";

import { TooltipProvider } from "@/components/ui/tooltip";
import { convex } from "@/lib/convex";
import { ThemeProvider } from "@/providers/theme-provider";

export function AppProviders({ children }: PropsWithChildren) {
  const themedApp = (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <TooltipProvider>{children}</TooltipProvider>
    </ThemeProvider>
  );

  if (!convex) {
    return themedApp;
  }

  return <ConvexAuthProvider client={convex}>{themedApp}</ConvexAuthProvider>;
}
