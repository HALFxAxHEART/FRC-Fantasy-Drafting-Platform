import { createBrowserRouter, RouterProvider } from "react-router";

import { AdminDashboardPage } from "@/routes/admin-dashboard";
import { DemoSpectatorPage } from "@/routes/demo-spectator";
import { DraftRoomPage } from "@/routes/draft-room";
import { DraftsPage } from "@/routes/drafts";
import { HomePage } from "@/routes/home";
import { LeagueLayout } from "@/routes/league-layout";
import { LeagueManagersPage } from "@/routes/league-managers";
import { LeagueOverviewPage } from "@/routes/league-overview";
import { LeagueSchedulePage } from "@/routes/league-schedule";
import { LeagueSettingsPage } from "@/routes/league-settings";
import { LeagueStandingsPage } from "@/routes/league-standings";
import { LoginPage } from "@/routes/login";
import { NotFoundPage } from "@/routes/not-found";
import { RulesPage } from "@/routes/rules";
import { RootLayout } from "@/routes/root";
import { TeamLookupPage } from "@/routes/team-lookup";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "demo",
        element: <DemoSpectatorPage />,
      },
      {
        path: "drafts",
        element: <DraftsPage />,
      },
      {
        path: "teams",
        element: <TeamLookupPage />,
      },
      {
        path: "admin",
        element: <AdminDashboardPage />,
      },
      {
        path: "login",
        element: <LoginPage />,
      },
      {
        path: "leagues/:leagueId",
        element: <LeagueLayout />,
        children: [
          {
            index: true,
            element: <LeagueOverviewPage />,
          },
          {
            path: "draft",
            element: <DraftRoomPage />,
          },
          {
            path: "standings",
            element: <LeagueStandingsPage />,
          },
          {
            path: "managers",
            element: <LeagueManagersPage />,
          },
          {
            path: "schedule",
            element: <LeagueSchedulePage />,
          },
          {
            path: "rules",
            element: <RulesPage />,
          },
          {
            path: "settings",
            element: <LeagueSettingsPage />,
          },
        ],
      },
      {
        path: "*",
        element: <NotFoundPage />,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
