// The brand name is still an open decision (docs/01-launch-roadmap-v1.html,
// "Open decisions"). Change it here only.
export const site = {
  name: "Ninjathons",
  description:
    "Practice coding problems, race other players live, and climb the leaderboards.",
  /** The public address, for canonical links, the sitemap and link previews. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
};
