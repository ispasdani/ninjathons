/**
 * Daily review (the short habit loop). Pure rules for matching an answer,
 * scheduling the next due day, and building a one-to-three-minute session.
 * The existing daily challenge and its streak stay in lib/daily.ts.
 */
import type { Doc } from "../_generated/dataModel";
import type { MutationCtx, QueryCtx } from "../_generated/server";
import { addDays } from "./days";
import { getPlan } from "./functions";

type Ctx = QueryCtx | MutationCtx;
const STARTER_LESSON = "pb-values-and-variables";

export const DUE_MIN = 4;
export const DUE_MAX = 6;
export const REPLAY_MAX = 3;
export const SMALL_BASE = 4;
export const MISS_WINDOW_MS = 2 * 24 * 60 * 60 * 1000;
export const REVIEW_FREEZE_MAX = 1;
export const REMINDER_MS = 23.5 * 60 * 60 * 1000;

export type HabitKind = "teach" | "check" | "recall" | "replay";

/** Trim, fold case and spaces, and drop a trailing stop, so typing stays quick. */
export function normalizeAnswer(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/\s+/g, " ")
    .replace(/[.?!]+$/, "");
}

export function answersMatch(given: string, answer: string, accept: string[]) {
  const got = normalizeAnswer(given);
  if (!got) return false;
  return [answer, ...accept].some((candidate) => normalizeAnswer(candidate) === got);
}

/** Next due day after an answer. A miss comes back tomorrow; successes stretch 1, 3, then 7 days. */
export function scheduleAfter(today: string, successes: number, missed: boolean) {
  if (missed) return { intervalDays: 1, dueDay: addDays(today, 1), successes };
  const next = successes + 1;
  const intervalDays = next <= 1 ? 1 : next === 2 ? 3 : 7;
  return { intervalDays, dueDay: addDays(today, intervalDays), successes: next };
}

export type DueItem = { itemId: string; dueDay: string; introducedAt: number };
export type MissItem = { itemId: string; lastMissedAt: number };

/**
 * Pick the day's due items: oldest due first, four to six when that many are
 * due, otherwise every due item. Unseen items never fill the gap.
 */
export function pickDue(items: DueItem[], today: string) {
  const due = items
    .filter((item) => item.dueDay <= today)
    .sort((a, b) => a.dueDay.localeCompare(b.dueDay) || a.introducedAt - b.introducedAt);
  if (due.length <= DUE_MAX) return due;
  return due.slice(0, DUE_MAX);
}

/** Recent misses, newest first, skipping items already in today's due set. */
export function pickReplays(misses: MissItem[], dueIds: Set<string>, now: number) {
  return misses
    .filter((miss) => now - miss.lastMissedAt <= MISS_WINDOW_MS && !dueIds.has(miss.itemId))
    .sort((a, b) => b.lastMissedAt - a.lastMissedAt)
    .slice(0, REPLAY_MAX);
}

export type ReviewStreak = {
  enabled: boolean;
  current: number;
  best: number;
  freezes: number;
  coveredThrough?: string;
};

/**
 * Count a finished review toward an optional streak. One short session keeps
 * it. A gap uses one freeze if any remain; otherwise today's review starts
 * the count again at 1. Learning is not erased either way.
 */
export function onReviewFinished(streak: ReviewStreak, day: string): ReviewStreak {
  if (!streak.enabled || streak.coveredThrough === day) return streak;
  const yesterday = addDays(day, -1);
  const continued = !streak.coveredThrough || streak.coveredThrough === yesterday || streak.current === 0;
  const forgiven = !continued && streak.freezes > 0;
  const current = continued || forgiven ? streak.current + 1 : 1;
  let freezes = forgiven ? streak.freezes - 1 : streak.freezes;
  if (current > 0 && current % 7 === 0 && freezes < REVIEW_FREEZE_MAX) freezes += 1;
  return {
    enabled: true,
    current,
    best: Math.max(streak.best, current),
    freezes,
    coveredThrough: day,
  };
}

/** A missed day uses one freeze, or the streak goes to 0. Today's review can start it again. */
export function settleReview(streak: ReviewStreak, yesterday: string): ReviewStreak & { abandoned: boolean } {
  if (!streak.enabled || streak.current === 0 || (streak.coveredThrough !== undefined && streak.coveredThrough >= yesterday)) {
    return { ...streak, abandoned: false };
  }
  if (streak.freezes > 0) {
    return { ...streak, freezes: streak.freezes - 1, coveredThrough: yesterday, abandoned: false };
  }
  return { ...streak, current: 0, coveredThrough: yesterday, abandoned: true };
}

/** One reminder, 23.5 hours after the last session's first practice, while today is unfinished. */
export function reminderDue(
  firstPracticeAt: number | undefined,
  now: number,
  todayDone: boolean,
  reminderOn: boolean,
) {
  if (!reminderOn || todayDone || firstPracticeAt === undefined) return false;
  return now - firstPracticeAt >= REMINDER_MS;
}

/**
 * Whether today's session should introduce one new item. Day one teaches the
 * first item. After that, one new item a day until the catalog the player can
 * open is used up. A small base is four introduced items; before that, the
 * new item is how the base grows.
 */
export function shouldIntroduce(introduced: number, hasNew: boolean, dayOne: boolean) {
  if (!hasNew) return false;
  if (dayOne) return true;
  return introduced < SMALL_BASE || introduced >= SMALL_BASE;
}

async function lessonBySlug(ctx: Ctx, slug: string) {
  return await ctx.db
    .query("lessons")
    .withIndex("by_slug", (q) => q.eq("slug", slug))
    .unique();
}

/** Same lock as Learn: tutorials and a roadmap's first module are free. */
async function reviewLessonLocked(ctx: Ctx, user: Doc<"users"> | null, lesson: Doc<"lessons">) {
  if (lesson.tutorial) return false;
  const roadmaps = await ctx.db.query("roadmaps").withIndex("by_order").collect();
  const inPaidModule = roadmaps
    .filter((roadmap) => roadmap.status === "published")
    .some((roadmap) => roadmap.modules.some((mod) => !mod.free && mod.lessonIds.includes(lesson._id)));
  const pro = user !== null && (await getPlan(ctx, user)).tier !== "free";
  return inPaidModule && !pro;
}

/** Whether this player may be shown the item as a new review prompt. */
export async function itemEligible(ctx: Ctx, user: Doc<"users">, item: Doc<"habitItems">) {
  const lesson = await lessonBySlug(ctx, item.lessonSlug);
  if (!lesson || lesson.status !== "published") return false;
  if (await reviewLessonLocked(ctx, user, lesson)) return false;
  if (item.lessonSlug === STARTER_LESSON) return true;
  const progress = await ctx.db
    .query("lessonProgress")
    .withIndex("by_user_lesson", (q) => q.eq("userId", user._id).eq("lessonId", lesson._id))
    .unique();
  return progress !== null;
}
