import { createBrowserRouter, RouterProvider } from "react-router";

import { AdminDashboardPage } from "@/routes/admin-dashboard";
import { DemoSpectatorPage } from "@/routes/demo-spectator";
import { DraftRoomPage } from "@/routes/draft-room";
import { DraftsPage } from "@/routes/drafts";
import { HomePage } from "@/routes/home";
import { LeagueLayout } from "@/routes/league-layout";
import { LeagueOverviewPage } from "@/routes/league-overview";
import { NotFoundPage } from "@/routes/not-found";
import { RulesPage } from "@/routes/rules";
import { RootLayout } from "@/routes/root";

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
        path: "admin",
        element: <AdminDashboardPage />,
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
            path: "rules",
            element: <RulesPage />,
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
