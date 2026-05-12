import { cronJobs } from "convex/server";

import { internal } from "./_generated/api";

const crons = cronJobs();

crons.cron(
  "daily TBA event and scoring sync",
  "0 4 * * *",
  internal.tbaSync.syncCurrentWeek,
);

crons.cron(
  "open weekly trade window",
  "0 8 * * 1",
  internal.tradeWindows.openWeeklyTradeWindow,
);

crons.cron(
  "close weekly trade window",
  "59 23 * * 3",
  internal.tradeWindows.closeWeeklyTradeWindow,
);

export default crons;
