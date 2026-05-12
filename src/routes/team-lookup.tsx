import { BarChart3Icon, SearchIcon, TrendingUpIcon } from "lucide-react";
import { useMemo, useState } from "react";

import { MetricTile, PageHeader, Panel } from "@/components/app/route-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { findTeamProfile, teamProfiles, type TeamSeasonProfile } from "@/data/team-profiles";

export function TeamLookupPage() {
  const [query, setQuery] = useState("67");
  const [submittedQuery, setSubmittedQuery] = useState("67");
  const team = useMemo(() => findTeamProfile(submittedQuery), [submittedQuery]);
  const latest = team?.seasons.at(-1);
  const best = team
    ? team.seasons.reduce((bestSeason, season) =>
        season.districtPoints > bestSeason.districtPoints ? season : bestSeason,
      )
    : null;

  return (
    <div className="space-y-10">
      <PageHeader
        eyebrow="Team lookup"
        title="Search FRC teams and compare year-over-year fantasy value."
        description="The demo uses cached Michigan team profiles now. The Convex catalog sync downloads TBA teams and events once, then updates only changed responses with ETags."
        icon={SearchIcon}
      />

      <Panel title="Search" description="Try 67, 33, 2767, 27, HOT, Bees, Stryke, or RUSH.">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="grid flex-1 gap-2">
            <Label htmlFor="team-search">Team number, key, or nickname</Label>
            <Input
              id="team-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  setSubmittedQuery(query);
                }
              }}
            />
          </div>
          <Button onClick={() => setSubmittedQuery(query)}>
            <SearchIcon data-icon="inline-start" />
            Look up team
          </Button>
        </div>
      </Panel>

      {team && latest && best ? (
        <>
          <div className="grid gap-3 md:grid-cols-4">
            <MetricTile
              label="Team"
              value={String(team.number)}
              detail={team.nickname}
              icon={SearchIcon}
            />
            <MetricTile
              label="Latest EPA"
              value={latest.epa.toFixed(1)}
              detail={`${latest.year} model score`}
              icon={TrendingUpIcon}
            />
            <MetricTile
              label="Best season"
              value={String(best.districtPoints)}
              detail={`${best.year} district points`}
              icon={BarChart3Icon}
            />
            <MetricTile
              label="Rookie year"
              value={String(team.rookieYear)}
              detail={team.location}
              icon={SearchIcon}
            />
          </div>

          <Panel title={`${team.number} ${team.nickname}`} description={team.summary}>
            <TeamTrendChart seasons={team.seasons} />
          </Panel>

          <Panel title="Season table" description="Fantasy-relevant year-over-year profile.">
            <div className="overflow-hidden rounded-lg border">
              <div className="grid grid-cols-[80px_repeat(6,minmax(80px,1fr))] gap-2 bg-muted px-4 py-3 text-sm font-medium">
                <span>Year</span>
                <span>Events</span>
                <span>District</span>
                <span>EPA</span>
                <span>OPR</span>
                <span>Awards</span>
                <span>Record</span>
              </div>
              {team.seasons.map((season) => (
                <div
                  key={season.year}
                  className="grid grid-cols-[80px_repeat(6,minmax(80px,1fr))] gap-2 border-t px-4 py-3 text-sm"
                >
                  <span>{season.year}</span>
                  <span>{season.events}</span>
                  <span>{season.districtPoints}</span>
                  <span>{season.epa.toFixed(1)}</span>
                  <span>{season.opr.toFixed(1)}</span>
                  <span>{season.awards}</span>
                  <span>{season.record}</span>
                </div>
              ))}
            </div>
          </Panel>
        </>
      ) : (
        <Panel title="No team found" description="The local demo cache does not include that team yet.">
          <div className="grid gap-3 md:grid-cols-2">
            {teamProfiles.map((profile) => (
              <button
                key={profile.key}
                type="button"
                className="rounded-lg border bg-card p-4 text-left transition-colors hover:bg-muted"
                onClick={() => {
                  setQuery(String(profile.number));
                  setSubmittedQuery(String(profile.number));
                }}
              >
                <h3 className="font-medium">
                  {profile.number} {profile.nickname}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{profile.location}</p>
              </button>
            ))}
          </div>
        </Panel>
      )}
    </div>
  );
}

function TeamTrendChart({ seasons }: { seasons: TeamSeasonProfile[] }) {
  const maxPoints = Math.max(...seasons.map((season) => season.districtPoints));

  return (
    <div className="space-y-5">
      <div className="grid gap-3 md:grid-cols-5">
        {seasons.map((season) => (
          <div key={season.year} className="rounded-lg border bg-card p-4">
            <div className="flex h-36 items-end gap-2">
              <div className="flex flex-1 flex-col justify-end">
                <div
                  className="rounded-t-md bg-primary"
                  style={{
                    height: `${Math.max(12, (season.districtPoints / maxPoints) * 128)}px`,
                  }}
                />
              </div>
              <div className="flex flex-1 flex-col justify-end">
                <div
                  className="rounded-t-md bg-muted-foreground"
                  style={{
                    height: `${Math.max(12, (season.epa / 50) * 128)}px`,
                  }}
                />
              </div>
            </div>
            <p className="mt-3 text-sm font-medium">{season.year}</p>
            <p className="text-xs text-muted-foreground">
              {season.districtPoints} pts · EPA {season.epa.toFixed(1)}
            </p>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-2">
          <span className="size-3 rounded-sm bg-primary" />
          District points
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="size-3 rounded-sm bg-muted-foreground" />
          EPA-style rating
        </span>
      </div>
    </div>
  );
}
