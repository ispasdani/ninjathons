import { describe, expect, it } from "vitest";

import {
  answersMatch,
  onReviewFinished,
  pickDue,
  pickReplays,
  reminderDue,
  scheduleAfter,
  settleReview,
  shouldIntroduce,
  type ReviewStreak,
} from "./habit";

describe("answersMatch", () => {
  it("ignores case, extra spaces and a trailing stop", () => {
    expect(answersMatch("  The First One That Is True. ", "the first one that is true", [])).toBe(true);
    expect(answersMatch("1", "1", ["one"])).toBe(true);
    expect(answersMatch("one", "1", ["one"])).toBe(true);
    expect(answersMatch("2", "1", ["one"])).toBe(false);
    expect(answersMatch("   ", "1", [])).toBe(false);
  });
});

describe("scheduleAfter", () => {
  it("brings a miss back tomorrow and stretches successes to 1, 3, then 7 days", () => {
    expect(scheduleAfter("2026-12-19", 0, true)).toEqual({ intervalDays: 1, dueDay: "2026-12-20", successes: 0 });
    expect(scheduleAfter("2026-12-19", 0, false)).toEqual({ intervalDays: 1, dueDay: "2026-12-20", successes: 1 });
    expect(scheduleAfter("2026-12-20", 1, false)).toEqual({ intervalDays: 3, dueDay: "2026-12-23", successes: 2 });
    expect(scheduleAfter("2026-12-23", 2, false)).toEqual({ intervalDays: 7, dueDay: "2026-12-30", successes: 3 });
  });
});

describe("pickDue", () => {
  it("takes oldest due items and never more than six", () => {
    const items = Array.from({ length: 8 }, (_, i) => ({
      itemId: `i${i}`,
      dueDay: "2026-12-19",
      introducedAt: i,
    }));
    expect(pickDue(items, "2026-12-19").map((item) => item.itemId)).toEqual(["i0", "i1", "i2", "i3", "i4", "i5"]);
    expect(pickDue([{ itemId: "later", dueDay: "2026-12-21", introducedAt: 0 }], "2026-12-19")).toEqual([]);
  });
});

describe("pickReplays", () => {
  it("keeps recent misses that are not already due today", () => {
    const now = Date.parse("2026-12-19T12:00:00Z");
    const misses = [
      { itemId: "old", lastMissedAt: now - 3 * 24 * 60 * 60 * 1000 },
      { itemId: "due", lastMissedAt: now - 1000 },
      { itemId: "recent", lastMissedAt: now - 2000 },
    ];
    expect(pickReplays(misses, new Set(["due"]), now).map((miss) => miss.itemId)).toEqual(["recent"]);
  });
});

describe("shouldIntroduce", () => {
  it("teaches on day one and keeps adding one new item while any remain", () => {
    expect(shouldIntroduce(0, true, true)).toBe(true);
    expect(shouldIntroduce(2, true, false)).toBe(true);
    expect(shouldIntroduce(4, false, false)).toBe(false);
  });
});

describe("review streak", () => {
  it("counts a finished day, earns one freeze at seven, and starts again after a break", () => {
    const start = { enabled: true, current: 0, best: 0, freezes: 0 };
    const day1 = onReviewFinished(start, "2026-12-19");
    expect(day1).toMatchObject({ current: 1, best: 1, coveredThrough: "2026-12-19" });
    const day2 = onReviewFinished(day1, "2026-12-20");
    expect(day2.current).toBe(2);
    expect(onReviewFinished(day2, "2026-12-20").current).toBe(2);

    let week: ReviewStreak = { enabled: true, current: 6, best: 6, freezes: 0, coveredThrough: "2026-12-18" };
    week = onReviewFinished(week, "2026-12-19");
    expect(week).toMatchObject({ current: 7, freezes: 1 });

    const broken = onReviewFinished({ ...day2, coveredThrough: "2026-12-17" }, "2026-12-20");
    expect(broken.current).toBe(1);
  });

  it("uses a freeze for one missed day, otherwise drops the streak to 0", () => {
    const live = { enabled: true, current: 4, best: 4, freezes: 1, coveredThrough: "2026-12-17" };
    expect(settleReview(live, "2026-12-18")).toMatchObject({ current: 4, freezes: 0, coveredThrough: "2026-12-18", abandoned: false });
    expect(settleReview({ ...live, freezes: 0 }, "2026-12-18")).toMatchObject({ current: 0, abandoned: true });
  });
});

describe("reminderDue", () => {
  it("fires once, 23.5 hours after the last first practice, until today is done", () => {
    const practiced = Date.parse("2026-12-19T09:00:00Z");
    expect(reminderDue(practiced, practiced + 23 * 60 * 60 * 1000, false, true)).toBe(false);
    expect(reminderDue(practiced, practiced + 23.5 * 60 * 60 * 1000, false, true)).toBe(true);
    expect(reminderDue(practiced, practiced + 24 * 60 * 60 * 1000, true, true)).toBe(false);
    expect(reminderDue(practiced, practiced + 24 * 60 * 60 * 1000, false, false)).toBe(false);
  });
});
