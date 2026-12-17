/**
 * Schema problems: folders with `"mode": "schema"`. Besides problem.json,
 * statement.md and hints.md:
 *
 *   schema/target.dbml          the model to match (always DBML)
 *   schema/starter.dbml|.sql    what the player starts from (the edit language)
 *   solutions/reference.dbml|.sql
 *   solutions/wrong-*           at least one, in the edit language
 *
 * The reference must match the target, and the starter and every wrong answer
 * must not. Compared by convex/lib/schemaJudge.ts, with no sandbox.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { basename, extname, join } from "node:path";

import { validate } from "convex-helpers/validators";
import { v, type Infer } from "convex/values";

import type { SchemaJudge } from "../../convex/judge/types";
import { difficulty } from "../../convex/schemas/problems";

const schemaProblemFile = v.object({
  slug: v.string(),
  title: v.string(),
  difficulty,
  tags: v.array(v.string()),
  mode: v.literal("schema"),
  edit: v.union(v.literal("dbml"), v.literal("sql")),
  showTarget: v.boolean(),
  status: v.union(v.literal("draft"), v.literal("beta"), v.literal("approved")),
  version: v.number(),
});
export type SchemaProblemFile = Infer<typeof schemaProblemFile>;

export type SchemaSolution = { name: string; kind: "reference" | "wrong"; source: string };

export type SchemaProblem = {
  dir: string;
  meta: SchemaProblemFile;
  judge: SchemaJudge;
  statement: string;
  hints: string[];
  solutions: SchemaSolution[];
};

function read(path: string) {
  if (!existsSync(path)) throw new Error(`${path} is missing`);
  return readFileSync(path, "utf8");
}

function readHints(path: string): string[] {
  if (!existsSync(path)) return [];
  return readFileSync(path, "utf8")
    .split(/^## Hint[^\n]*\n/m)
    .slice(1)
    .map((hint) => hint.trim())
    .filter(Boolean);
}

export function isSchemaProblemDir(dir: string) {
  const json = JSON.parse(readFileSync(join(dir, "problem.json"), "utf8")) as { mode?: string };
  return json.mode === "schema";
}

export function loadSchemaProblem(dir: string): SchemaProblem {
  const raw = JSON.parse(readFileSync(join(dir, "problem.json"), "utf8"));
  if (!validate(schemaProblemFile, raw, { throw: true })) throw new Error("invalid problem.json");
  const meta: SchemaProblemFile = raw;
  if (meta.slug !== basename(dir)) throw new Error(`slug "${meta.slug}" should match the folder name`);

  const ext = meta.edit === "sql" ? "sql" : "dbml";
  const target = read(join(dir, "schema", "target.dbml"));
  const starter = read(join(dir, "schema", `starter.${ext}`));
  const solutionsDir = join(dir, "solutions");
  const solutions: SchemaSolution[] = [];
  if (existsSync(solutionsDir)) {
    for (const file of readdirSync(solutionsDir)) {
      if (extname(file) !== `.${ext}`) continue;
      const name = basename(file, extname(file));
      const kind = name === "reference" ? "reference" : name.startsWith("wrong-") ? "wrong" : null;
      if (kind) solutions.push({ name, kind, source: readFileSync(join(solutionsDir, file), "utf8") });
    }
  }

  return {
    dir,
    meta,
    judge: { mode: "schema", edit: meta.edit, showTarget: meta.showTarget, target, starter },
    statement: read(join(dir, "statement.md")).trim(),
    hints: readHints(join(dir, "hints.md")),
    solutions,
  };
}
