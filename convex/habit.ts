import { ConvexError, v } from "convex/values";

import { internal } from "./_generated/api";
import type { Doc, Id } from "./_generated/dataModel";
import { internalMutation, type MutationCtx, type QueryCtx } from "./_generated/server";
import { addDays, dayKey, daysBetween } from "./lib/days";
import { getCurrentUserOrNull, publicQuery, userMutation } from "./lib/functions";
import {
  answersMatch,
  itemEligible,
  onReviewFinished,
  pickDue,
  pickReplays,
  reminderDue,
  scheduleAfter,
  settleReview,
  shouldIntroduce,
  type HabitKind,
  type ReviewStreak,
} from "./lib/habit";

type Ctx = QueryCtx | MutationCtx;

async function publishedItems(ctx: Ctx) {
  const items = await ctx.db.query("habitItems").withIndex("by_order").collect();
  return items.filter((item) => item.status === "published");
}

async function statesOf(ctx: Ctx, userId: Id<"users">) {
  return await ctx.db
    .query("habitItemState")
    .withIndex("by_user_item", (q) => q.eq("userId", userId))
    .collect();
}

async function sessionOf(ctx: Ctx, userId: Id<"users">, day: string) {
  return await ctx.db
    .query("habitSessions")
    .withIndex("by_user_day", (q) => q.eq("userId", userId).eq("day", day))
    .unique();
}

async function prefsOf(ctx: Ctx, userId: Id<"users">) {
  return await ctx.db
    .query("habitPrefs")
    .withIndex("by_user", (q) => q.eq("userId", userId))
    .unique();
}

async function streakOf(ctx: Ctx, userId: Id<"users">) {
  return await ctx.db
    .query("habitStreaks")
    .withIndex("by_user", (q) => q.eq("userId", userId))
    .unique();
}

function asStreak(row: Doc<"habitStreaks"> | null): ReviewStreak | null {
  if (!row) return null;
  return {
    enabled: row.enabled,
    current: row.current,
    best: row.best,
    freezes: row.freezes,
    coveredThrough: row.coveredThrough,
  };
}

async function notePractice(ctx: MutationCtx, userId: Id<"users">, now: number) {
  const prefs = await prefsOf(ctx, userId);
  const today = dayKey(now);
  const sameDay = prefs?.firstPracticeAt !== undefined && dayKey(prefs.firstPracticeAt) === today;
  if (prefs) {
    if (!sameDay) await ctx.db.patch(prefs._id, { firstPracticeAt: now });
    return;
  }
  await ctx.db.insert("habitPrefs", { userId, reminderOn: true, firstPracticeAt: now });
}

async function applyStreak(ctx: MutationCtx, userId: Id<"users">, day: string) {
  const row = await streakOf(ctx, userId);
  const streak = asStreak(row);
  if (!streak?.enabled) return;
  const next = onReviewFinished(streak, day);
  if (row) await ctx.db.patch(row._id, next);
}

function recallStillHeld(states: Doc<"habitItemState">[], today: string, daysAgo: number) {
  const introduced = addDays(today, -daysAgo);
  const items = states.filter((state) => dayKey(state.introducedAt) === introduced);
  const held = items.filter(
    (state) =>
      state.lastCorrect === true &&
      state.lastAnsweredAt !== undefined &&
      daysBetween(introduced, dayKey(state.lastAnsweredAt)) >= 1,
  );
  return { asked: items.length, held: held.length };
}

async function sessionsOf(ctx: Ctx, userId: Id<"users">) {
  return await ctx.db
    .query("habitSessions")
    .withIndex("by_user", (q) => q.eq("userId", userId))
    .collect();
}

function sideOf(item: Doc<"habitItems">, kind: HabitKind) {
  return kind === "replay" ? item.replay : item;
}

function publicStep(item: Doc<"habitItems">, kind: HabitKind, remaining: number) {
  const side = sideOf(item, kind);
  return {
    kind,
    remaining,
    prompt: side.prompt,
    form: side.form,
    choices: side.form === "choice" ? (side.choices ?? []) : null,
    teach: kind === "teach" ? item.teach : null,
    answer: kind === "teach" ? item.answer : null,
    lessonSlug: item.lessonSlug,
  };
}

async function viewOf(ctx: Ctx, user: Doc<"users"> | null, now: number) {
  const day = dayKey(now);
  if (!user) {
    return { day, signedIn: false as const, done: false, remaining: 0, step: null, practiced: [] as string[], returnsTomorrow: [] as string[] };
  }
  const [session, streakRow, prefs, states, sessions] = await Promise.all([
    sessionOf(ctx, user._id, day),
    streakOf(ctx, user._id),
    prefsOf(ctx, user._id),
    statesOf(ctx, user._id),
    sessionsOf(ctx, user._id),
  ]);
  const streak = asStreak(streakRow);
  const done = session?.finishedAt !== undefined;
  const yesterday = sessions.find((row) => row.day === addDays(day, -1));
  const extra = {
    streak: streak?.enabled ? { current: streak.current, best: streak.best, freezes: streak.freezes } : null,
    reminder: reminderDue(prefs?.firstPracticeAt, now, !!done, prefs?.reminderOn !== false),
    reminderOn: prefs?.reminderOn !== false,
    measures: {
      finishedToday: done,
      nextDayReturn: yesterday?.finishedAt !== undefined && session !== null,
      yesterday: recallStillHeld(states, day, 1),
      threeDays: recallStillHeld(states, day, 3),
      sevenDays: recallStillHeld(states, day, 7),
      lengthMs: session?.finishedAt !== undefined ? session.finishedAt - session.startedAt : null,
      accuracy: session && session.answered ? session.correct / session.answered : null,
      reminderMuted: prefs?.mutedAt !== undefined,
      streakAbandoned: streakRow?.abandonedAt !== undefined,
    },
  };
  if (!session) {
    return { day, signedIn: true as const, done: false, remaining: 0, step: null, practiced: [], returnsTomorrow: [], ...extra };
  }
  if (session.finishedAt !== undefined) {
    return {
      day,
      signedIn: true as const,
      done: true,
      remaining: 0,
      step: null,
      practiced: session.practiced,
      returnsTomorrow: session.practiced,
      lengthMs: session.finishedAt - session.startedAt,
      accuracy: session.answered ? session.correct / session.answered : 1,
      ...extra,
    };
  }
  const step = session.steps[session.index];
  const item = step ? await ctx.db.get(step.itemId) : null;
  return {
    day,
    signedIn: true as const,
    done: false,
    remaining: Math.max(0, session.steps.length - session.index),
    step: item && step ? publicStep(item, step.kind, session.steps.length - session.index) : null,
    practiced: session.practiced,
    returnsTomorrow: [] as string[],
    ...extra,
  };
}

const habitAnswerArgs = {
  prompt: v.string(),
  answer: v.string(),
  accept: v.array(v.string()),
  form: v.union(v.literal("type"), v.literal("blank"), v.literal("choice")),
  choices: v.optional(v.array(v.string())),
};

/** Inserts or updates a review item from a lesson's recall.json. */
export const seedItem = internalMutation({
  args: {
    slug: v.string(),
    lessonSlug: v.string(),
    order: v.number(),
    ...habitAnswerArgs,
    teach: v.string(),
    replay: v.object(habitAnswerArgs),
  },
  handler: async (ctx, item) => {
    // Lessons may be seeded later; itemEligible hides items whose lesson is missing.
    const existing = await ctx.db
      .query("habitItems")
      .withIndex("by_slug", (q) => q.eq("slug", item.slug))
      .unique();
    // Replace so old fields such as replayPrompt are dropped when the form changes.
    if (existing) await ctx.db.replace(existing._id, { ...item, status: "published" });
    else await ctx.db.insert("habitItems", { ...item, status: "published" });
    return { created: !existing };
  },
});

/**
 * Today's review. Public so the page can render signed out; signed in, it is
 * the player's session. Opening the page is meant to land on the first prompt,
 * so the client calls start when this has no step yet.
 */
export const today = publicQuery({
  args: {},
  handler: async (ctx) => viewOf(ctx, await getCurrentUserOrNull(ctx), Date.now()),
});

/** Builds today's queue once, then returns the first unanswered step. */
export const start = userMutation({
  args: {},
  handler: async (ctx) => {
    const now = Date.now();
    const day = dayKey(now);
    await notePractice(ctx, ctx.user._id, now);
    const existing = await sessionOf(ctx, ctx.user._id, day);
    if (existing) return await viewOf(ctx, ctx.user, now);

    const items = await publishedItems(ctx);
    const byId = new Map(items.map((item) => [item._id, item]));
    const states = await statesOf(ctx, ctx.user._id);
    const introduced = new Set(states.map((state) => state.itemId));
    const due = pickDue(
      states
        .filter((state) => byId.has(state.itemId))
        .map((state) => ({ itemId: state.itemId, dueDay: state.dueDay, introducedAt: state.introducedAt })),
      day,
    );
    const dueIds = new Set(due.map((item) => item.itemId));
    const replays = pickReplays(
      states
        .filter((state) => state.lastMissedAt !== undefined)
        .map((state) => ({ itemId: state.itemId, lastMissedAt: state.lastMissedAt! })),
      dueIds,
      now,
    );

    const eligibleNew = [];
    for (const item of items) {
      if (introduced.has(item._id)) continue;
      if (await itemEligible(ctx, ctx.user, item)) eligibleNew.push(item);
    }
    const dayOne = states.length === 0;
    const nextNew = shouldIntroduce(states.length, eligibleNew.length > 0, dayOne) ? eligibleNew[0] : undefined;

    const steps: { itemId: Id<"habitItems">; kind: HabitKind }[] = [];
    for (const item of due) steps.push({ itemId: item.itemId as Id<"habitItems">, kind: "recall" });
    for (const item of replays) {
      if (byId.has(item.itemId as Id<"habitItems">)) {
        steps.push({ itemId: item.itemId as Id<"habitItems">, kind: "replay" });
      }
    }
    if (nextNew) {
      steps.push({ itemId: nextNew._id, kind: "teach" });
      steps.push({ itemId: nextNew._id, kind: "check" });
    }

    // Nothing due and nothing new: the day is already complete.
    if (steps.length === 0) {
      await ctx.db.insert("habitSessions", {
        userId: ctx.user._id,
        day,
        startedAt: now,
        finishedAt: now,
        steps: [],
        index: 0,
        correct: 0,
        answered: 0,
        practiced: [],
      });
      await applyStreak(ctx, ctx.user._id, day);
      return await viewOf(ctx, ctx.user, now);
    }

    await ctx.db.insert("habitSessions", {
      userId: ctx.user._id,
      day,
      startedAt: now,
      steps,
      index: 0,
      correct: 0,
      answered: 0,
      practiced: [],
    });
    return await viewOf(ctx, ctx.user, now);
  },
});

async function requireSession(ctx: MutationCtx, userId: Id<"users">, day: string) {
  const session = await sessionOf(ctx, userId, day);
  if (!session) throw new ConvexError("NO_SESSION");
  if (session.finishedAt !== undefined) throw new ConvexError("ALREADY_DONE");
  return session;
}

async function finishIfLast(ctx: MutationCtx, session: Doc<"habitSessions">, practiced: string[], now: number) {
  const next = session.index + 1;
  if (next < session.steps.length) {
    await ctx.db.patch(session._id, { index: next, practiced });
    return;
  }
  await ctx.db.patch(session._id, { index: next, practiced, finishedAt: now });
  await applyStreak(ctx, session.userId, session.day);
}

/** Leaves the teaching step and moves to the unsupported check. */
export const continueTeach = userMutation({
  args: {},
  handler: async (ctx) => {
    const now = Date.now();
    const day = dayKey(now);
    const session = await requireSession(ctx, ctx.user._id, day);
    const step = session.steps[session.index];
    if (!step || step.kind !== "teach") throw new ConvexError("NOT_TEACHING");
    const item = await ctx.db.get(step.itemId);
    const practiced = item && !session.practiced.includes(item.prompt) ? [...session.practiced, item.prompt] : session.practiced;
    await finishIfLast(ctx, session, practiced, now);
    return await viewOf(ctx, ctx.user, now);
  },
});

/** Grades one produced answer, shows the expected answer, and schedules the item. */
export const answer = userMutation({
  args: { given: v.string() },
  handler: async (ctx, { given }) => {
    const now = Date.now();
    const day = dayKey(now);
    const session = await requireSession(ctx, ctx.user._id, day);
    const step = session.steps[session.index];
    if (!step || step.kind === "teach") throw new ConvexError("NOT_A_QUESTION");
    const item = await ctx.db.get(step.itemId);
    if (!item) throw new ConvexError("NOT_A_QUESTION");

    const side = sideOf(item, step.kind);
    const correct = answersMatch(given, side.answer, side.accept);
    const state = await ctx.db
      .query("habitItemState")
      .withIndex("by_user_item", (q) => q.eq("userId", ctx.user._id).eq("itemId", item._id))
      .unique();

    if (step.kind === "replay") {
      if (state) {
        await ctx.db.patch(state._id, {
          lastAnsweredAt: now,
          lastCorrect: correct,
          ...(correct ? {} : { lastMissedAt: now, misses: state.misses + 1, dueDay: day, intervalDays: 1 }),
        });
      }
    } else {
      const scheduled = scheduleAfter(day, state?.successes ?? 0, !correct);
      if (state) {
        await ctx.db.patch(state._id, {
          dueDay: scheduled.dueDay,
          intervalDays: scheduled.intervalDays,
          successes: scheduled.successes,
          misses: correct ? state.misses : state.misses + 1,
          lastAnsweredAt: now,
          lastCorrect: correct,
          ...(correct ? {} : { lastMissedAt: now }),
        });
      } else {
        await ctx.db.insert("habitItemState", {
          userId: ctx.user._id,
          itemId: item._id,
          introducedAt: now,
          dueDay: scheduled.dueDay,
          intervalDays: scheduled.intervalDays,
          successes: scheduled.successes,
          misses: correct ? 0 : 1,
          lastAnsweredAt: now,
          lastCorrect: correct,
          ...(correct ? {} : { lastMissedAt: now }),
        });
      }
    }

    const practiced = session.practiced.includes(item.prompt) ? session.practiced : [...session.practiced, item.prompt];
    await ctx.db.patch(session._id, {
      correct: session.correct + (correct ? 1 : 0),
      answered: session.answered + 1,
    });
    const updated = (await ctx.db.get(session._id))!;
    await finishIfLast(ctx, updated, practiced, now);

    return {
      correct,
      expected: side.answer,
      session: await viewOf(ctx, ctx.user, now),
    };
  },
});

/** Turns the optional review streak on. Today's finished review counts. */
export const enableStreak = userMutation({
  args: {},
  handler: async (ctx) => {
    const now = Date.now();
    const day = dayKey(now);
    const existing = await streakOf(ctx, ctx.user._id);
    if (existing) await ctx.db.patch(existing._id, { enabled: true });
    else {
      await ctx.db.insert("habitStreaks", { userId: ctx.user._id, enabled: true, current: 0, best: 0, freezes: 0 });
    }
    const session = await sessionOf(ctx, ctx.user._id, day);
    if (session?.finishedAt !== undefined) await applyStreak(ctx, ctx.user._id, day);
    return await viewOf(ctx, ctx.user, now);
  },
});

/** Turns the single review reminder off. Recorded so a mute can be measured. */
export const muteReminder = userMutation({
  args: { on: v.boolean() },
  handler: async (ctx, { on }) => {
    const prefs = await prefsOf(ctx, ctx.user._id);
    const patch = on ? { reminderOn: true } : { reminderOn: false, mutedAt: Date.now() };
    if (prefs) await ctx.db.patch(prefs._id, patch);
    else await ctx.db.insert("habitPrefs", { userId: ctx.user._id, ...patch });
    return await viewOf(ctx, ctx.user, Date.now());
  },
});

const SETTLE_PAGE = 200;

/** Covers yesterday with a review freeze, or drops the review streak to 0. */
export const settleStreaks = internalMutation({
  args: {},
  handler: async (ctx) => {
    const yesterday = addDays(dayKey(Date.now()), -1);
    const rows = await ctx.db
      .query("habitStreaks")
      .withIndex("by_covered", (q) => q.gte("coveredThrough", "").lt("coveredThrough", yesterday))
      .take(SETTLE_PAGE);
    for (const row of rows) {
      const next = settleReview(asStreak(row)!, yesterday);
      await ctx.db.patch(row._id, {
        current: next.current,
        freezes: next.freezes,
        coveredThrough: next.coveredThrough,
        ...(next.abandoned ? { abandonedAt: Date.now() } : {}),
      });
    }
    if (rows.length === SETTLE_PAGE) await ctx.scheduler.runAfter(0, internal.habit.settleStreaks, {});
  },
});
