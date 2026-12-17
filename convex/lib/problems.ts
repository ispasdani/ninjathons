import type { Doc, Id } from "../_generated/dataModel";
import type { QueryCtx } from "../_generated/server";
import { LANGUAGES, problemLanguages } from "../judge/languages";
import { weekKey } from "./days";

/**
 * What the solve view and the duel screen get of a problem, with starter code
 * per language. Hidden tests live in problemTests and are never part of it.
 */
export function problemView(problem: Doc<"problems">) {
  const judge = problem.judge;
  // Pools and pages keep HTML and CSS challenges away from here (isCodeProblem).
  if (judge.mode !== "function" && judge.mode !== "stdio") {
    throw new Error(`${problem.slug} is not a code problem`);
  }
  const languages = problemLanguages(problem.languages).map((id) => ({
    id,
    label: LANGUAGES[id].label,
    version: LANGUAGES[id].version,
    starterCode:
      judge.mode === "function"
        ? LANGUAGES[id].starterCode(judge.signature)
        : LANGUAGES[id].stdioTemplate,
    timeLimitMs: Math.round(problem.limits.timeMs * LANGUAGES[id].timeMultiplier),
  }));
  return {
    _id: problem._id,
    slug: problem.slug,
    title: problem.title,
    statement: problem.statement,
    difficulty: problem.difficulty,
    tags: problem.tags,
    mode: judge.mode,
    examples: problem.examples,
    hints: problem.hints,
    memoryLimitMb: problem.limits.memoryMb,
    languages,
  };
}

/**
 * What the solve view gets of an HTML and CSS challenge (decisions §17): the
 * target, starter files and checks are all public, since the browser judges.
 */
export function webView(problem: Doc<"problems">) {
  const judge = problem.judge;
  if (judge.mode !== "web") throw new Error(`${problem.slug} isn't an HTML and CSS challenge`);
  return {
    _id: problem._id,
    slug: problem.slug,
    title: problem.title,
    statement: problem.statement,
    difficulty: problem.difficulty,
    tags: problem.tags,
    mode: judge.mode,
    hints: problem.hints,
    version: problem.version,
    edit: judge.edit,
    target: judge.target,
    starter: judge.starter,
    checks: judge.checks,
    viewports: judge.viewports,
  };
}

/**
 * What the solve view gets of a schema problem. The target DBML is included
 * only when the picture is meant to be seen; the grade query reads it either way.
 */
export function schemaView(problem: Doc<"problems">) {
  const judge = problem.judge;
  if (judge.mode !== "schema") throw new Error(`${problem.slug} isn't a schema problem`);
  return {
    _id: problem._id,
    slug: problem.slug,
    title: problem.title,
    statement: problem.statement,
    difficulty: problem.difficulty,
    tags: problem.tags,
    mode: judge.mode,
    hints: problem.hints,
    version: problem.version,
    edit: judge.edit,
    showTarget: judge.showTarget,
    starter: judge.starter,
    target: judge.showTarget ? judge.target : null,
  };
}

/** A problem the code runner judges: function or full-program, not web or schema. */
export function isCodeProblem(problem: Doc<"problems">) {
  return problem.judge.mode === "function" || problem.judge.mode === "stdio";
}

/**
 * Whether players can see and solve a problem: not a draft, and not in a
 * weekly set that hasn't started (decisions §15). Every public read checks it.
 */
export function isListed(problem: Doc<"problems">) {
  return problem.status !== "draft" && !problem.unreleased;
}

/**
 * Problems of weekly sets not finished at `time` (unstarted, or running that
 * week). The daily never picks them, so a daily can't give a set away.
 */
export async function unfinishedWeeklyProblems(ctx: QueryCtx, time: number) {
  const week = weekKey(time);
  const held = new Set<Id<"problems">>();
  for (const set of await ctx.db.query("weeklySets").collect()) {
    if (set.week === undefined || set.week >= week) for (const id of set.problemIds) held.add(id);
  }
  return held;
}
