/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as auth from "../auth.js";
import type * as crons from "../crons.js";
import type * as http from "../http.js";
import type * as leagues from "../leagues.js";
import type * as lib_rbac from "../lib/rbac.js";
import type * as lib_tba from "../lib/tba.js";
import type * as settings from "../settings.js";
import type * as tbaCatalog from "../tbaCatalog.js";
import type * as tbaSync from "../tbaSync.js";
import type * as tradeWindows from "../tradeWindows.js";
import type * as trades from "../trades.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  auth: typeof auth;
  crons: typeof crons;
  http: typeof http;
  leagues: typeof leagues;
  "lib/rbac": typeof lib_rbac;
  "lib/tba": typeof lib_tba;
  settings: typeof settings;
  tbaCatalog: typeof tbaCatalog;
  tbaSync: typeof tbaSync;
  tradeWindows: typeof tradeWindows;
  trades: typeof trades;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {};
