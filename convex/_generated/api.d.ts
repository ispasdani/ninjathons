/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as admin from "../admin.js";
import type * as badges from "../badges.js";
import type * as benchmark from "../benchmark.js";
import type * as billing from "../billing.js";
import type * as challenges from "../challenges.js";
import type * as crons from "../crons.js";
import type * as daily from "../daily.js";
import type * as docs from "../docs.js";
import type * as ghosts from "../ghosts.js";
import type * as groups from "../groups.js";
import type * as habit from "../habit.js";
import type * as http from "../http.js";
import type * as judge_checker from "../judge/checker.js";
import type * as judge_harness from "../judge/harness.js";
import type * as judge_judge from "../judge/judge.js";
import type * as judge_languages_cpp from "../judge/languages/cpp.js";
import type * as judge_languages_csharp from "../judge/languages/csharp.js";
import type * as judge_languages_index from "../judge/languages/index.js";
import type * as judge_languages_java from "../judge/languages/java.js";
import type * as judge_languages_javascript from "../judge/languages/javascript.js";
import type * as judge_languages_limits from "../judge/languages/limits.js";
import type * as judge_languages_python from "../judge/languages/python.js";
import type * as judge_languages_rust from "../judge/languages/rust.js";
import type * as judge_languages_types from "../judge/languages/types.js";
import type * as judge_languages_typescript from "../judge/languages/typescript.js";
import type * as judge_types from "../judge/types.js";
import type * as judge_values from "../judge/values.js";
import type * as judge_vercelRunner from "../judge/vercelRunner.js";
import type * as judge_wire from "../judge/wire.js";
import type * as judging from "../judging.js";
import type * as leaderboards from "../leaderboards.js";
import type * as learn from "../learn.js";
import type * as lib_activity from "../lib/activity.js";
import type * as lib_badges from "../lib/badges.js";
import type * as lib_billing from "../lib/billing.js";
import type * as lib_codes from "../lib/codes.js";
import type * as lib_countries from "../lib/countries.js";
import type * as lib_daily from "../lib/daily.js";
import type * as lib_days from "../lib/days.js";
import type * as lib_functions from "../lib/functions.js";
import type * as lib_ghosts from "../lib/ghosts.js";
import type * as lib_glicko2 from "../lib/glicko2.js";
import type * as lib_groups from "../lib/groups.js";
import type * as lib_habit from "../lib/habit.js";
import type * as lib_leaderboards from "../lib/leaderboards.js";
import type * as lib_learn from "../lib/learn.js";
import type * as lib_levels from "../lib/levels.js";
import type * as lib_matches from "../lib/matches.js";
import type * as lib_matchmaking from "../lib/matchmaking.js";
import type * as lib_ninjathons from "../lib/ninjathons.js";
import type * as lib_openskill from "../lib/openskill.js";
import type * as lib_problems from "../lib/problems.js";
import type * as lib_profiles from "../lib/profiles.js";
import type * as lib_ratings from "../lib/ratings.js";
import type * as lib_schemaJudge from "../lib/schemaJudge.js";
import type * as lib_stripe from "../lib/stripe.js";
import type * as lib_territory from "../lib/territory.js";
import type * as lib_territoryMap from "../lib/territoryMap.js";
import type * as lib_themes from "../lib/themes.js";
import type * as lib_usernames from "../lib/usernames.js";
import type * as lib_weekly from "../lib/weekly.js";
import type * as lib_xp from "../lib/xp.js";
import type * as matches from "../matches.js";
import type * as ninjathons from "../ninjathons.js";
import type * as ninjathonsAdmin from "../ninjathonsAdmin.js";
import type * as problems from "../problems.js";
import type * as profiles from "../profiles.js";
import type * as queue from "../queue.js";
import type * as ratings from "../ratings.js";
import type * as schemaMode from "../schemaMode.js";
import type * as schemas_billing from "../schemas/billing.js";
import type * as schemas_challenges from "../schemas/challenges.js";
import type * as schemas_docs from "../schemas/docs.js";
import type * as schemas_groups from "../schemas/groups.js";
import type * as schemas_habit from "../schemas/habit.js";
import type * as schemas_leaderboards from "../schemas/leaderboards.js";
import type * as schemas_learn from "../schemas/learn.js";
import type * as schemas_matches from "../schemas/matches.js";
import type * as schemas_ninjathons from "../schemas/ninjathons.js";
import type * as schemas_problems from "../schemas/problems.js";
import type * as schemas_profiles from "../schemas/profiles.js";
import type * as schemas_progression from "../schemas/progression.js";
import type * as schemas_ratings from "../schemas/ratings.js";
import type * as schemas_submissions from "../schemas/submissions.js";
import type * as schemas_territory from "../schemas/territory.js";
import type * as schemas_users from "../schemas/users.js";
import type * as submissions from "../submissions.js";
import type * as territory from "../territory.js";
import type * as territoryLobbies from "../territoryLobbies.js";
import type * as territoryQueue from "../territoryQueue.js";
import type * as territorySim from "../territorySim.js";
import type * as testDrives from "../testDrives.js";
import type * as testDrivesFill from "../testDrivesFill.js";
import type * as user from "../user.js";
import type * as web from "../web.js";
import type * as weekly from "../weekly.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  admin: typeof admin;
  badges: typeof badges;
  benchmark: typeof benchmark;
  billing: typeof billing;
  challenges: typeof challenges;
  crons: typeof crons;
  daily: typeof daily;
  docs: typeof docs;
  ghosts: typeof ghosts;
  groups: typeof groups;
  habit: typeof habit;
  http: typeof http;
  "judge/checker": typeof judge_checker;
  "judge/harness": typeof judge_harness;
  "judge/judge": typeof judge_judge;
  "judge/languages/cpp": typeof judge_languages_cpp;
  "judge/languages/csharp": typeof judge_languages_csharp;
  "judge/languages/index": typeof judge_languages_index;
  "judge/languages/java": typeof judge_languages_java;
  "judge/languages/javascript": typeof judge_languages_javascript;
  "judge/languages/limits": typeof judge_languages_limits;
  "judge/languages/python": typeof judge_languages_python;
  "judge/languages/rust": typeof judge_languages_rust;
  "judge/languages/types": typeof judge_languages_types;
  "judge/languages/typescript": typeof judge_languages_typescript;
  "judge/types": typeof judge_types;
  "judge/values": typeof judge_values;
  "judge/vercelRunner": typeof judge_vercelRunner;
  "judge/wire": typeof judge_wire;
  judging: typeof judging;
  leaderboards: typeof leaderboards;
  learn: typeof learn;
  "lib/activity": typeof lib_activity;
  "lib/badges": typeof lib_badges;
  "lib/billing": typeof lib_billing;
  "lib/codes": typeof lib_codes;
  "lib/countries": typeof lib_countries;
  "lib/daily": typeof lib_daily;
  "lib/days": typeof lib_days;
  "lib/functions": typeof lib_functions;
  "lib/ghosts": typeof lib_ghosts;
  "lib/glicko2": typeof lib_glicko2;
  "lib/groups": typeof lib_groups;
  "lib/habit": typeof lib_habit;
  "lib/leaderboards": typeof lib_leaderboards;
  "lib/learn": typeof lib_learn;
  "lib/levels": typeof lib_levels;
  "lib/matches": typeof lib_matches;
  "lib/matchmaking": typeof lib_matchmaking;
  "lib/ninjathons": typeof lib_ninjathons;
  "lib/openskill": typeof lib_openskill;
  "lib/problems": typeof lib_problems;
  "lib/profiles": typeof lib_profiles;
  "lib/ratings": typeof lib_ratings;
  "lib/schemaJudge": typeof lib_schemaJudge;
  "lib/stripe": typeof lib_stripe;
  "lib/territory": typeof lib_territory;
  "lib/territoryMap": typeof lib_territoryMap;
  "lib/themes": typeof lib_themes;
  "lib/usernames": typeof lib_usernames;
  "lib/weekly": typeof lib_weekly;
  "lib/xp": typeof lib_xp;
  matches: typeof matches;
  ninjathons: typeof ninjathons;
  ninjathonsAdmin: typeof ninjathonsAdmin;
  problems: typeof problems;
  profiles: typeof profiles;
  queue: typeof queue;
  ratings: typeof ratings;
  schemaMode: typeof schemaMode;
  "schemas/billing": typeof schemas_billing;
  "schemas/challenges": typeof schemas_challenges;
  "schemas/docs": typeof schemas_docs;
  "schemas/groups": typeof schemas_groups;
  "schemas/habit": typeof schemas_habit;
  "schemas/leaderboards": typeof schemas_leaderboards;
  "schemas/learn": typeof schemas_learn;
  "schemas/matches": typeof schemas_matches;
  "schemas/ninjathons": typeof schemas_ninjathons;
  "schemas/problems": typeof schemas_problems;
  "schemas/profiles": typeof schemas_profiles;
  "schemas/progression": typeof schemas_progression;
  "schemas/ratings": typeof schemas_ratings;
  "schemas/submissions": typeof schemas_submissions;
  "schemas/territory": typeof schemas_territory;
  "schemas/users": typeof schemas_users;
  submissions: typeof submissions;
  territory: typeof territory;
  territoryLobbies: typeof territoryLobbies;
  territoryQueue: typeof territoryQueue;
  territorySim: typeof territorySim;
  testDrives: typeof testDrives;
  testDrivesFill: typeof testDrivesFill;
  user: typeof user;
  web: typeof web;
  weekly: typeof weekly;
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
