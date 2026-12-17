import { ConvexError, v } from "convex/values";

import { noteActivity } from "./lib/activity";
import { checkSolveBadges } from "./lib/badges";
import { publicQuery, userMutation } from "./lib/functions";
import { recordLessonSolve } from "./lib/learn";
import { isListed } from "./lib/problems";
import { gradeSchema } from "./lib/schemaJudge";
import { awardXp, SOLVE_XP, solveKey } from "./lib/xp";

const MAX_SOURCE_BYTES = 64 * 1024;
const SUBMIT_COOLDOWN_MS = 3000;

/**
 * Checks a schema answer without recording it, so Run works before sign-in.
 * The target stays on the server when the picture is hidden.
 */
export const grade = publicQuery({
  args: { slug: v.string(), source: v.string() },
  handler: async (ctx, { slug, source }) => {
    const problem = await ctx.db
      .query("problems")
      .withIndex("by_slug", (q) => q.eq("slug", slug))
      .unique();
    if (!problem || !isListed(problem) || problem.judge.mode !== "schema") throw new ConvexError("PROBLEM_NOT_FOUND");
    if (new TextEncoder().encode(source).length > MAX_SOURCE_BYTES) throw new ConvexError("SOURCE_TOO_LONG");
    return gradeSchema(problem.judge.target, source, problem.judge.edit);
  },
});

/**
 * Records a schema Submit. The verdict is graded here, from the source, and
 * an accepted one gives solve XP once (keyed "solve:<slug>:schema").
 * Practice only: never the daily, weekly, 1v1 or Territory.
 */
export const submit = userMutation({
  args: { slug: v.string(), source: v.string() },
  handler: async (ctx, { slug, source }) => {
    const problem = await ctx.db
      .query("problems")
      .withIndex("by_slug", (q) => q.eq("slug", slug))
      .unique();
    if (!problem || !isListed(problem) || problem.judge.mode !== "schema") throw new ConvexError("PROBLEM_NOT_FOUND");
    if (new TextEncoder().encode(source).length > MAX_SOURCE_BYTES) throw new ConvexError("SOURCE_TOO_LONG");

    const last = await ctx.db
      .query("schemaSubmissions")
      .withIndex("by_user_problem", (q) => q.eq("userId", ctx.user._id).eq("problemId", problem._id))
      .order("desc")
      .first();
    if (last && Date.now() - last._creationTime < SUBMIT_COOLDOWN_MS) throw new ConvexError("SUBMIT_COOLDOWN");

    const verdict = gradeSchema(problem.judge.target, source, problem.judge.edit);
    const accepted = verdict.passed === verdict.total;
    const submissionId = await ctx.db.insert("schemaSubmissions", {
      userId: ctx.user._id,
      problemId: problem._id,
      problemVersion: problem.version,
      source,
      passed: verdict.passed,
      total: verdict.total,
      accepted,
    });
    if (!accepted) return { accepted, xp: null, badges: [], levelReached: null, learn: null, verdict };
    await noteActivity(ctx, ctx.user._id, Date.now());

    const amount = SOLVE_XP[problem.difficulty];
    const xp = await awardXp(ctx, { userId: ctx.user._id, key: solveKey(slug, "schema"), source: "solve", amount });
    const badges = [...xp.badges, ...(await checkSolveBadges(ctx, ctx.user._id, problem))];
    const learn = await recordLessonSolve(ctx, ctx.user._id, problem._id);
    if (learn) badges.push(...learn.badges);
    await ctx.db.patch(submissionId, {
      xpAwarded: xp.awarded ? amount : undefined,
      badgesEarned: badges.length ? badges : undefined,
    });
    return {
      accepted,
      xp: (xp.awarded ? amount : 0) + (learn?.xp ?? 0),
      badges,
      levelReached: learn?.levelUp ?? (xp.awarded ? xp.levelUp : undefined) ?? null,
      learn: learn ? { lessons: learn.lessons, modules: learn.modules } : null,
      verdict,
    };
  },
});
