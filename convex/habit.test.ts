// @vitest-environment node
// Daily review: the short habit session. The existing daily challenge is
// unchanged; these tests only cover review items, due dates and done-today.
import { describe, expect, it } from "vitest";

import { api, internal } from "./_generated/api";
import { identity, setup } from "./test.setup";

type T = ReturnType<typeof setup>;

async function seedLesson(t: T, slug: string, tutorial = false) {
  await t.mutation(internal.learn.seedLesson, {
    slug,
    title: slug,
    summary: slug,
    body: `# ${slug}`,
    tutorial,
    exercises: [],
  });
}

async function seedItem(
  t: T,
  slug: string,
  lessonSlug: string,
  order: number,
  prompt: string,
  answer: string,
) {
  await t.mutation(internal.habit.seedItem, {
    slug,
    lessonSlug,
    order,
    prompt,
    answer,
    accept: [],
    form: "type",
    teach: `Remember: ${answer}`,
    replay: {
      prompt: `${prompt} (again)`,
      answer,
      accept: [],
      form: "type",
    },
  });
}

async function player(t: T, name: string) {
  const userId = await t.withIdentity(identity(`user_${name}`, { name })).mutation(api.user.ensureUser);
  return { userId, as: t.withIdentity(identity(`user_${name}`)) };
}

async function seedStarter(t: T) {
  await seedLesson(t, "pb-values-and-variables");
  await seedItem(t, "one", "pb-values-and-variables", 1, "What is 7 % 2?", "1");
  await seedItem(t, "two", "pb-values-and-variables", 2, "How is 42 different from \"42\"?", "number and text");
}

describe("today", () => {
  it("is public and empty when signed out", async () => {
    const t = setup();
    const view = await t.query(api.habit.today);
    expect(view.signedIn).toBe(false);
    expect(view.step).toBeNull();
  });
});

describe("start", () => {
  it("refuses signed-out callers", async () => {
    const t = setup();
    await expect(t.mutation(api.habit.start)).rejects.toThrowError("UNAUTHENTICATED");
  });

  it("opens day one on the first starter item, teaching then checking", async () => {
    const t = setup();
    await seedStarter(t);
    const ada = await player(t, "ada");
    const view = await ada.as.mutation(api.habit.start);
    expect(view.step?.kind).toBe("teach");
    expect(view.step?.prompt).toBe("What is 7 % 2?");
    expect(view.step?.answer).toBe("1");
    expect(view.remaining).toBe(2);

    const afterTeach = await ada.as.mutation(api.habit.continueTeach);
    expect(afterTeach.step?.kind).toBe("check");
    expect(afterTeach.step?.answer).toBeNull();

    const graded = await ada.as.mutation(api.habit.answer, { given: "1" });
    expect(graded.correct).toBe(true);
    expect(graded.session.done).toBe(true);
    expect(graded.session.practiced).toEqual(["What is 7 % 2?"]);
  });

  it("resumes the same queue if the player leaves", async () => {
    const t = setup();
    await seedStarter(t);
    const ada = await player(t, "ada");
    await ada.as.mutation(api.habit.start);
    const again = await ada.as.mutation(api.habit.start);
    expect(again.step?.kind).toBe("teach");
    expect(again.remaining).toBe(2);
  });
});

describe("replay grading", () => {
  it("grades a replay against the replay answer, not the original phrase", async () => {
    const t = setup();
    await seedLesson(t, "pb-values-and-variables");
    await t.mutation(internal.habit.seedItem, {
      slug: "null-unknown",
      lessonSlug: "pb-values-and-variables",
      order: 1,
      prompt: "Null means the value is ___.",
      answer: "unknown",
      accept: [],
      form: "blank",
      teach: "Null means unknown.",
      replay: {
        prompt: "Is null the same as zero?",
        answer: "no",
        accept: [],
        form: "choice",
        choices: ["yes", "no"],
      },
    });
    const ada = await player(t, "ada");
    await ada.as.mutation(api.habit.start);
    await ada.as.mutation(api.habit.continueTeach);
    await ada.as.mutation(api.habit.answer, { given: "wrong" });
    await t.run(async (ctx) => {
      for (const session of await ctx.db.query("habitSessions").collect()) await ctx.db.delete(session._id);
      for (const state of await ctx.db.query("habitItemState").collect()) {
        await ctx.db.patch(state._id, { dueDay: "2099-01-01", lastMissedAt: Date.now() });
      }
    });
    const next = await ada.as.mutation(api.habit.start);
    expect(next.step).toMatchObject({
      kind: "replay",
      prompt: "Is null the same as zero?",
      form: "choice",
      choices: ["yes", "no"],
    });
    const graded = await ada.as.mutation(api.habit.answer, { given: "no" });
    expect(graded.correct).toBe(true);
    expect(graded.expected).toBe("no");
  });
});

describe("recall", () => {
  it("asks yesterday's item today and hides Pro lesson items from a free player", async () => {
    const t = setup();
    await seedStarter(t);
    await seedLesson(t, "paid");
    await t.mutation(internal.learn.seedRoadmap, {
      slug: "programming-basics",
      title: "Programming basics",
      summary: "",
      intro: "Hi",
      order: 1,
      modules: [
        { slug: "free", title: "Free", summary: "", free: true, lessons: ["pb-values-and-variables"] },
        { slug: "paid", title: "Paid", summary: "", free: false, lessons: ["paid"] },
      ],
    });
    await seedItem(t, "secret", "paid", 3, "Secret?", "no");

    const ada = await player(t, "ada");
    await ada.as.mutation(api.habit.start);
    await ada.as.mutation(api.habit.continueTeach);
    await ada.as.mutation(api.habit.answer, { given: "1" });

    await t.run(async (ctx) => {
      const session = await ctx.db.query("habitSessions").first();
      if (session) await ctx.db.patch(session._id, { day: "2026-12-18" });
      const state = await ctx.db.query("habitItemState").first();
      if (state) await ctx.db.patch(state._id, { dueDay: "2026-12-19" });
    });

    // Force "today" by rewriting the stored day is not enough: start uses Date.now().
    // Move the due day into the past so the next start treats the item as due.
    await t.run(async (ctx) => {
      const sessions = await ctx.db.query("habitSessions").collect();
      for (const session of sessions) await ctx.db.delete(session._id);
      const state = await ctx.db.query("habitItemState").first();
      if (state) await ctx.db.patch(state._id, { dueDay: "2000-01-01" });
    });

    const next = await ada.as.mutation(api.habit.start);
    expect(next.step?.kind).toBe("recall");
    expect(next.step?.prompt).toBe("What is 7 % 2?");
    expect(next.step?.answer).toBeNull();
    expect(next.step?.lessonSlug).toBe("pb-values-and-variables");

    const graded = await ada.as.mutation(api.habit.answer, { given: "nope" });
    expect(graded.correct).toBe(false);
    expect(graded.expected).toBe("1");
  });

  it("does not introduce a Pro lesson item to a free player", async () => {
    const t = setup();
    await seedStarter(t);
    await seedLesson(t, "paid");
    await t.mutation(internal.learn.seedRoadmap, {
      slug: "programming-basics",
      title: "Programming basics",
      summary: "",
      intro: "Hi",
      order: 1,
      modules: [
        { slug: "free", title: "Free", summary: "", free: true, lessons: ["pb-values-and-variables"] },
        { slug: "paid", title: "Paid", summary: "", free: false, lessons: ["paid"] },
      ],
    });
    await seedItem(t, "secret", "paid", 3, "Secret?", "no");
    const ada = await player(t, "ada");
    await ada.as.mutation(api.habit.start);
    await ada.as.mutation(api.habit.continueTeach);
    await ada.as.mutation(api.habit.answer, { given: "1" });
    await t.run(async (ctx) => {
      for (const session of await ctx.db.query("habitSessions").collect()) await ctx.db.delete(session._id);
      for (const state of await ctx.db.query("habitItemState").collect()) {
        await ctx.db.patch(state._id, { dueDay: "2099-01-01" });
      }
    });
    const next = await ada.as.mutation(api.habit.start);
    expect(next.step?.prompt).not.toBe("Secret?");
    expect(next.step?.lessonSlug).not.toBe("paid");
  });
});

describe("account deletion", () => {
  it("removes review progress and leaves the item catalog", async () => {
    const t = setup();
    await seedStarter(t);
    const ada = await player(t, "ada");
    await ada.as.mutation(api.habit.start);
    await t.mutation(internal.user.deleteFromClerk, { clerkId: "user_ada" });
    const leftover = await t.run(async (ctx) => ({
      states: await ctx.db.query("habitItemState").collect(),
      sessions: await ctx.db.query("habitSessions").collect(),
      items: await ctx.db.query("habitItems").collect(),
    }));
    expect(leftover.states).toEqual([]);
    expect(leftover.sessions).toEqual([]);
    expect(leftover.items.length).toBe(2);
  });
});

describe("streak and reminder", () => {
  it("keeps the review streak off until the player turns it on, then counts today's finish", async () => {
    const t = setup();
    await seedStarter(t);
    const ada = await player(t, "ada");
    await ada.as.mutation(api.habit.start);
    await ada.as.mutation(api.habit.continueTeach);
    const finished = await ada.as.mutation(api.habit.answer, { given: "1" });
    expect(finished.session).toMatchObject({ signedIn: true, streak: null });

    const enabled = await ada.as.mutation(api.habit.enableStreak);
    expect(enabled).toMatchObject({ signedIn: true, streak: { current: 1, best: 1, freezes: 0 } });
  });

  it("records a mute and stops the reminder", async () => {
    const t = setup();
    await seedStarter(t);
    const ada = await player(t, "ada");
    await ada.as.mutation(api.habit.start);
    const muted = await ada.as.mutation(api.habit.muteReminder, { on: false });
    expect(muted).toMatchObject({ signedIn: true, reminderOn: false, reminder: false, measures: { reminderMuted: true } });
  });

  it("settles a missed review day with a freeze, or drops the streak", async () => {
    const t = setup();
    const ada = await player(t, "ada");
    await t.run(async (ctx) => {
      await ctx.db.insert("habitStreaks", {
        userId: ada.userId,
        enabled: true,
        current: 3,
        best: 3,
        freezes: 1,
        coveredThrough: "2000-01-01",
      });
    });
    await t.mutation(internal.habit.settleStreaks);
    const afterFreeze = await t.run(async (ctx) => ctx.db.query("habitStreaks").unique());
    expect(afterFreeze).toMatchObject({ current: 3, freezes: 0 });

    await t.run(async (ctx) => {
      const row = await ctx.db.query("habitStreaks").unique();
      if (row) await ctx.db.patch(row._id, { coveredThrough: "2000-01-02" });
    });
    await t.mutation(internal.habit.settleStreaks);
    const afterMiss = await t.run(async (ctx) => ctx.db.query("habitStreaks").unique());
    expect(afterMiss?.current).toBe(0);
    expect(afterMiss?.abandonedAt).toBeTypeOf("number");
  });

  it("deletes the review streak and reminder preference with the account", async () => {
    const t = setup();
    await seedStarter(t);
    const ada = await player(t, "ada");
    await ada.as.mutation(api.habit.start);
    await ada.as.mutation(api.habit.enableStreak);
    await ada.as.mutation(api.habit.muteReminder, { on: false });
    await t.mutation(internal.user.deleteFromClerk, { clerkId: "user_ada" });
    const leftover = await t.run(async (ctx) => ({
      streaks: await ctx.db.query("habitStreaks").collect(),
      prefs: await ctx.db.query("habitPrefs").collect(),
    }));
    expect(leftover.streaks).toEqual([]);
    expect(leftover.prefs).toEqual([]);
  });
});
