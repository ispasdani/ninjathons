// The main nav, shared by the header and the phone menu. An entry is a link or
// a menu of links; the game modes and the bonus challenges are menus.

export type NavLink = { href: string; label: string; description?: string };
export type NavMenu = { label: string; items: NavLink[] };
export type NavEntry = NavLink | NavMenu;

export function isMenu(entry: NavEntry): entry is NavMenu {
  return "items" in entry;
}

export const NAV: NavEntry[] = [
  {
    label: "Play",
    items: [
      { href: "/play", label: "1v1 race", description: "Ranked or with a friend, first accepted Submit wins" },
      { href: "/play/territory", label: "Territory", description: "3 to 6 players, claim the hex map by solving" },
    ],
  },
  {
    label: "Challenges",
    items: [
      { href: "/daily", label: "Daily", description: "One problem a day, keep your streak going" },
      { href: "/weekly", label: "Weekly", description: "A themed set every week, for points and badges" },
    ],
  },
  { href: "/learn", label: "Learn" },
  { href: "/review", label: "Review" },
  { href: "/problems", label: "Problems" },
  { href: "/leaderboards", label: "Leaderboards" },
  { href: "/badges", label: "Badges" },
  { href: "/blog", label: "Blog" },
];

/** Whether a link is the current page, or a page under it. */
export function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}
