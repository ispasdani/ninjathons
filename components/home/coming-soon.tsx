"use client";

import { X } from "lucide-react";
import { useEffect, useState } from "react";

import { WindowCard } from "@/components/ui/window-card";

const KEY = "ninjathons-coming-soon-closed";

/**
 * A small window in the bottom-right corner of the home page saying team
 * events are on the way, while they're hidden (lib/features.ts). Closing it
 * is remembered in this browser; it only appears after mount, so the static
 * page and the first render match.
 */
export function NinjathonsComingSoon() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let closed = false;
    try {
      closed = localStorage.getItem(KEY) === "1";
    } catch {
      // Storage blocked: show it every visit.
    }
    if (closed) return;
    const timer = setTimeout(() => setOpen(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  function close() {
    setOpen(false);
    try {
      localStorage.setItem(KEY, "1");
    } catch {
      // Nothing to remember it in.
    }
  }

  if (!open) return null;

  return (
    <WindowCard
      as="aside"
      file="ninjathons.exe"
      color="blue"
      aria-label="Ninjathons are coming soon"
      className="fixed right-4 bottom-4 left-4 z-50 animate-in fade-in slide-in-from-bottom-4 duration-300 sm:left-auto sm:w-[340px] motion-reduce:animate-none"
      bodyClassName="relative gap-2.5 p-5"
    >
      <button
        type="button"
        onClick={close}
        aria-label="Close"
        className="absolute top-2 right-2 flex size-7 items-center justify-center text-muted-foreground transition-colors hover:bg-bg-secondary hover:text-foreground"
      >
        <X className="size-4" />
      </button>
      <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-muted-foreground uppercase">
        Coming soon
      </span>
      <span className="pr-6 text-[17px] font-medium">Ninjathons: hackathons, run properly</span>
      {/* Phones get the short version, so the window covers less of the page. */}
      <p className="text-sm leading-[21px] text-text-secondary sm:hidden">
        Team hackathons with judges, prizes and XP. Opening soon.
      </p>
      <p className="hidden text-sm leading-[21px] text-text-secondary sm:block">
        Team events with a brief, a deadline, judges and a Hall of fame. Every project handed in earns XP and badges.
        We&apos;re finishing them now; sharpen up in 1v1 and Territory until they open.
      </p>
    </WindowCard>
  );
}
