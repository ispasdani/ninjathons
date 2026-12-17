"use client";

import { useConvexAuth, useMutation, useQuery } from "convex/react";
import type { FunctionReturnType } from "convex/server";
import { ConvexError } from "convex/values";
import { ArrowLeft, Check, X } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

import { SchemaDiagram } from "@/components/schema/schema-diagram";
import { Button } from "@/components/ui/button";
import { api } from "@/convex/_generated/api";
import { titleForLevel } from "@/convex/lib/levels";
import {
  gradeSchema,
  parseDbml,
  parseSql,
  type SchemaEdit,
  type SchemaModel,
  type SchemaVerdict,
} from "@/convex/lib/schemaJudge";
import { ChallengeChips } from "./challenge-chips";
import { CodeEditor } from "./code-editor";
import { ProblemStatement } from "./problem-statement";
import { Split } from "./split";

type Problem = Extract<NonNullable<FunctionReturnType<typeof api.problems.getBySlug>>, { mode: "schema" }>;
type Outcome = FunctionReturnType<typeof api.schemaMode.submit>;

const ERRORS: Record<string, string> = {
  SOURCE_TOO_LONG: "That schema is over 64 KB.",
  SUBMIT_COOLDOWN: "Wait a few seconds between Submits.",
  PROBLEM_NOT_FOUND: "This problem isn't available.",
  UNAUTHENTICATED: "Sign in to submit.",
};

function readDraft(slug: string): string | null {
  try {
    return localStorage.getItem(`draft:${slug}:schema`);
  } catch {
    return null;
  }
}
function writeDraft(slug: string, value: string) {
  try {
    localStorage.setItem(`draft:${slug}:schema`, value);
  } catch {
    // Storage full or blocked: the draft just isn't kept.
  }
}

function readModel(source: string, edit: SchemaEdit): { model: SchemaModel | null; error: string | null } {
  try {
    return { model: edit === "sql" ? parseSql(source) : parseDbml(source), error: null };
  } catch (error) {
    return { model: null, error: (error as Error).message };
  }
}

/**
 * A schema problem: the statement on the left, the editor on the right, and
 * under it the diagram of what you've written (and the target, when the
 * problem shows it). Run and Submit grade the parsed model.
 */
export function SchemaSolveView({ problem }: { problem: Problem }) {
  const { slug } = problem;
  const { isAuthenticated } = useConvexAuth();
  const submit = useMutation(api.schemaMode.submit);

  const [source, setSource] = useState(problem.starter);
  const [probe, setProbe] = useState<string | null>(null);
  const [local, setLocal] = useState<SchemaVerdict | null>(null);
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const remote = useQuery(api.schemaMode.grade, probe !== null ? { slug, source: probe } : "skip");
  const verdict = local ?? remote ?? null;

  useEffect(() => {
    const draft = readDraft(slug);
    if (draft === null) return;
    /* eslint-disable react-hooks/set-state-in-effect -- initial load from storage */
    setSource(draft);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [slug]);

  const target = problem.target ? readModel(problem.target, "dbml") : null;
  const mine = readModel(source, problem.edit);

  const run = useCallback(() => {
    setError(null);
    setOutcome(null);
    if (problem.target) setLocal(gradeSchema(problem.target, source, problem.edit));
    else {
      setLocal(null);
      setProbe(source);
    }
  }, [problem.edit, problem.target, source]);

  const send = useCallback(async () => {
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      const result = await submit({ slug, source });
      setLocal(result.verdict);
      setProbe(null);
      setOutcome(result);
    } catch (caught) {
      const code = caught instanceof ConvexError ? String(caught.data) : "";
      setError(ERRORS[code] ?? "Couldn't check your schema. Please try again.");
    } finally {
      setBusy(false);
    }
  }, [busy, slug, source, submit]);

  function change(value: string) {
    setSource(value);
    writeDraft(slug, value);
  }

  function reset() {
    setSource(problem.starter);
    writeDraft(slug, problem.starter);
    setLocal(null);
    setProbe(null);
    setOutcome(null);
    setError(null);
  }

  const languageLabel = problem.edit === "sql" ? "Postgres" : "DBML";

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex min-h-12 shrink-0 flex-wrap items-center gap-x-3 gap-y-2 border-b px-4 py-2">
        <Link
          href="/problems"
          className="flex items-center gap-1 text-[13px] text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" aria-hidden /> Problems
        </Link>
        <span className="text-border" aria-hidden>
          /
        </span>
        <span className="truncate text-[13px] font-medium">{problem.title}</span>
        <ChallengeChips slug={slug} />
        <div className="ml-auto flex flex-wrap items-center gap-2">
          <span className="hidden font-mono text-xs text-muted-foreground xl:inline">{languageLabel}</span>
          <Button variant="ghost" size="sm" onClick={reset} title="Replace your schema with the starter">
            Reset
          </Button>
          <Button variant="outline" size="sm" disabled={busy} onClick={run} title="Ctrl + '">
            Run
          </Button>
          <Button variant="brand" size="sm" disabled={busy || !isAuthenticated} onClick={send} title="Ctrl + Enter">
            Submit
          </Button>
        </div>
      </div>

      <Split
        direction="row"
        storageKey="solve:split"
        initial={42}
        min={25}
        max={70}
        label="Resize the problem and editor panels"
        first={
          <div className="flex min-h-0 flex-1 flex-col">
            <div className="flex h-10 shrink-0 items-end border-b px-4">
              <span className="-mb-px border-b-2 border-foreground pb-2 text-[13px] font-medium">Description</span>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">
              <ProblemStatement {...problem} />
            </div>
          </div>
        }
        second={
          <Split
            direction="column"
            storageKey="solve:schema-results"
            initial={46}
            min={20}
            max={80}
            label="Resize the editor and diagram panels"
            first={
              <div className="flex h-[420px] min-h-0 flex-col lg:h-auto lg:flex-1">
                <div className="flex h-10 shrink-0 items-end border-b px-4">
                  <span className="-mb-px border-b-2 border-foreground pb-2 font-mono text-xs uppercase">
                    {problem.edit}
                  </span>
                </div>
                <div className="min-h-0 flex-1">
                  <CodeEditor
                    language={problem.edit}
                    path={`${slug}.${problem.edit}`}
                    value={source}
                    onChange={change}
                    onRun={run}
                    onSubmit={send}
                  />
                </div>
              </div>
            }
            second={
              <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-auto p-3 lg:flex-row">
                <div className="flex min-w-0 flex-1 flex-col gap-3">
                  {target?.model && <SchemaDiagram model={target.model} title="Target" />}
                  {mine.model ? (
                    <SchemaDiagram model={mine.model} title="Yours" />
                  ) : (
                    <p className="border bg-bg-secondary px-3 py-4 text-[13px] text-muted-foreground">{mine.error}</p>
                  )}
                </div>
                <div className="w-full shrink-0 space-y-2 lg:w-72">
                  {verdict ? (
                    <ul className="space-y-2">
                      {verdict.results.map((result) => (
                        <li key={result.id} className="border px-3 py-2 text-[13px]">
                          <p className="flex items-center gap-2">
                            {result.ok ? (
                              <Check className="size-3.5 text-verdict-ac" aria-hidden />
                            ) : (
                              <X className="size-3.5 text-destructive" aria-hidden />
                            )}
                            <span className="font-medium">{result.label}</span>
                          </p>
                          {result.messages.length > 0 && (
                            <ul className="mt-1 space-y-1 pl-6 text-muted-foreground">
                              {result.messages.map((message) => (
                                <li key={message}>{message}</li>
                              ))}
                            </ul>
                          )}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-[13px] text-muted-foreground">
                      {problem.showTarget
                        ? "Match the target diagram. Run to check."
                        : "The target stays hidden. Run to see what still differs."}
                    </p>
                  )}
                  {outcome?.accepted && (
                    <p className="text-[13px]">
                      Accepted
                      {outcome.xp ? ` · +${outcome.xp} XP` : ""}
                      {outcome.levelReached ? ` · level ${outcome.levelReached} ${titleForLevel(outcome.levelReached)}` : ""}
                    </p>
                  )}
                  {error && <p className="text-[13px] text-destructive">{error}</p>}
                </div>
              </div>
            }
          />
        }
      />
    </div>
  );
}
