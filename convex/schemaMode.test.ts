// @vitest-environment node
// Schema problems: the server grades the source, an accepted Submit gives
// solve XP once and counts for lessons, and the code runner and the daily
// never see them.
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { api, internal } from "./_generated/api";
import { identity, setup } from "./test.setup";

type T = ReturnType<typeof setup>;

const target = "Table notes {\n  id integer [pk]\n  title text [not null]\n}\n";
const answer = target;
const wrong = "Table notes {\n  id integer [pk]\n  title integer\n}\n";

async function seedSchema(t: T) {
  const file = await t.run((ctx) => ctx.storage.store(new Blob(["[]"])));
  await t.mutation(internal.problems.seed, {
    problem: {
      slug: "schema-one",
      title: "Notes",
      statement: "…",
      difficulty: "easy",
      tags: ["databases"],
      judge: { mode: "schema", edit: "dbml", showTarget: false, target, starter: "" },
      checker: { kind: "exact" },
      examples: [],
      limits: { timeMs: 1000, memoryMb: 64 },
      languages: [],
      pool: "practice",
      version: 1,
      hints: [],
      status: "beta",
    },
    tests: { file, count: 0 },
  });
}

async function player(t: T, name: string) {
  const userId = await t.withIdentity(identity(`user_${name}`, { name })).mutation(api.user.ensureUser);
  return { userId, as: t.withIdentity(identity(`user_${name}`)) };
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-12-17T10:00:00Z"));
});
afterEach(() => vi.useRealTimers());

describe("schema problems", () => {
  it("give solve XP once for an accepted Submit, keyed apart from the code languages", async () => {
    const t = setup();
    await seedSchema(t);
    const ada = await player(t, "ada");

    const missed = await ada.as.mutation(api.schemaMode.submit, { slug: "schema-one", source: wrong });
    expect(missed.accepted).toBe(false);
    expect(missed.verdict.passed).toBeLessThan(missed.verdict.total);

    vi.advanceTimersByTime(5000);
    const right = await ada.as.mutation(api.schemaMode.submit, { slug: "schema-one", source: answer });
    expect(right).toMatchObject({ accepted: true, xp: 10 });
    expect(right.badges).toContain("first-solve");
    const keys = await t.run(async (ctx) => (await ctx.db.query("xpLedger").collect()).map((entry) => entry.key));
    expect(keys).toEqual(["solve:schema-one:schema"]);

    vi.advanceTimersByTime(5000);
    expect(await ada.as.mutation(api.schemaMode.submit, { slug: "schema-one", source: answer })).toMatchObject({
      accepted: true,
      xp: 0,
    });
    const library = await ada.as.query(api.problems.library, {});
    expect(library).toEqual([expect.objectContaining({ slug: "schema-one", mode: "schema", status: "solved" })]);
  });

  it("hides the target, refuses the code runner, and is never the daily", async () => {
    const t = setup();
    await seedSchema(t);
    const ada = await player(t, "ada");
    const view = await t.query(api.problems.getBySlug, { slug: "schema-one" });
    expect(view).toMatchObject({ mode: "schema", showTarget: false, target: null });

    const graded = await t.query(api.schemaMode.grade, { slug: "schema-one", source: answer });
    expect(graded.passed).toBe(graded.total);

    await ada.as.mutation(api.schemaMode.submit, { slug: "schema-one", source: wrong });
    await expect(ada.as.mutation(api.schemaMode.submit, { slug: "schema-one", source: answer })).rejects.toThrow(
      "SUBMIT_COOLDOWN",
    );
    await expect(
      ada.as.mutation(api.submissions.create, {
        slug: "schema-one",
        language: "javascript",
        source: "",
        kind: "submit",
      }),
    ).rejects.toThrow("LANGUAGE_NOT_ALLOWED");

    await t.mutation(internal.learn.seedLesson, {
      slug: "schema-intro",
      title: "Schema intro",
      summary: "",
      body: "…",
      tutorial: true,
      exercises: ["schema-one"],
    });
    await ada.as.mutation(api.learn.open, { slug: "schema-intro" });
    vi.advanceTimersByTime(5000);
    const result = await ada.as.mutation(api.schemaMode.submit, { slug: "schema-one", source: answer });
    expect(result.learn?.lessons).toEqual([{ slug: "schema-intro", title: "Schema intro" }]);

    await t.mutation(internal.daily.pick, {});
    expect(await t.run((ctx) => ctx.db.query("dailyChallenges").collect())).toEqual([]);
  });
});
