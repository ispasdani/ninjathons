"use client";

import { type Preloaded, useConvexAuth, usePreloadedQuery } from "convex/react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { LessonState } from "@/components/learn/lesson-state";
import { Button } from "@/components/ui/button";
import { WindowCard } from "@/components/ui/window-card";
import type { api } from "@/convex/_generated/api";

const eyebrow = "font-mono text-xs font-medium tracking-[0.12em] text-muted-foreground uppercase";

/**
 * The Learn page (decisions §17): the roadmaps with how far you've got, then
 * every tutorial. Public; signed in, the progress is yours.
 */
export function LearnHome({ preloaded }: { preloaded: Preloaded<typeof api.learn.overview> }) {
  const { roadmaps, tutorials, xp } = usePreloadedQuery(preloaded);
  const { isAuthenticated } = useConvexAuth();

  return (
    <div>
      <header className="max-w-3xl">
        <p className={eyebrow}>Learn</p>
        <h1 className="mt-2 text-3xl text-balance sm:text-4xl">Learn by solving</h1>
        <p className="mt-3 text-[15px] leading-relaxed text-text-secondary">
          Short lessons that each end in real problems from the library. A lesson is finished when you&apos;ve read it
          and solved its exercises: {xp.lesson} XP for each, {xp.module} more for each roadmap module.
          {!isAuthenticated && " Sign in to keep your progress."}
        </p>
      </header>

      {isAuthenticated && (
        <WindowCard file="review.exe" color="plain" className="mt-8" bodyClassName="flex flex-wrap items-center justify-between gap-4 p-6">
          <div>
            <p className={eyebrow}>Review</p>
            <p className="mt-2 text-xl">A short daily review of what you have learned</p>
            <p className="mt-1 text-[13px] text-muted-foreground">One to three minutes. The daily challenge stays on its own page.</p>
          </div>
          <Button variant="brand" asChild>
            <Link href="/review">Start review</Link>
          </Button>
        </WindowCard>
      )}

      <section className="mt-10" aria-labelledby="roadmaps">
        <h2 id="roadmaps" className={eyebrow}>
          Roadmaps
        </h2>
        {roadmaps.length === 0 ? (
          <p className="mt-4 text-[13px] text-muted-foreground">No roadmaps yet.</p>
        ) : (
          <ul className="mt-4 grid gap-6 md:grid-cols-3">
            {roadmaps.map((roadmap) => {
              const share = roadmap.lessons ? roadmap.finished / roadmap.lessons : 0;
              return (
                <li key={roadmap.slug}>
                  <WindowCard
                    file={`${roadmap.slug}.exe`}
                    color="purple"
                    href={`/roadmaps/${roadmap.slug}`}
                    className="h-full"
                    bodyClassName="p-6"
                  >
                    <p className="text-xl">{roadmap.title}</p>
                    <p className="mt-2 flex-1 text-[13px] leading-relaxed text-muted-foreground">{roadmap.summary}</p>
                    <p className="mt-5 font-mono text-xs text-muted-foreground tabular-nums">
                      {roadmap.modules} modules · {roadmap.lessons} lessons
                      {isAuthenticated && ` · ${roadmap.finished} done`}
                    </p>
                    {isAuthenticated && (
                      <div className="mt-2 h-1.5 overflow-hidden rounded-sm bg-bg-tertiary">
                        <div className="h-full bg-brand" style={{ width: `${share * 100}%` }} />
                      </div>
                    )}
                  </WindowCard>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className="mt-12" aria-labelledby="tutorials">
        <h2 id="tutorials" className={eyebrow}>
          Tutorials · free
        </h2>
        {tutorials.length === 0 ? (
          <p className="mt-4 text-[13px] text-muted-foreground">No tutorials yet.</p>
        ) : (
          <WindowCard file="tutorials.exe" color="plain" className="mt-4" bodyClassName="block">
            <ul className="divide-y">
              {tutorials.map((tutorial) => (
                <li key={tutorial.slug}>
                  <Link
                    href={`/learn/${tutorial.slug}`}
                    className="group flex items-center gap-4 px-4 py-4 transition-colors hover:bg-bg-secondary"
                  >
                    <LessonState state={tutorial.state} />
                    <div className="min-w-0 flex-1">
                      <p className="font-medium">{tutorial.title}</p>
                      <p className="mt-0.5 truncate text-[13px] text-muted-foreground">{tutorial.summary}</p>
                    </div>
                    <span className="hidden font-mono text-xs text-muted-foreground tabular-nums sm:inline">
                      {tutorial.exercises} {tutorial.exercises === 1 ? "exercise" : "exercises"}
                    </span>
                    <ArrowRight className="size-4 text-muted-foreground group-hover:text-foreground" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </WindowCard>
        )}
      </section>
    </div>
  );
}
