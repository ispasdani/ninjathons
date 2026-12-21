import { defineTable } from "convex/server";
import { v } from "convex/values";

// How the learner answers: a short typed word, a blank in a sentence, or a
// choice. Long free-text phrases are not the daily habit; they go in blank or
// choice so a one-to-three-minute session stays fair.
export const habitForm = v.union(v.literal("type"), v.literal("blank"), v.literal("choice"));

const habitAnswer = {
  prompt: v.string(),
  answer: v.string(),
  accept: v.array(v.string()),
  form: habitForm,
  // Present when form is "choice": two to four options, one of them the answer.
  choices: v.optional(v.array(v.string())),
};

// Daily review items (the short habit loop). Each item belongs to a lesson.
// Teach and check use the top-level fields; a miss is replayed with its own
// prompt and answer so a yes/no replay is never graded against a phrase.
export const habitItems = defineTable({
  slug: v.string(),
  lessonSlug: v.string(),
  order: v.number(),
  ...habitAnswer,
  teach: v.string(),
  replay: v.object(habitAnswer),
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
