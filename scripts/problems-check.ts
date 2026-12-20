/**
 * npm run problems:check [slug ...]
 *
 * For every problem folder: validates problem.json and the tests, runs each
 * reference solution through the generated drivers and requires Accepted, and
 * requires every wrong-* solution to fail and every slow-* one to time out.
 * Runs code in the runner image, or with the local Node.js and Python
 * (scripts/lib/local-runner.ts). With no slugs, also checks the weekly sets
 * (weekly/, scripts/lib/weekly.ts) and the lessons and roadmaps (learn/,
 * scripts/lib/learn.ts).
 */
import { judgeSubmission } from "../convex/judge/judge";
import { LANGUAGES, problemLanguages } from "../convex/judge/languages";
import { gradeSchema } from "../convex/lib/schemaJudge";
import { closeBrowser, judgeInBrowser } from "./lib/browser";
import { checkLearn, checkRecall, loadLessons, loadRecall, loadRoadmaps } from "./lib/learn";
import { localRunner } from "./lib/local-runner";
import { allTests, checkTestTypes, generateTests, listProblemDirs, loadProblem, type Problem } from "./lib/problems";
import { isSchemaProblemDir, loadSchemaProblem, type SchemaProblem } from "./lib/schema-problems";
import { isWebProblemDir, loadWebProblem, type WebProblem } from "./lib/web-problems";
import { checkWeeklySets, loadWeeklySets } from "./lib/weekly";

const MIN_HIDDEN = 10;
const MAX_EXAMPLE_BYTES = 16 * 1024;

async function checkProblem(problem: Problem): Promise<string[]> {
  const errors = checkTestTypes(problem);
  const { meta } = problem;
  const languages = problemLanguages(meta.languages);

  if (problem.examples.length === 0) errors.push("needs at least one example");
  for (const [i, ex] of problem.examples.entries()) {
    if (ex.input.length + ex.expected.length > MAX_EXAMPLE_BYTES) errors.push(`examples[${i}] is too big to show (16 KB max)`);
  }
  const hiddenCount = problem.hidden.length + problem.generatedInputs.length;
  if (hiddenCount < MIN_HIDDEN) errors.push(`needs at least ${MIN_HIDDEN} hidden tests, has ${hiddenCount}`);
  if (problem.hints.length === 0) errors.push("needs at least one hint in hints.md");

  const references = problem.solutions.filter((s) => s.kind === "reference");
  if (references.length === 0) errors.push("needs a solutions/reference.<ext>");
  if (!problem.solutions.some((s) => s.kind === "wrong")) errors.push("needs at least one solutions/wrong-*.<ext>");
  for (const s of problem.solutions) {
    if (!languages.includes(s.language)) errors.push(`${s.file}: ${s.language} isn't one of the problem's languages`);
  }
  if (errors.length) return errors;

  const tests = allTests(problem, await generateTests(problem));
  for (const solution of problem.solutions) {
    const verdict = await judgeSubmission(localRunner, {
      judge: problem.judge,
      checker: meta.checker,
      limits: meta.limits,
      language: solution.language,
      source: solution.source,
      tests,
      stopAtFirstFailure: solution.kind !== "reference",
    });
    const name = solution.file.replace(/\\/g, "/");
    const summary = `${verdict.status}, ${verdict.passed}/${verdict.total} passed, slowest ${verdict.timeMs} ms`;
    if (solution.kind === "reference") {
      if (verdict.status !== "accepted") {
        const failed = verdict.tests.findIndex((t) => t.status !== "accepted");
        errors.push(`${name} should be accepted: ${summary} (first failure: test ${failed}${verdict.tests[failed]?.logs ? `\n${verdict.tests[failed].logs}` : ""})`);
      } else {
        const limit = Math.round(meta.limits.timeMs * LANGUAGES[solution.language].timeMultiplier);
        console.log(`  ✓ ${name}: ${summary} (limit ${limit} ms)`);
        if (verdict.timeMs > limit / 2) {
          console.log(`    ! slowest test uses more than half the limit; consider raising limits.timeMs`);
        }
      }
    } else if (solution.kind === "wrong") {
      if (verdict.status === "accepted") errors.push(`${name} should fail but was accepted: the tests are too weak`);
      else console.log(`  ✓ ${name}: rejected (${summary})`);
    } else {
      if (verdict.status !== "time_limit") errors.push(`${name} should time out: ${summary}`);
      else console.log(`  ✓ ${name}: timed out (${summary})`);
    }
  }
  return errors;
}

/**
 * An HTML and CSS challenge: the reference must match the target, and every
 * wrong-* solution and the starter files must not. A check that matches
 * nothing in the target would pass for anything, so that's an error too.
 */
async function checkWebProblem(problem: WebProblem): Promise<string[]> {
  const errors: string[] = [];
  const { judge } = problem;
  if (judge.checks.length === 0) errors.push("needs at least one check in web/checks.json");
  if (judge.edit.length === 0) errors.push('"edit" needs html, css or both');
  if (judge.viewports.length === 0 || judge.viewports.some((w) => !(w >= 240 && w <= 1600))) {
    errors.push("viewports must be widths from 240 to 1600");
  }
  if (problem.hints.length === 0) errors.push("needs at least one hint in hints.md");
  if (!problem.solutions.some((s) => s.kind === "reference")) errors.push("needs a solutions/reference.html or .css");
  if (!problem.solutions.some((s) => s.kind === "wrong")) errors.push("needs at least one solutions/wrong-*.html or .css");
  if (errors.length) return errors;

  const itself = await judgeInBrowser(judge, judge.target);
  for (const r of itself.results) if (!r.ok) errors.push(`the target fails its own check ${r.selector}: ${r.message}`);
  const empty = await judgeInBrowser(judge, { html: "", css: "" });
  for (const [i, r] of empty.results.entries()) {
    if (r.ok && i < judge.checks.length) errors.push(`check ${r.selector} matches nothing in the target, so anything passes it`);
  }

  const starter = await judgeInBrowser(judge, judge.starter);
  if (starter.passed === starter.total) errors.push("the starter files already pass every check");
  else console.log(`  ✓ starter: rejected (${starter.passed}/${starter.total} checks)`);
  for (const solution of problem.solutions) {
    const verdict = await judgeInBrowser(judge, solution.files);
    const summary = `${verdict.passed}/${verdict.total} checks`;
    if (solution.kind === "reference") {
      if (verdict.passed !== verdict.total) {
        const failed = verdict.results.filter((r) => !r.ok).map((r) => `${r.message} (${r.viewport}px)`);
        errors.push(`${solution.name} should pass: ${summary}\n    ${failed.join("\n    ")}`);
      } else console.log(`  ✓ ${solution.name}: accepted (${summary})`);
    } else if (verdict.passed === verdict.total) {
      errors.push(`${solution.name} should fail but passed: the checks are too weak`);
    } else console.log(`  ✓ ${solution.name}: rejected (${summary})`);
  }
  return errors;
}

/** The reference must match the target model; the starter and every wrong answer must not. */
function checkSchemaProblem(problem: SchemaProblem): string[] {
  const errors: string[] = [];
  if (problem.hints.length === 0) errors.push("needs at least one hint in hints.md");
  if (!problem.solutions.some((solution) => solution.kind === "reference")) {
    errors.push("needs a solutions/reference.dbml or .sql");
  }
  if (!problem.solutions.some((solution) => solution.kind === "wrong")) {
    errors.push("needs at least one solutions/wrong-* file");
  }
  if (errors.length) return errors;

  let starter: ReturnType<typeof gradeSchema>;
  try {
    starter = gradeSchema(problem.judge.target, problem.judge.starter, problem.judge.edit);
  } catch (error) {
    return [(error as Error).message];
  }
  if (starter.passed === starter.total) errors.push("the starter already matches the target");
  else console.log(`  ✓ starter: rejected (${starter.passed}/${starter.total} checks)`);

  for (const solution of problem.solutions) {
    const verdict = gradeSchema(problem.judge.target, solution.source, problem.judge.edit);
    const summary = `${verdict.passed}/${verdict.total} checks`;
    if (solution.kind === "reference") {
      if (verdict.passed !== verdict.total) {
        const failed = verdict.results.filter((result) => !result.ok).flatMap((result) => result.messages);
        errors.push(`${solution.name} should pass: ${summary}\n    ${failed.join("\n    ")}`);
      } else console.log(`  ✓ ${solution.name}: accepted (${summary})`);
    } else if (verdict.passed === verdict.total) {
      errors.push(`${solution.name} should fail but passed`);
    } else console.log(`  ✓ ${solution.name}: rejected (${summary})`);
  }
  return errors;
}

async function main() {
  const dirs = listProblemDirs(process.argv.slice(2));
  if (dirs.length === 0) {
    console.error("No problem folders found.");
    process.exit(1);
  }
  let failed = 0;
  for (const dir of dirs) {
    console.log(`${dir.replace(/\\/g, "/")}`);
    let errors: string[];
    try {
      if (isWebProblemDir(dir)) errors = await checkWebProblem(loadWebProblem(dir));
      else if (isSchemaProblemDir(dir)) errors = checkSchemaProblem(loadSchemaProblem(dir));
      else errors = await checkProblem(loadProblem(dir));
    } catch (error) {
      errors = [(error as Error).message];
    }
    for (const error of errors) console.log(`  ✗ ${error}`);
    if (errors.length) failed++;
  }
  await closeBrowser();
  console.log(failed ? `\n${failed} of ${dirs.length} problems failed.` : `\nAll ${dirs.length} problems passed.`);

  // The weekly sets, when checking everything.
  let setErrors: string[] = [];
  if (process.argv.length <= 2) {
    try {
      const sets = loadWeeklySets();
      setErrors = checkWeeklySets(sets);
      for (const error of setErrors) console.log(`  ✗ ${error}`);
      if (!setErrors.length) console.log(`All ${sets.length} weekly sets passed.`);
    } catch (error) {
      setErrors = [(error as Error).message];
      console.log(`  ✗ ${setErrors[0]}`);
    }
  }

  // And the lessons and roadmaps.
  let learnErrors: string[] = [];
  if (process.argv.length <= 2) {
    try {
      const lessons = loadLessons();
      const roadmaps = loadRoadmaps();
      const recall = loadRecall();
      learnErrors = [...checkLearn(lessons, roadmaps), ...checkRecall(lessons, recall)];
      for (const error of learnErrors) console.log(`  ✗ ${error}`);
      if (!learnErrors.length) {
        console.log(`All ${lessons.length} ${lessons.length === 1 ? "lesson" : "lessons"} and ${roadmaps.length} ${roadmaps.length === 1 ? "roadmap" : "roadmaps"} passed.`);
        if (recall.length) console.log(`All ${recall.length} review items passed.`);
      }
    } catch (error) {
      learnErrors = [(error as Error).message];
      console.log(`  ✗ ${learnErrors[0]}`);
    }
  }
  process.exit(failed || setErrors.length || learnErrors.length ? 1 : 0);
}

void main();
