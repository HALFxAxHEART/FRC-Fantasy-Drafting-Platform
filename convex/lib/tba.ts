const DEFAULT_TBA_BASE_URL = "https://www.thebluealliance.com/api/v3";
const TBA_AUTH_HEADER = "X-TBA-Auth-Key";
const TBA_ETAG_HEADER = "ETag";
const TBA_IF_NONE_MATCH_HEADER = "If-None-Match";

declare const process: {
  env: Record<string, string | undefined>;
};

export const TBA_ENV_AUTH_KEY = "TBA_AUTH_KEY";
export const TBA_ENV_AUTH_KEY_ALIAS = "TBA_API";
export const TBA_API_BASE_URL = DEFAULT_TBA_BASE_URL;

export const tbaEndpoint = {
  status: () => "/status",
  teamsPage: (year: number, pageNumber: number) => `/teams/${year}/${pageNumber}`,
  team: (teamKey: string) => `/team/${pathSegment(teamKey)}`,
  teamEvents: (teamKey: string, year: number) =>
    `/team/${pathSegment(teamKey)}/events/${year}`,
  teamEventKeys: (teamKey: string, year: number) =>
    `/team/${pathSegment(teamKey)}/events/${year}/keys`,
  events: (year: number) => `/events/${year}`,
  event: (eventKey: string) => `/event/${pathSegment(eventKey)}`,
  eventTeams: (eventKey: string) =>
    `/event/${pathSegment(eventKey)}/teams`,
  eventTeamKeys: (eventKey: string) =>
    `/event/${pathSegment(eventKey)}/teams/keys`,
  eventMatches: (eventKey: string) =>
    `/event/${pathSegment(eventKey)}/matches`,
  eventMatchKeys: (eventKey: string) =>
    `/event/${pathSegment(eventKey)}/matches/keys`,
  eventRankings: (eventKey: string) =>
    `/event/${pathSegment(eventKey)}/rankings`,
  eventAlliances: (eventKey: string) =>
    `/event/${pathSegment(eventKey)}/alliances`,
  eventOprs: (eventKey: string) => `/event/${pathSegment(eventKey)}/oprs`,
  districtEvents: (districtKey: string) =>
    `/district/${pathSegment(districtKey)}/events`,
} as const;

export type TbaEndpoint = ReturnType<
  (typeof tbaEndpoint)[keyof typeof tbaEndpoint]
>;

export type TbaRequestOptions = {
  endpoint: string;
  etag?: string | null;
  authKey?: string;
  baseUrl?: string;
};

export type TbaOkResult<T> = {
  type: "ok";
  data: T;
  etag: string | null;
  statusCode: number;
  url: string;
};

export type TbaNotModifiedResult = {
  type: "notModified";
  etag: string | null;
  statusCode: 304;
  url: string;
};

export type TbaErrorCode =
  | "missingAuthKey"
  | "httpError"
  | "invalidJson"
  | "networkError";

export type TbaErrorResult = {
  type: "error";
  code: TbaErrorCode;
  message: string;
  etag: string | null;
  statusCode: number | null;
  url: string;
  body?: string;
};

export type TbaFetchResult<T> =
  | TbaOkResult<T>
  | TbaNotModifiedResult
  | TbaErrorResult;

export type TbaStatus = {
  current_season: number;
  max_season: number;
  is_datafeed_down: boolean;
  down_events: string[];
  ios: TbaAppVersionStatus;
  android: TbaAppVersionStatus;
};

export type TbaAppVersionStatus = {
  min_app_version: number;
  latest_app_version: number;
};

export type TbaEvent = {
  key: string;
  name: string;
  event_code: string;
  event_type: number;
  district: TbaDistrictListItem | null;
  city: string | null;
  state_prov: string | null;
  country: string | null;
  start_date: string;
  end_date: string;
  year: number;
  short_name: string | null;
  event_type_string: string;
  week: number | null;
};

export type TbaDistrictListItem = {
  abbreviation: string;
  display_name: string;
  key: string;
  year: number;
};

export type TbaTeam = {
  key: string;
  team_number: number;
  nickname: string | null;
  name: string;
  city: string | null;
  state_prov: string | null;
  country: string | null;
};

export type TbaMatch = {
  key: string;
  comp_level: "qm" | "ef" | "qf" | "sf" | "f";
  set_number: number;
  match_number: number;
  alliances: {
    red: TbaMatchAlliance;
    blue: TbaMatchAlliance;
  };
  winning_alliance: "red" | "blue" | "";
  event_key: string;
  time: number | null;
  actual_time: number | null;
  predicted_time: number | null;
};

export type TbaMatchAlliance = {
  score: number;
  team_keys: string[];
  surrogate_team_keys: string[];
  dq_team_keys: string[];
};

export type TbaRankings = {
  rankings: TbaRanking[];
  sort_order_info: TbaRankingSortOrder[];
};

export type TbaRanking = {
  rank: number;
  team_key: string;
  record: {
    wins: number;
    losses: number;
    ties: number;
  };
  sort_orders: number[];
  matches_played: number;
  dq: number;
};

export type TbaRankingSortOrder = {
  name: string;
  precision: number;
};

export type TbaOprs = {
  oprs: Record<string, number>;
  dprs: Record<string, number>;
  ccwms: Record<string, number>;
};

export type TbaAlliance = {
  name: string;
  backup: {
    in: string;
    out: string;
  } | null;
  declines: string[];
  picks: string[];
  status: {
    status: string;
    level: string | null;
  };
};

export async function fetchTba<T>({
  endpoint,
  etag,
  authKey,
  baseUrl = DEFAULT_TBA_BASE_URL,
}: TbaRequestOptions): Promise<TbaFetchResult<T>> {
  const resolvedAuthKey =
    authKey ?? process.env[TBA_ENV_AUTH_KEY_ALIAS] ?? process.env[TBA_ENV_AUTH_KEY];
  const url = tbaUrl(endpoint, baseUrl);

  if (!resolvedAuthKey) {
    return {
      type: "error",
      code: "missingAuthKey",
      message: `Missing Convex environment variable ${TBA_ENV_AUTH_KEY_ALIAS} or ${TBA_ENV_AUTH_KEY}.`,
      etag: null,
      statusCode: null,
      url,
    };
  }

  const headers: Record<string, string> = {
    [TBA_AUTH_HEADER]: resolvedAuthKey,
  };

  if (etag) {
    headers[TBA_IF_NONE_MATCH_HEADER] = etag;
  }

  let response: Response;
  try {
    response = await fetch(url, { headers });
  } catch (error) {
    return {
      type: "error",
      code: "networkError",
      message: error instanceof Error ? error.message : "TBA request failed.",
      etag: null,
      statusCode: null,
      url,
    };
  }

  const responseEtag = response.headers.get(TBA_ETAG_HEADER);

  if (response.status === 304) {
    return {
      type: "notModified",
      etag: responseEtag ?? etag ?? null,
      statusCode: 304,
      url,
    };
  }

  if (!response.ok) {
    return {
      type: "error",
      code: "httpError",
      message: `TBA request failed with HTTP ${response.status}.`,
      etag: responseEtag,
      statusCode: response.status,
      url,
      body: await safeResponseText(response),
    };
  }

  try {
    return {
      type: "ok",
      data: (await response.json()) as T,
      etag: responseEtag,
      statusCode: response.status,
      url,
    };
  } catch (error) {
    return {
      type: "error",
      code: "invalidJson",
      message:
        error instanceof Error ? error.message : "TBA returned invalid JSON.",
      etag: responseEtag,
      statusCode: response.status,
      url,
    };
  }
}

export function tbaUrl(
  endpoint: string,
  baseUrl: string = DEFAULT_TBA_BASE_URL,
) {
  const normalizedBaseUrl = baseUrl.replace(/\/+$/, "");
  const normalizedEndpoint = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;

  return `${normalizedBaseUrl}${normalizedEndpoint}`;
}

function pathSegment(value: string) {
  return encodeURIComponent(value);
}

async function safeResponseText(response: Response) {
  try {
    return await response.text();
  } catch {
    return undefined;
  }
}
