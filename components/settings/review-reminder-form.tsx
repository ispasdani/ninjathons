"use client";

import { useMutation, useQuery } from "convex/react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { WindowCard } from "@/components/ui/window-card";
import { api } from "@/convex/_generated/api";

/**
 * One review reminder, about 23.5 hours after the last session's first
 * practice. Off is recorded. The daily challenge is unchanged.
 */
export function ReviewReminderForm() {
  const today = useQuery(api.habit.today);
  const muteReminder = useMutation(api.habit.muteReminder);
  const [busy, setBusy] = useState(false);

  if (today === undefined || today.signedIn === false) {
    return <p className="text-[13px] text-muted-foreground">Loading…</p>;
  }

  async function setOn(on: boolean) {
    setBusy(true);
    try {
      await muteReminder({ on });
      if (on && typeof Notification !== "undefined" && Notification.permission === "default") {
        await Notification.requestPermission();
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <WindowCard file="review.exe" color="plain" bodyClassName="block p-6">
      <p className="text-[15px]">
        {today.reminderOn
          ? "One reminder, about a day after you last started a review."
          : "Review reminders are off."}
      </p>
      <p className="mt-2 text-[13px] text-muted-foreground">
        It shows on the dashboard. A browser notice appears only if you allow it. The daily challenge has no reminder
        here.
      </p>
      <Button
        variant={today.reminderOn ? "outline" : "brand"}
        className="mt-4"
        disabled={busy}
        onClick={() => void setOn(!today.reminderOn)}
      >
        {today.reminderOn ? "Turn reminder off" : "Turn reminder on"}
      </Button>
    </WindowCard>
  );
}
