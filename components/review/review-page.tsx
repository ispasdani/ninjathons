"use client";

import { useConvexAuth, useMutation, useQuery } from "convex/react";
import { Check } from "lucide-react";
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { WindowCard } from "@/components/ui/window-card";
import { api } from "@/convex/_generated/api";

const eyebrow = "font-mono text-xs font-medium tracking-[0.12em] text-muted-foreground uppercase";
const field =
  "h-10 w-full rounded-md border border-border bg-background px-3 text-[15px] outline-none transition-colors focus-visible:outline-2 focus-visible:outline-ring dark:bg-bg-secondary";

/**
 * Daily review: opening the page lands on the first prompt. Due-item recall is
 * the minimum; a recent miss is replayed in a changed form; one new item is
 * taught and then checked. Short answers are typed; longer ones use a blank or
 * a choice so a one-to-three-minute session stays fair. The daily challenge and
 * its streak stay on /daily.
 */
export function ReviewPage() {
  const { isAuthenticated, isLoading } = useConvexAuth();
  const today = useQuery(api.habit.today);
  const start = useMutation(api.habit.start);
  const continueTeach = useMutation(api.habit.continueTeach);
  const answer = useMutation(api.habit.answer);
  const enableStreak = useMutation(api.habit.enableStreak);
  const muteReminder = useMutation(api.habit.muteReminder);
  const [given, setGiven] = useState("");
  const [asked, setAsked] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ correct: boolean; expected: string } | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!isAuthenticated || today === undefined || today.signedIn === false) return;
    if (today.done || today.step) return;
    void start();
  }, [isAuthenticated, today, start]);

  useEffect(() => {
    if (today === undefined || today.signedIn === false || !today.reminder) return;
    if (typeof Notification === "undefined" || Notification.permission !== "granted") return;
    const key = `review-reminder-${today.day}`;
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
    new Notification("Ninjathons", { body: "A short review is ready when you are." });
  }, [today]);

  const step = today && today.signedIn !== false ? today.step : null;
  const choices = (() => {
    if (!step?.choices) return [] as string[];
    // Stable shuffle for this prompt so a reload keeps the same order.
    const seed = [...step.prompt].reduce((n, ch) => n + ch.charCodeAt(0), 0);
    return [...step.choices].sort((a, b) => {
      const ha = (seed + a.length * 31) % 97;
      const hb = (seed + b.length * 31) % 97;
      return ha - hb || a.localeCompare(b);
    });
  })();

  if (isLoading || today === undefined) return <p className="text-[13px] text-muted-foreground">Loading…</p>;

  if (!isAuthenticated || today.signedIn === false) {
    return (
      <div className="max-w-xl">
        <p className={eyebrow}>Review</p>
        <h1 className="mt-2 text-3xl text-balance sm:text-4xl">A short daily review</h1>
        <p className="mt-3 text-[15px] leading-relaxed text-text-secondary">
          Four to six prompts from what you have already learned. You produce the answer, then see it. The daily
          challenge and its streak stay where they are.
        </p>
        <Button variant="brand" className="mt-6" asChild>
          <Link href="/sign-in">Sign in to review</Link>
        </Button>
      </div>
    );
  }

  async function onTeach() {
    setBusy(true);
    try {
      await continueTeach();
    } finally {
      setBusy(false);
    }
  }

  async function submitAnswer(value: string) {
    if (!value.trim() || busy || !step) return;
    setBusy(true);
    try {
      const result = await answer({ given: value });
      setAsked(step.prompt);
      setFeedback({ correct: result.correct, expected: result.expected });
    } finally {
      setBusy(false);
    }
  }

  async function onAnswer(event: FormEvent) {
    event.preventDefault();
    await submitAnswer(given);
  }

  function onNext() {
    setFeedback(null);
    setAsked(null);
    setGiven("");
  }

  if (feedback && asked) {
    return (
      <div className="mx-auto max-w-xl">
        <p className={eyebrow}>Review</p>
        <WindowCard file="review.exe" color="plain" className="mt-4" bodyClassName="block p-6">
          <p className={eyebrow}>{feedback.correct ? "Correct" : "Answer"}</p>
          <h1 className="mt-3 text-2xl text-balance">{asked}</h1>
          <p className="mt-4 flex items-center gap-2 text-[15px]">
            {feedback.correct && <Check className="size-4 text-brand-text" aria-hidden />}
            {feedback.expected}
          </p>
          <Button variant="brand" className="mt-6" onClick={onNext}>
            {today.done ? "Finish" : "Next"}
          </Button>
        </WindowCard>
      </div>
    );
  }

  if (today.done) {
    return (
      <div className="max-w-xl">
        <p className={eyebrow}>Review · done today</p>
        <h1 className="mt-2 text-3xl text-balance sm:text-4xl">That is today&apos;s review</h1>
        <p className="mt-3 text-[15px] leading-relaxed text-text-secondary">
          {today.practiced.length
            ? `You practiced ${today.practiced.length} ${today.practiced.length === 1 ? "item" : "items"}. They come back when they are due.`
            : "Nothing was due today. Come back tomorrow, or open a lesson to add new items."}
        </p>
        {today.practiced.length > 0 && (
          <ul className="mt-6 space-y-2 text-[13px] text-muted-foreground">
            {today.practiced.map((prompt) => (
              <li key={prompt}>{prompt}</li>
            ))}
          </ul>
        )}
        {today.streak ? (
          <p className="mt-6 text-[15px]">
            Review streak {today.streak.current}
            {today.streak.freezes > 0 ? ` · ${today.streak.freezes} freeze` : ""}
          </p>
        ) : (
          <div className="mt-6">
            <p className="text-[13px] text-muted-foreground">
              A review streak is optional. One short session keeps it. A missed day can use one freeze, and doing
              today&apos;s review starts it again. Learning stays either way.
            </p>
            <Button variant="outline" className="mt-3" onClick={() => void enableStreak()}>
              Keep a review streak
            </Button>
          </div>
        )}
        {today.measures.yesterday.asked > 0 && (
          <p className="mt-4 text-[13px] text-muted-foreground">
            Yesterday&apos;s items answered again: {today.measures.yesterday.held} of {today.measures.yesterday.asked}.
          </p>
        )}
        {today.reminderOn && (
          <button
            type="button"
            className="mt-4 text-[13px] text-muted-foreground underline-offset-2 hover:underline"
            onClick={() => void muteReminder({ on: false })}
          >
            Turn the review reminder off
          </button>
        )}
        <div className="mt-8 flex flex-wrap gap-2">
          <Button variant="outline" asChild>
            <Link href="/learn">Learn</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/daily">Daily challenge</Link>
          </Button>
        </div>
      </div>
    );
  }

  if (!step) return <p className="text-[13px] text-muted-foreground">Starting today&apos;s review…</p>;

  const kindLabel =
    step.kind === "replay" ? "Missed recently" : step.kind === "check" ? "Check" : step.kind === "teach" ? "New item" : "Due today";

  return (
    <div className="mx-auto max-w-xl">
      {today.reminder && (
        <p className="mb-4 text-[13px] text-text-secondary">A short review is ready when you are.</p>
      )}
      <p className={eyebrow}>
        Review · {today.remaining} {today.remaining === 1 ? "item" : "items"} left
      </p>
      <WindowCard file="review.exe" color="plain" className="mt-4" bodyClassName="block p-6">
        {step.kind === "teach" ? (
          <>
            <p className={eyebrow}>{kindLabel}</p>
            <h1 className="mt-3 text-2xl text-balance">{step.prompt}</h1>
            <p className="mt-4 text-[15px] leading-relaxed text-text-secondary">{step.teach}</p>
            <p className="mt-4 font-mono text-[13px]">{step.answer}</p>
            <Button variant="brand" className="mt-6" onClick={() => void onTeach()} disabled={busy}>
              Try it
            </Button>
          </>
        ) : step.form === "choice" ? (
          <>
            <p className={eyebrow}>{kindLabel}</p>
            <h1 className="mt-3 text-2xl text-balance">{step.prompt}</h1>
            <div className="mt-6 grid gap-2">
              {choices.map((choice) => (
                <Button
                  key={choice}
                  variant="outline"
                  className="h-auto justify-start whitespace-normal px-4 py-3 text-left text-[15px]"
                  disabled={busy}
                  onClick={() => void submitAnswer(choice)}
                >
                  {choice}
                </Button>
              ))}
            </div>
          </>
        ) : (
          <form onSubmit={(event) => void onAnswer(event)}>
            <p className={eyebrow}>{kindLabel}</p>
            <h1 className="mt-3 text-2xl text-balance">{step.prompt}</h1>
            {step.form === "blank" && (
              <p className="mt-2 text-[13px] text-muted-foreground">Fill the blank.</p>
            )}
            <label className="mt-6 block">
              <span className="sr-only">Your answer</span>
              <input
                className={field}
                value={given}
                onChange={(event) => setGiven(event.target.value)}
                autoFocus
                autoComplete="off"
                spellCheck={false}
              />
            </label>
            <Button variant="brand" className="mt-4" type="submit" disabled={busy || !given.trim()}>
              Check
            </Button>
          </form>
        )}
      </WindowCard>
    </div>
  );
}
