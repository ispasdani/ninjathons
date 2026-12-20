import { defineTable } from "convex/server";
import { v } from "convex/values";

// Daily review items (the short habit loop). Each item belongs to a lesson:
// a prompt the learner produces, the answer shown after the attempt, and a
// changed form used when a recent miss is replayed.
export const habitItems = defineTable({
  slug: v.string(),
  lessonSlug: v.string(),
  order: v.number(),
  prompt: v.string(),
  answer: v.string(),
  accept: v.array(v.string()),
  replayPrompt: v.string(),
  teach: v.string(),
  status: v.union(v.literal("published"), v.literal("archived")),
})
  .index("by_slug", ["slug"])
  .index("by_lesson", ["lessonSlug", "order"])
  .index("by_order", ["order"]);

// A player's memory of one item: introduced, then due again on a later UTC day.
export const habitItemState = defineTable({
  userId: v.id("users"),
  itemId: v.id("habitItems"),
  introducedAt: v.number(),
  dueDay: v.string(),
  intervalDays: v.number(),
  successes: v.number(),
  misses: v.number(),
  lastAnsweredAt: v.optional(v.number()),
  lastMissedAt: v.optional(v.number()),
  lastCorrect: v.optional(v.boolean()),
})
  .index("by_user_item", ["userId", "itemId"])
  .index("by_user_due", ["userId", "dueDay"]);

const habitStep = v.object({
  itemId: v.id("habitItems"),
  kind: v.union(v.literal("teach"), v.literal("check"), v.literal("recall"), v.literal("replay")),
});

// One short session per player per UTC day. The queue is built when the
// session starts and stays put if they leave and come back.
export const habitSessions = defineTable({
  userId: v.id("users"),
  day: v.string(),
  startedAt: v.number(),
  finishedAt: v.optional(v.number()),
  steps: v.array(habitStep),
  index: v.number(),
  correct: v.number(),
  answered: v.number(),
  practiced: v.array(v.string()),
})
  .index("by_user_day", ["userId", "day"])
  .index("by_user", ["userId"]);

// Optional review streak, separate from the daily-challenge streak.
export const habitStreaks = defineTable({
  userId: v.id("users"),
  enabled: v.boolean(),
  current: v.number(),
  best: v.number(),
  freezes: v.number(),
  coveredThrough: v.optional(v.string()),
  abandonedAt: v.optional(v.number()),
})
  .index("by_user", ["userId"])
  .index("by_covered", ["coveredThrough"]);

// Reminder preference and the clock for the single 23.5-hour reminder.
export const habitPrefs = defineTable({
  userId: v.id("users"),
  reminderOn: v.boolean(),
  firstPracticeAt: v.optional(v.number()),
  mutedAt: v.optional(v.number()),
}).index("by_user", ["userId"]);
