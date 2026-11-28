// Features that are built but not open to players yet. Each one is off unless
// its environment variable says "on", so a fresh deploy never shows them.

export const features = {
  /**
   * Ninjathon events (decisions §19). The code and the admin pages stay; the
   * public pages answer 404, and the nav, home page, boards and badges leave
   * them out. The home page shows a "coming soon" window instead.
   */
  ninjathonEvents: process.env.NEXT_PUBLIC_NINJATHON_EVENTS === "on",
};
