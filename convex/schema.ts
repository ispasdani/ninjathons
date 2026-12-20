import { defineSchema } from "convex/server";

import {
  dailyChallenges,
  dailyResults,
  streaks,
  weeklyProgress,
  weeklyResults,
  weeklySets,
} from "./schemas/challenges";
import { problems, problemTests, testDrives } from "./schemas/problems";
import { docPages, docSets, docViews } from "./schemas/docs";
import { groupMembers, groups } from "./schemas/groups";
import { habitItems, habitItemState, habitPrefs, habitSessions, habitStreaks } from "./schemas/habit";
import { learningXp, lessonProgress, lessons, roadmapProgress, roadmaps } from "./schemas/learn";
import { leaderboardSnapshots, leaderboardVersions } from "./schemas/leaderboards";
import { challenges, matchEvents, matches, matchmaking, matchPlayers, matchQueue } from "./schemas/matches";
import { badgeCounts, userBadges, xpLedger, xpMonths } from "./schemas/progression";
import { ratingHistory, ratings } from "./schemas/ratings";
import { schemaSubmissions, submissions, webSubmissions } from "./schemas/submissions";
import {
  territoryEvents,
  territoryGames,
  territoryLobbies,
  territoryLobbyPlayers,
  territoryMatchmaking,
  territoryPlayers,
  territoryQueue,
  territoryRegions,
} from "./schemas/territory";
import { stripeCustomers, stripeEvents, stripePrices } from "./schemas/billing";
import {
  ninjathonMembers,
  ninjathonResults,
  ninjathons,
  ninjathonScores,
  ninjathonStandings,
  ninjathonSubmissions,
  ninjathonTeams,
} from "./schemas/ninjathons";
import { activityDays, profiles } from "./schemas/profiles";
import { entitlements, usernameReservations, users } from "./schemas/users";

// Table definitions live in convex/schemas, grouped by area.
export default defineSchema({
  users,
  usernameReservations,
  entitlements,
  stripeCustomers,
  stripeEvents,
  stripePrices,
  activityDays,
  profiles,
  problems,
  problemTests,
  testDrives,
  submissions,
  webSubmissions,
  schemaSubmissions,
  xpLedger,
  xpMonths,
  userBadges,
  badgeCounts,
  ratings,
  ratingHistory,
  leaderboardSnapshots,
  leaderboardVersions,
  groups,
  groupMembers,
  matches,
  matchPlayers,
  matchEvents,
  matchQueue,
  matchmaking,
  challenges,
  dailyChallenges,
  dailyResults,
  streaks,
  weeklySets,
  weeklyProgress,
  weeklyResults,
  territoryGames,
  territoryPlayers,
  territoryRegions,
  territoryEvents,
  territoryLobbies,
  territoryLobbyPlayers,
  territoryQueue,
  territoryMatchmaking,
  ninjathons,
  ninjathonTeams,
  ninjathonMembers,
  ninjathonSubmissions,
  ninjathonScores,
  ninjathonResults,
  ninjathonStandings,
  lessons,
  roadmaps,
  lessonProgress,
  roadmapProgress,
  learningXp,
  habitItems,
  habitItemState,
  habitSessions,
  habitStreaks,
  habitPrefs,
  docPages,
  docSets,
  docViews,
});
