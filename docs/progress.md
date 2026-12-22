# Progress

Where the build stands against the phases in the roadmap (Build order) and [decisions §12](notes/decisions.md#12-build-plan-phases). Update this file in the same commit as the work: change the phase table when a phase starts or finishes, and add a log entry, newest first.

**Now:** Launch focus is 1v1 races and Territory, with Daily and Weekly as bonus challenges. A short daily Review sits beside the daily challenge, with blanks and choices for longer answers, an optional streak and one reminder. Ninjathon events are built (phase 9) but hidden behind `NEXT_PUBLIC_NINJATHON_EVENTS` until they open; the home page says they are coming soon. Phase 6's check (3 to 6 real players finishing a game by hand) is left for the end. **Next step:** write blog posts for search, then phase 10, Closed beta and launch.

## Phases

| # | Phase | Status | Started | Finished |
|---|---|---|---|---|
| 0 | Setup | Done | 27 Sept 2026 | 3 Oct 2026 |
| 1 | Judging core | Done | 3 Oct 2026 | 6 Oct 2026 |
| 2 | Foundation | Done | 6 Oct 2026 | 6 Oct 2026 |
| 3 | Progression engine | Done | 7 Oct 2026 | 7 Oct 2026 |
| 4 | 1v1 and private alpha | Done | 7 Oct 2026 | 7 Oct 2026 |
| 5 | Daily and weekly challenges | Done | 7 Oct 2026 | 8 Oct 2026 |
| 6 | Territory | In progress | 8 Oct 2026 | |
| 7 | Learn | Done | 8 Oct 2026 | 8 Oct 2026 |
| 8 | Profiles and Pro | Done | 8 Oct 2026 | 9 Oct 2026 |
| 9 | Ninjathons | Done | 12 Oct 2026 | 12 Oct 2026 |
| 10 | Closed beta and launch | Not started | | |

Content track: 532 problems (53 of them HTML and CSS, 32 of them schema), 20 of ~20 tutorials, 10 roadmaps (3 core, 6 web development, Database design), 6 of 6 weekly sets, 2 blog posts. Growth plan: [exercise-growth-to-500](notes/exercise-growth-to-500.md) (**500** reached via Batch 6 `wp-*` web polish).

## Log

Each entry: date, phase, what was done, and anything left open. One entry per piece of work, not per commit.

### 22 Dec 2026 · Review next-day return check
- On Convex **dev**, yesterday’s review (21 Dec) finished and a 22 Dec session exists, so `nextDayReturn` is true. The session has not been finished: two due recalls are queued, 0 answered, both items still `dueDay` 22 Dec and last answered 21 Dec. Yesterday’s item has not been held yet (`recallStillHeld` needs a later-day answer). Review streak still covered through 21 Dec (current 2). Review XP, badges and leagues stay deferred until that session is finished and due recall is answered.

### 21 Dec 2026 · Review answer forms and more items
- Review prompts now use three forms ([decisions §20](notes/decisions.md#20-daily-review)): typed short answers, a blank in a sentence, or a short choice list. Replays carry their own answer and form, so a yes/no miss is never graded against the original phrase.
- Rewrote the earlier 46 items and added items for the remaining free first-module lessons and tutorials that had none. **116** items across **58** lessons, checked by `problems:check`.
- Review XP, badges, leagues and a Review board stay out until next-day return and recall hold up. The optional Review streak stays separate from Daily.
- Seeded all 116 items to Convex **dev**. Signed-in check on `/review`: blank (`string` accepted for the number-vs-text item), typed remainder, and a yes/no choice replay all graded correctly. Baseline for next-day return is set (finished sessions on 20–21 Dec; two items due 22 Dec). 22 Dec check: return started; session not finished and due recall not yet answered.

### 21 Dec 2026 · Seed missing Review lessons on Convex dev
- Seeded the 22 exercise problems and matching lessons that Review items needed but Convex **dev** did not have yet (Advanced HTML/CSS, Intermediate HTML/CSS, Database intro/select, JS constructors/prototypes/library, Node intro modules, React first module). All 58 recall lessons now exist on this deployment, so the 116 items are no longer hidden for that reason.

### 20 Dec 2026 · Daily review streak, reminder and measures
- Review now has an optional streak, separate from the daily-challenge streak ([decisions §20](notes/decisions.md#20-daily-review)). It stays off until the player turns it on. One finished session keeps it; one missed day uses one freeze, otherwise the streak goes to 0 and today's review starts it again. A cron at 00:06 UTC settles missed days.
- One reminder, about 23.5 hours after the last session's first practice, shows on the dashboard while today is unfinished. Settings can turn it off, and a mute is recorded. A browser notice appears only if the player already allowed it. There is no email sender.
- The signed-in review view records finish, next-day return, later answers of yesterday's and 3- and 7-day items, session length, accuracy, reminder mute and streak abandon.
- More recall items on the remaining Programming basics lessons and the free first modules of DSA, Interview prep, Database design and JavaScript. 46 items in all, checked and seeded to Convex dev.
- A reload of `/review` waits for auth instead of flashing the signed-out copy.
- Typecheck and lint pass. Review, Pro and username tests pass. In the browser signed in as `dnis`: `/review` stayed on Loading through the reload, then done today; turning on the review streak showed 1; the dashboard Review card said Done today and Review streak 1, while Daily still showed its own 0-day streak; Settings turned the reminder off and back on; Learn still offered Start review.

### 19 Dec 2026 · Daily review
- A short daily Review at `/review`, beside the existing daily challenge ([decisions §20](notes/decisions.md#20-daily-review)). Opening it lands on the first prompt. Due-item recall is the minimum, recent misses replay in a changed form, and one new item is taught then checked. Done-today ends the session. The daily challenge, streak, freezes and XP are unchanged.
- 18 review items on the Programming basics lessons, in optional `recall.json` files, checked and seeded with Learn. Free players only get items from lessons they can open.
- Seeded the 18 items to Convex dev. Typecheck and lint pass. Review and Pro tests pass. The three local Python driver tests still fail the same way as on `main`.
- In the browser signed out: `/review` asks you to sign in, `/daily` still shows today's problem and streak, `/learn` is unchanged, and Review is in the nav.
- In the browser signed in as `dnis`: `/review` opened on the first starter item, teach then check, a correct answer finished the day, reload kept done-today, the dashboard Review card said Done today, Learn showed Start review, and `/daily` still offered today's problem and streak.
- Open: the streak, reminder and return/recall measures from the habit plan. A reload can flash the signed-out Review copy before auth settles.

### 18 Dec 2026 · problems:check stays local
- CI no longer runs `problems:check`. A full pass walks every problem in the runner image and cancelled `CI / check` on `main` at the 15 minute job limit after the roadmap merge, during the last `wp-*` problems, after typecheck, lint and tests had passed. Run `npm run problems:check` locally before opening a pull request. CI still typechecks, lints, tests and builds.

### 17 Dec 2026 · Database design roadmap
- A tenth roadmap, Database design (badge: Schema architect): 5 modules, 16 lessons, 32 `des-*` schema problems. The player writes DBML, or Postgres in the last module, and the same parser draws the diagram beside the editor. Early problems show the target picture. Briefs (split an order, a shop, monthly sales) keep it hidden and grade on the server. Practice only, with the other roadmaps unchanged. Querying stays on Databases.
- `problems:check` passes for all 32. Learn check: 232 lessons, 10 roadmaps. Typecheck passes. Seeded to Convex dev. In the browser, the first lesson draws the diagram, the roadmap lists all five modules, and the library Schema filter shows the 32 problems. The solve page requires a sign-in, so Run and Submit were not exercised there.

### 2 Dec 2026 · Batch 6 web polish (`wp-*`, 19)
- **+19** `wp-*` function problems: query strings, slugify, clamp, shallow map merge/group/unique, pagination, retry backoff, ETags, Content-Type/Cookie/Set-Cookie/Range/Accept-Language headers, URL join, absolute URL, header normalization, byte formatting — `languages: all`, `random.Random(20261202)` hidden generators (≥12 tests each). Plan: [exercise-growth-to-500](notes/exercise-growth-to-500.md).
- `problems:check` passes for all 19. Library **500**. Seeded to Convex **dev** with Batch 5.

### 2 Dec 2026 · Batch 5 electronics-lite (15)
- **+15** `el-*` function problems: Ohm’s law, dividers, series/parallel resistance, LED ballast, power and RC timing, logic lanes, debounce, PWM duty, ADC scaling, thermometer codes — milli-units and integer exact check, `random.Random(20261202)` generators. Plan: [exercise-growth-to-500](notes/exercise-growth-to-500.md#batch-5--electronics-lite-15).
- `problems:check` passes for all 15. Seeded to Convex **dev**. Library went **466 → 481**, then Batch 6 to **500**.

### 2 Dec 2026 · Batch 4 security basics as code (25)
- **+25** `sec-*` function problems: constant-time compare, password policy/strength, path traversal and filename sanitization, HTML escape, SQL identifier quoting, CORS/CSP, JWT claims, auth header parsing, login rate limits, session rotation, CSRF, redirect and SSRF checks, deterministic hash/HMAC stubs, API scopes, security headers — original statements, `random.Random(20261202)` hidden generators. Plan: [exercise-growth-to-500](notes/exercise-growth-to-500.md).
- `problems:check` passes for all 25; seeded to Convex **dev**. Library **466**. Next: Batch 5 (electronics-lite, ~15).

### 2 Dec 2026 · Batch 3 ML/AI as code (40)
- **+40** `ml-*` function problems: classification/regression metrics, splits and scaling, GD/softmax/activations, k-NN, bag-of-words/TF-IDF, entropy/gini, naive Bayes, dropout, ROC-AUC, and related ideas — original statements, milli-scaled ints for exact checking. Slate: [exercise-growth-to-500](notes/exercise-growth-to-500.md#batch-3--mlai-as-code-40).
- `problems:check` passes for all 40; seeded to Convex **dev**. Library **441**. Next: Batch 4 (security basics, ~25).

### 29 Nov 2026 · Batch 2 system design as code (45)
- **+45** `sd-*` function problems: load balancing, rate limits, caches, consistent hashing, queues, circuit breaker, quorum, Lamport clocks, pools, discovery, and related designs — original statements, same judge format. Plan slate: [exercise-growth-to-500](notes/exercise-growth-to-500.md#batch-2--system-design-as-code-45).
- `problems:check` passes for all 45; seeded to Convex **dev**. Library **401**. Next: Batch 3 (ML/AI as code, ~40).

### 29 Nov 2026 · Exercise growth plan + Batch 1 DSA (90)
- Plan written: [exercise-growth-to-500](notes/exercise-growth-to-500.md) — 266 → 500 (+234) across six batches (DSA, system design as code, ML/AI as code, security, electronics-lite, web/JS polish). Inspiration only from Index 0 / classic catalogs; original text. No platform redesign.
- **Batch 1 complete (+90 classic DSA):** backtracking, bit manipulation, design-as-ops, hard fillers, medium polish. Library now **356**. Each problem has `problem.json`, statement, hints, examples, `generate.py` (≥10 hidden inputs), Python/JS references, and a failing wrong solution. `problems:check` passes for all 90 Batch 1 slugs.
- Seeded all 90 Batch 1 slugs to the **dev** Convex deployment (`npm run problems:seed` with those slugs). Production seed (`--prod`) not run yet.
- Open: seed production when ready; then Batch 2 (system design as code).

### 28 Nov 2026 · Web development roadmaps
- **Six new roadmaps** (orders 4 to 9) on the full-stack JavaScript topics: Intermediate HTML and CSS, JavaScript, Advanced HTML and CSS, React, Databases, NodeJS. The topics and their order follow the usual full-stack path, but every lesson, example, exercise and project is written from scratch (the best-known free curriculum is CC BY-NC-SA, which a Pro product can't reuse). Each course has more lessons and projects than that path. Outline and conventions: [curriculum](notes/curriculum.md#web-development-roadmaps-28-nov-2026).
- **Roadmap size limits raised** to 4 to 10 modules of 2 to 6 lessons (`scripts/lib/learn.ts`, decisions §17), and a badge per new roadmap in `ROADMAP_BADGES`.
- **Intermediate HTML and CSS:** 7 modules, 33 lessons (5 of them projects), 33 new exercises in `problems/ihc-*`: 30 web challenges and 3 function problems (Selector Specificity, Browser Coverage, Flatten Nested CSS).
- **JavaScript:** 10 modules, 49 lessons (13 of them projects: library, tic-tac-toe, restaurant page, todo list, form validator, weather app, testing practice, recursion, linked list, hash map, binary search tree, knight moves, Battleship), 52 new JavaScript/TypeScript exercises in `problems/js-*`. Big performance tests are made by `tests/generate.py`, so no `hidden.json` is over about 600 KB.
- **Advanced HTML and CSS:** 5 modules, 20 lessons (3 projects: animated hero, accessible sign-up form, portfolio), 20 new exercises in `problems/ahc-*`: 18 web challenges and 2 function problems (Contrast Checker, Accessibility Audit).
- **React:** 7 modules, 30 lessons (4 projects: CV builder, memory game, shopping cart, Kanban board), 30 new JavaScript/TypeScript exercises in `problems/react-*`, each modelling one React idea as a plain function (keyed reconciliation, state update queues, effect timing, memo re-renders, route ranking, reducers and so on).
- **Databases:** 4 modules, 12 lessons (2 projects: a tiny SQL engine and a library's overdue report), 12 new exercises in `problems/db-*`, in any language: the judge has no SQL, so each one implements what a query does (WHERE and ORDER BY, GROUP BY and HAVING, the four joins, ON DELETE rules, index range lookups, transactions) with the matching SQL in the statement.
- **NodeJS:** 7 modules, 31 lessons (9 projects: information site, message board, inventory app, file uploader, members only, blog API, photo tagging, messaging app, social network), 31 new JavaScript/TypeScript exercises in `problems/node-*` (path joining, Node's event-loop phases, `require` resolution, Express route matching and middleware, templates, sessions, lockouts, CSP, CORS, JWT claims and so on).
- **Totals:** 175 lessons and 175 new problems (48 of them HTML and CSS challenges). Each was written from a compact spec in which the reference solution computes every expected output, with at least one wrong solution that must fail. Content badge test updated to 45 badges.
- Checked: `problems:check` with no slugs passes for every new problem, all 216 lessons, all 9 roadmaps and all 6 weekly sets. The only failures are three existing problems (Add Two Integers, Sum of a List, Two Sum) whose C++ solutions need the Docker runner image, which isn't built on this machine. Vitest passes except three Python driver tests, which fail the same way on `main` (local Python). Typecheck and lint are clean.
- CI: the 1v1 test "ends on the first full pass…" timed out at vitest's 5 s default on the PR. It judges two real Python submissions, each starting a runner container in CI, so it now has a 30 s timeout. No match code changed.
- CI: `ihc-grid-tracks`' wrong answer without `grid-auto-rows` passed under Linux fonts, because a content-sized row (about 42px) was within the box tolerance of the required 40px. The required size is now 80px.
- Open: seed the new content with `npm run problems:seed` (dev, then production) and look at the six roadmaps on `/learn`. Only the first module of each is free, as for the first three roadmaps.

### 28 Nov 2026 · Ninjathons hidden, new nav, blog
- **Ninjathon events are hidden** until they open: `lib/features.ts` turns them on only when `NEXT_PUBLIC_NINJATHON_EVENTS=on`. While off, `/ninjathons` and every event page answer 404 (`app/(app)/ninjathons/layout.tsx`), and the Play tabs, footer, Ninjathons board, Ninjathons badges, home page section, mode card and copy leave them out. The admin pages and the Convex functions stay as they are (admins only; no events are published). Turning the variable on brings everything back.
- **Coming-soon window** in the bottom-right corner of the home page (`components/home/coming-soon.tsx`), shorter on phones. Closing it is remembered in that browser.
- **The nav** has a **Play** menu (1v1 race, Territory) and a **Challenges** menu (Daily, Weekly), then Learn, Problems, Leaderboards, Badges and Blog. On phones the menus become labelled groups. The current page is highlighted. The home page now leads with 1v1 and Territory and calls Daily and Weekly a bonus.
- **Blog** at `/blog` and `/blog/<slug>`, built at deploy time from Markdown in `content/blog/` (front matter: title, description, date, optional updated, tags, draft; see `lib/blog.ts`). Each post has a canonical link, Open Graph article tags and `BlogPosting` JSON-LD. First posts: how 1v1 races work, and Territory explained.
- **SEO basics:** `app/sitemap.ts` (public pages and every post), `app/robots.ts` (keeps signed-in, admin and ninjathon pages out), `metadataBase` from `NEXT_PUBLIC_SITE_URL` (in `.env.example`; set it to the real domain on deploy).
- Checked in the browser at desktop and 375 px: both menus, the phone menu, the window and closing it, the blog index and a post, `/ninjathons` 404, the sitemap and robots, no page overflow. Typecheck passes apart from the existing missing `playwright-core`; lint is clean on the changed files.
- CI on the PR failed before any check ran: Amazon's public mirror answered `429 Data limit exceeded` for the ubuntu base image. `runner/Dockerfile` now takes `BASE_IMAGE` (the mirror by default), and both workflows retry a failed build once with Docker Hub's copy of the same image.
- Open: `NEXT_PUBLIC_SITE_URL` must be set in Vercel before launch, or the sitemap and canonical links point at localhost.

### 14 Oct 2026 · Onboarding after sign-up, username change in Settings
- Found in the manual test pass (1.2, 1.3). A new sign-up landed on `/` instead of `/onboarding`, since the home page has no username check and Clerk had no sign-up redirect. Clerk now falls back to `/onboarding` after sign-up; a sign-up that started from a page still goes back there, and the app layouts send it on to onboarding.
- There was no way to change a username: the onboarding form sends anyone who has one on to the dashboard. `/settings` now has a Username section: it checks the name as you type, the same way onboarding does (the check and the error messages are shared), and gives the date of the next allowed change during the 30-day cooldown. The rules stay in `setUsername`: letter case any time, a real change once every 30 days, and the old name held and redirecting for 90 days. XP, badges and games are keyed to the account, so a rename moves nothing.
- Typecheck and lint pass. Open: not yet seen signed in (the browser pane can't sign in); it's covered by the manual test plan's 1.2 and 1.3.

### 13 Oct 2026 · Window cards across the app
- The square windows from the home page are now the app's cards. The component moved to `components/ui/window-card.tsx` and gained two colourless styles, `plain` and `ink`, and an `as` prop (section, article, list item, form, aside).
- A mode keeps its home page colour (Daily orange, Weekly yellow, 1v1 pink, Territory green, Learn purple, Ninjathons blue, Pro pink, Groups green); everything else is colourless. Colour also carries state: a finished module or lesson turns green, the 1st-place ninjathon result is yellow, the match winner's window is ink.
- Windows: the dashboard tiles, Daily, Weekly, both play pages, challenge links, the ninjathon list and page, roadmap cards and modules, the lesson's Pro and practice boxes, the Pro price box, groups, settings, the profile editor panels, match results, and every table and standalone list (leaderboards, the problem library, submissions, members, players, standings). The home page's remaining cards, the learning section (plain and ink) and profile previews too.
- Square without a window: notices, empty states, status bars, code blocks, badge tiles, the solve screen's examples and test results, lists already inside a window, and the admin pages. Form fields, menus, toasts and segmented controls stay rounded; public profiles keep their theme's look.
- Solid buttons are square and lift into a window on hover: a dark border and a hard offset shadow, pressed flat on click (no movement with reduced motion). Ghost and link buttons are unchanged.
- Play, Daily, Weekly, the ninjathon pages, the dashboard, a group page and the admin ninjathon pages now use the full content width; long intro text keeps a reading width. Lessons, roadmaps and small form pages stay narrow.
- Checked signed out in the browser at 1280–1440 px and 375 px: Daily, Weekly, Learn, a roadmap, a lesson, Pro, Problems, Badges, Leaderboards, Ninjathons and the home page; the hover on buttons; no new page overflow. Typecheck, lint and a production build pass.
- Open: the signed-in screens (dashboard, both play pages, groups, settings, the profile editor, a ninjathon's page, a Territory game) haven't been seen in the browser, since the pane can't sign in. On phones `/leaderboards` scrolls sideways because of its board picker; that was already so and is left for a separate fix.

### 12 Oct 2026 · Home page window cards (redesign trial)
- On the `redesign/window-cards` branch, the home page cards (modes, how it works, roadmap, research and coach, challenges, levels, titles and badges, the group card, the ninjathon example, pricing, and the level and leaderboard demos) are now square "windows" like the ones in "the web lost its colors": a coloured title bar with a file name and window controls, and a solid offset shadow in the same colour. They share one component, `components/home/window-card.tsx`, and the retro section's palette.
- Checked in the browser at 1440 px and 375 px, light and dark: nothing wider than the page, no console errors. Typecheck and lint pass.
- Open: whether to keep it. It brings colour to the whole page, where the design system is otherwise monochrome, and the Pro plan is now marked by its pink bar instead of a darker border.

### 12 Oct 2026 · The marketing home page, from the mockups
- `/` is now the "Marketing homepage" artboard from the mockups canvas (https://claude.ai/artifact/At7q9yu1TddfeuR9oKqBZP), section for section: the hero with a live 1v1 and Territory example, languages, modes, how it works, the learning section, roadmaps, the research panel and AI coach, daily and weekly challenges, "the web lost its colors", levels and badges, leaderboards and groups, profiles, ninjathons, pricing and a closing call to action. The marketing pages also have a footer now.
- The mockup was drawn on 27 Sept, before most decisions, so its copy was brought in line with what's built: the name, 9 languages (§8), match lengths (§14), the 37-region Territory map with 33 of 65 points to win (§16, drawn by the real `HexMap` and `buildMap`), the real level curve and titles (§13), the real badge names, the DSA roadmap's 5 modules (§17), weekly points (100, 200, 400) from a real set, the board list and scopes, 8-character group codes, 1v1-only share cards (§18) and ninjathon XP (§19). The Pro price comes from Stripe, as on `/pro`. Promises the mockup made that aren't built were dropped: "weekly group recap", Friends scope, hand-written hints, "Get notified", and footer links to pages that don't exist.
- Built on the design tokens, so it works in dark mode and at phone width; the learning section is always dark and the retro section keeps its fixed colours in both themes. One brand button (Start free), the brand green on your XP bar and leaderboard row. The retro fonts (Press Start 2P, Titan One) load through `next/font` on this page only.
- Checked in the browser at 1440 px and 375 px, light and dark: both hero examples, claiming a region, earning XP up to a level, the board and scope tabs, the colour toggle; nothing wider than the page, no console errors. Production build passes.
- Open: the example data in the demos (players, ratings, badge rarity) is made up and labelled as an example only on the ninjathon card; About, Contact, Privacy, Terms and the fair play rules don't exist yet, so the footer leaves them out.

### 12 Oct 2026 · Phase 9 done
- The check passes ([decisions §19](notes/decisions.md#phase-9-done-12-oct-2026)). One event ran on Convex dev from creation to results through the real public functions, as throwaway players and a throwaway admin: create and publish, a team of two and a solo entry, the start (brief out, teams locked), two projects handed in, the deadline, judging and publishing. Refusals were checked at each step.
- Results were right: scores of 86 and 72, the private note hidden, XP of 1,200, 1,200 and 950, 5 badges, standings and the Hall of fame board. The public pages were checked in the browser signed out.
- `dnis` has the admin role on dev. The throwaway players, admin, event and clock function were removed.
- Still open: the signed-in screens haven't been seen in the browser (registering, the team card, handing in, the admin editor and judging), since the pane can't sign in. Tests and the CLI run cover their functions. Also still open: phase 6's check by hand, and the signed-out header overflow.

### 12 Oct 2026 · Phase 9: admin role, events, teams, submissions, judging and results
- Built to [decisions §19](notes/decisions.md#as-built-12-oct-2026). The admin role is `users.role`, set only by `admin:setRole` from the CLI. `adminQuery` and `adminMutation` have denial tests for all 10 admin functions, and a coverage test fails for any admin function without one.
- 7 new tables, each with its row in [§4](notes/decisions.md#what-happens-to-each-kind-of-data). Events go from draft to published to results, or cancelled. Teams by invite code, solo allowed, locked at the start. One link-only submission per team, refused after the end by the server's clock. Admins score 0 to 10 per criterion and can disqualify. Publishing places the teams, gives 200 XP plus 1,000, 750 or 500, and the 2 new badges, and fills the new Ninjathons board (the Hall of fame).
- Pages: `/ninjathons` (a tab on Play), `/ninjathons/<slug>` (overview, the brief from the start, your team, your project, results) and `/admin/ninjathons` (list, editor, judging). `/admin` answers 404 to anyone who isn't an admin, signed out included.
- Checked in the browser with throwaway data on dev (removed afterwards): the list, an upcoming event (no brief in the served HTML), a running one (the brief), results (scores averaged across judges, criteria, links), and the Hall of fame board. Desktop and phone widths, light and dark, nothing wider than the page, no console errors. Fixed on the way: the stage tag stretched across the card.
- 29 new tests (553 in all, all passing). Production build passes. Deployed to Convex dev.
- Open: the signed-in screens haven't been seen yet (registering, the team card, handing in, and the admin editor and judging screen); tests cover their functions. They get seen in the phase check.

### 12 Oct 2026 · Phase 9: Ninjathons rules
- Agreed and written up in [decisions §19](notes/decisions.md#19-ninjathons). Admins are `users.role: "admin"`, set only from the Convex CLI, behind `adminQuery` and `adminMutation` with denial tests like the Pro lock. Events last 1 hour to 7 days; the brief reaches players only from the start.
- Teams: an invite code each, one team per player per event, teams of 1 allowed when the event allows it, and changes lock at the start. Submissions are links only (repository and demo video) plus a description, editable until the server-side deadline.
- Judging: admins score every criterion from 0 to 10 against the event's weighted rubric, and can disqualify. Publishing gives 200 XP for submitting plus 1,000, 750 or 500 for the top 3, the participant and winner badges, and places on the Ninjathons board.
- Not in phase 9: Pro-created private events, paid entry, uploads, judges who aren't admins.

### 9 Oct 2026 · CI: the runner image no longer pulls from Docker Hub
- CI's "Build the runner image" failed with `429 Too Many Requests` from Docker Hub, which limits anonymous pulls and is often at that limit on GitHub's shared runners; nothing in the code was wrong.
- `runner/Dockerfile` now starts `FROM public.ecr.aws/docker/library/ubuntu:26.04`, Amazon's public mirror of Docker's official images (checked: the same digest as Docker Hub's `ubuntu:26.04`), and drops the `# syntax=docker/dockerfile:1` line, which also pulled from Docker Hub; BuildKit's built-in parser handles the file (`docker build --check` clean). The image is unchanged: a local build came entirely from cache.

### 9 Oct 2026 · Content: Rotate Array's slow solution timed out too narrowly
- CI failed `problems:check` on the phase 8 pull request: `slow-one-step-at-a-time.js` (O(n × k)) finished the largest test in 972 ms against the 1000 ms limit, since V8's `unshift` is quick. Locally it took 2.4 s, so the margin depended on the machine.
- Rotate Array is now version 2: up to 200,000 numbers (was 100,000) and a new hidden test rotating 200,000 by 199,999, about 4× the old worst case for the slow solution (10.2 s locally) and still instant for the references (3 to 4 ms). The earlier tests are unchanged. `problems:check rotate-array` passes; seeded to dev.

### 9 Oct 2026 · Phase 8 done
- The check passes ([decisions §18](notes/decisions.md#phase-8-done-9-oct-2026)): every Pro function (6 now) is called signed out, free and lapsed and refuses, and the coverage test fails for any new Pro function without a denial test.
- Roadmap pages mark Pro modules (the Pro tag, a lock on each lesson, a link to Pro); tutorials inside them stay open. `learn.roadmap` gained `locked` per lesson and its denial test. Checked in the browser on Programming basics, signed out.
- The live webhook checked end to end in test mode: a subscription made through Stripe's API for a throwaway player sent a real, signed `customer.subscription.created` to Convex dev, which wrote Pro until 11 Nov (period end plus 2 days); cancelling sent `customer.subscription.deleted`, which ended Pro. The player, its Stripe customer and the throwaway function were removed.
- The 1v1 rating chart checked with sample data on a throwaway page (removed): the line, the tier grid and the hover readout.
- Messages for `ALREADY_PRO`, `NO_BILLING`, `PRICE_NOT_FOUND` and `UNAUTHENTICATED`. 1 new test (524 in all, all passing). Production build passes. Deployed to Convex dev.
- Left for whenever you're signed in (tests cover them): a purchase through `/pro` with the test card (Checkout, the welcome, Manage billing), the profile editor (saving, the Pro prompt, pinning), and a Pro lesson opening for a Pro player. Still open from earlier phases: phase 6's check by hand, and the signed-out header overflow (its own task).

### 9 Oct 2026 · Phase 8: the Pro page
- `/pro` ([decisions §18](notes/decisions.md#the-pro-page-as-built-9-oct-2026)): what Pro adds and what stays free, monthly or yearly with Stripe's prices (yearly also shown per month, with how much less it is), and a button for each state: sign in, Get Pro (Checkout), or Pro's renewal date and Manage billing (the portal). Coming back from Checkout shows a confirmation that turns into a welcome once the webhook has written Pro. Linked from Settings (Plan).
- New `stripePrices` table, copied from Stripe hourly by `billing.syncPrices`; run once on dev and read €8.00 monthly and €69.00 yearly from the test account, the first real call to Stripe's API.
- Checked in the browser signed out, at desktop and phone widths, light and dark: prices, the toggle, the sign-in button, the cancelled and success notes, nothing wider than the page, no new console errors. Fixed on the way: on phones the price card now comes before the feature lists.
- 1 new test (523 in all, all passing). Production build passes. Deployed to Convex dev.
- Open: the signed-in states (Checkout, the welcome, Manage billing) and a real webhook delivery wait for a test purchase.

### 9 Oct 2026 · Phase 8: the profile editor, themes and Pro options
- `/settings/profile` ([decisions §18](notes/decisions.md#the-profile-editor-as-built-9-oct-2026)): bio, links, favourite languages, theme, the Pro options and pins, with the real profile as a live preview of the draft. Linked from Settings and as "Edit profile" on your own profile.
- New `profiles` table (deleted with the account). Free fields and pins through `userMutation`s with server checks (https links only, 160-character plain-text bio, 3 languages, 3 pins of your own accepted Submits, nothing from today's daily or an unfinished weekly set).
- 10 themes in `convex/lib/themes.ts` (3 free, 4 earned through badges, 3 Pro), every one passing the contrast check in light and dark. Pro options: accent with a contrast check, 5 banner patterns, 5 heading fonts, section order and visibility. Free players can preview them; saving is refused, and their profile shows the last free theme and none of the Pro values.
- The Pro short URL `/<username>`; non-Pro names go to `/u/`. Five more route names reserved as usernames, with a test that every top-level route is.
- The denial tests now cover `profiles.get`, `profiles.saveTheme` and `profiles.saveCustom` (5 Pro functions in all); the coverage test flagged all three before their tests were written.
- Checked in the browser on a throwaway page (removed) drawing the real profile in Default, Terminal, Editorial, Blueprint (dark, custom accent, sections moved and one hidden) and Royal: theme colours, banners and fonts apply, the stats block keeps the platform's colours, nothing wider than the page. The editor itself hasn't been seen, since the pane isn't signed in; tests cover its functions.
- 34 new tests (522 in all, all passing). Production build passes. Deployed to Convex dev.
- Open: try the editor signed in (saving, the Pro prompt, pinning).

### 9 Oct 2026 · Phase 8: profile pages
- `/u/<username>` ([decisions §18](notes/decisions.md#profile-pages-as-built-9-oct-2026)): server-rendered from `profiles.get`, then live. Header (avatar, name, username, Pro badge, level and title, country, join month), the fixed stats block (1v1 and Territory ratings or placement games left, global rank, 1v1 record, problems solved, daily streak), the activity grid, the 1v1 rating chart, badges (earned first, locked on request) and the last 10 finished games.
- Old usernames redirect permanently to the new one while held (checked on dev: a held name answered 308 to `/u/dnis`, then 404 once removed); unknown names are 404.
- New `activityDays` table, kept on every accepted Submit and finished lesson and removed with the account; `profiles:backfillActivity` filled it for the two dev accounts.
- Checked in the browser at desktop and phone widths, light and dark: no console errors, no page scroll sideways from the profile. Fixed on the way: the grid opened at its oldest weeks on phones (now at this week, labels pinned), and recent games were cut off on phones (now wrap).
- Found and flagged as a separate task: the signed-out site header overflows sideways at about 800 to 850 pixels on every page.
- 8 new tests (488 in all, all passing). Production build passes. Deployed to Convex dev.
- Open: bio, links, favourite languages and pinned solutions wait for the editor; the rating chart hasn't been seen with real data (no dev account has 10 rated games).

### 9 Oct 2026 · Phase 8: Stripe, entitlements and the Pro lock
- Stripe set up in test mode ([decisions §18](notes/decisions.md#payments-and-the-pro-lock-as-built-9-oct-2026)): the Pro product with €8 monthly and €69 yearly prices, the customer portal, and a webhook destination pointing at Convex dev. The keys are in the Convex dev environment.
- `POST /stripe` checks the signature (`convex/lib/stripe.ts`, no SDK), records each event once (`stripeEvents`), reads the subscription back from Stripe and writes `entitlements` through `lib/billing.ts`, the only writer: Pro to the period end plus 2 days while active, trialing or past due; ended at once when cancelled or unpaid; an ended subscription can't take Pro from one still running. `stripeCustomers` links players to customers.
- `billing.checkout` (monthly or yearly, the product's newest active price) and `billing.portal` through a new `userAction` wrapper; `billing.plan` for the app. No Pro page yet: Checkout returns to `/pro`, which comes with the app screens.
- The Pro lock: `learn.lesson` sends roadmap lesson text outside the free module only to Pro players (`locked: true` otherwise, outline and exercises kept), and `learn.open` refuses them, so the lesson can't finish. Tutorials stay free inside Pro modules. The lesson page shows a Pro panel instead of the text; checked signed out in the browser (`/learn/pb-loops`), with the text absent from the served HTML and a free-module lesson unchanged.
- Account deletion removes the plan and the customer link and deletes the Stripe customer, which cancels the subscription.
- The phase check's tests: `convex/pro.test.ts` calls every Pro function signed out, free, lapsed and Pro, and fails when a function that checks Pro has no denial test (checked by adding one without a test). 29 new tests (480 in all); the two that judge real Python timed out in the full run and pass alone, as before. Deployed to Convex dev; an unsigned POST to `/stripe` gets 400.
- Open: no real Stripe delivery has reached the webhook yet (a test Checkout will do it once the Pro page exists); Convex warns the account is over the Free plan limits.

### 8 Oct 2026 · Phase 8: Profiles and Pro rules
- Agreed and written up in [decisions §18](notes/decisions.md#18-profiles-and-pro): free profiles at `/u/<username>` with a fixed stats block, pinned solutions (never from a running daily or weekly) and redirects from old usernames; 10 themes (3 free, 4 earned by level and 1v1 tier, 3 Pro); Pro customisation (accent with a contrast check, pattern banners, no uploads in V1, heading font, section order, a short `/<username>` URL), previewable by everyone but saved only by Pro.
- Payments: Stripe Checkout and the billing portal in test mode; the `/stripe` webhook reads each subscription back from Stripe and is the only writer of `entitlements`. VAT (Stripe Tax or a merchant of record) and regional prices are decided at release ([§2](notes/decisions.md#2-payments-stripe) updated).
- The Pro lock: roadmap lesson text outside the free module; saving custom profile values. A test calls every Pro function as signed out and free, and another fails if a Pro function is missing from it.
- Open: the Stripe test keys go into the Convex dev environment before Checkout can be tried.

### 8 Oct 2026 · Phase 7 done
- The check passes: 3 roadmaps (Programming basics, Data structures and algorithms, Interview prep) and 20 tutorials are on dev, and HTML and CSS challenges work (the judge checked in the browser and in `problems:check`; Submit covered by tests).
- Interview prep, written and seeded: 5 modules (How interviews work free; Edge cases and complexity; Spotting the pattern; From brute force to optimal; Mock interviews), 11 lessons on the interview process itself, each ending in a new problem.
- 10 new problems, each with JavaScript and Python references and wrong answers: First Unique Character, Merge Sorted Arrays, String to Integer, Rotate Array, Group Anagrams, Top K Frequent, Maximum Product Subarray, Minimum Window Substring, Valid Sudoku, Word Ladder. Five also have slow solutions that time out.
- `problems:check` passes for 88 problems, 6 weekly sets, 41 lessons and 3 roadmaps.
- Still open from phase 7, for whenever they come up: the signed-in states haven't been seen in the browser (opening and finishing a lesson, the rewards line, a web challenge Submit, the Docs tab inside the solve view, duel and Territory); tests cover them. The Docs tab has no references yet for Java, C#, C++ and Rust.

### 8 Oct 2026 · Phase 7: the docs library
- `npm run docs:import` builds the library from `docs-library/mdn.json` and `python.json`: 498 MDN pages (JavaScript, HTML, CSS) at a pinned commit of mdn/content and 89 Python 3.14 pages, converted to Markdown (`scripts/lib/docs`, 6 tests) and uploaded to Convex, replacing the previous import ([decisions §17](notes/decisions.md#17-learn), as built). Imported to dev.
- `docPages` with full-text search (featured pages first with no query, exact names first with one), `docSets` for each set's version and license line, `docViews` for pages opened in matches.
- A Docs tab in the solve view, the HTML and CSS challenges, duels and Territory games, for the language in use; links between library pages open in the panel, others on MDN in a new tab, and every page ends with its license line and source.
- In a 1v1 match each page opened is noted, and the result page and share card say "used 2 doc pages". Account deletion removes the player's doc views.
- Checked in the browser on a throwaway page (removed): searching "map" and "heapq", reading Array.prototype.map(), following its link to Array, the license footer, no `javascript:` links. Fixed on the way: Python's quoted code was turning into italics, now inline code.
- 9 new tests (451 in all). Production build passes. Deployed to Convex dev.
- Open: the Docs tab inside the signed-in screens (solve view, duel, Territory) hasn't been seen, since the pane isn't signed in.

### 8 Oct 2026 · Phase 7: tutorials and the DSA roadmap
- The 15 remaining tutorials: two pointers, sliding windows, prefix sums, binary search, binary search on the answer, stacks, sorting and intervals, heaps, grids (BFS and DFS), graphs, DP basics, DP on sequences, greedy, matrices, and number tricks. All 20 are written.
- Data structures and algorithms, written and seeded: 5 modules (Arrays and hashing free; Searching and sorting; Stacks, windows and heaps; Graphs; Dynamic programming and greedy), 15 tutorials and its own lesson, Shortest paths with Dijkstra.
- 7 new problems, each with JavaScript and Python references and wrong answers: First and Last Position, Smallest Divisor, Last Stone Weight, Path Exists, Spiral Order, Greatest Common Divisor, Lowest-Cost Path (Dijkstra on a grid; rejects right-and-down DP and step-counting BFS). Smallest Divisor, Last Stone Weight and Greatest Common Divisor also have slow solutions that time out.
- Worked examples in tutorials are now cousins of their exercises, never their solutions ([curriculum](notes/curriculum.md)); the hash maps tutorial written earlier was changed to match.
- `problems:check` passes for 78 problems, 6 weekly sets, 30 lessons and 2 roadmaps. Both roadmaps and the Learn page checked in the browser; a tutorial opened from the DSA roadmap leads on in DSA. 442 tests pass. Production build passes.

### 8 Oct 2026 · Phase 7: Programming basics roadmap
- The curriculum outline agreed and written up in [notes/curriculum.md](notes/curriculum.md): 20 tutorials, 3 roadmaps, 41 lessons and 32 new problems; linked lists and trees wait for ListNode and TreeNode types.
- Programming basics, written and seeded to dev: 5 modules (First steps free; Loops and lists; Functions and collections; Solving problems; Your first web page), 9 lessons of its own and 5 tutorials, 4 of them new (Big O in practice, Reading input and printing output, Your first web page, CSS: the box model and flexbox). Every lesson shows JavaScript and Python side by side.
- 12 new easy problems, each with JavaScript and Python references and wrong answers for the usual beginner mistakes: Seconds to Minutes, Grade Letter, Count Evens, Sum of Digits, Largest in List, Second Largest, Count Vowels, Reverse Words, Celsius to Fahrenheit, Leap Year, Average of a List, Is Sorted.
- 3 new HTML and CSS challenges: Links and Images, Nav Bar, Sign-up Form. Web checks can now compare attributes (`href`, `alt`, `type`, `for`; `required` only has to be present).
- A tutorial in several roadmaps now takes its place and next lesson from the roadmap it was opened from (`?roadmap=`), so the DSA roadmap won't send people into Programming basics.
- `problems:check` passes for all 71 problems, 6 weekly sets, 14 lessons and the roadmap. The roadmap page and lessons checked in the browser. 1 new test, 442 in all. Production build passes.

### 8 Oct 2026 · Phase 7: HTML and CSS challenges
- A web challenge is a problem folder with `"mode": "web"`: target and starter pages, the files the player edits, viewport widths and checks comparing elements' count, text, computed styles and boxes with the target's ([decisions §17](notes/decisions.md#17-learn), as built).
- One judge (`lib/web-judge.ts`) renders both pages in sandboxed iframes, with no scripts, and runs the checks at each width. The solve view runs it on Run and Submit; `problems:check` runs it in headless Chrome or Edge through `playwright-core` (new dev dependency, no browser download; CI uses the runner's Chrome) and requires the reference to pass, the starter and every wrong answer to fail, and every check to match something in the target.
- The web solve view: HTML and CSS tabs (the given file read-only), your page and the target side by side, an overlay at half opacity, and a Checks list with the first difference per check.
- `web.submit` records Submits (`webSubmissions`, with the code for V1.1's server re-check) and gives solve XP (`solve:<slug>:web`) and lesson progress on an accepted one. Web challenges count for solve milestones but not language badges, show in the library as HTML & CSS, and never reach the runner, daily, 1v1, Territory or weekly sets.
- 2 challenges: Shopping List (HTML; checks caught bullets, wrong order, divs for headings) and Profile Card (CSS at 800 and 320 pixels; caught off-centre, overflow on phones, content-box sizing, stacked layout). Seeded to dev.
- Checked in the browser on a throwaway route (removed): starter 0/10 with each difference named, the reference Accepted 10/10, side by side and overlay rendering, no console errors. Fixed on the way: a preview iframe whose source changed stayed blank, now remounted per source.
- Fixed a Learning test missed in the last entry (the board list). 3 new tests, 441 in all, all passing. Production build passes. Deployed to Convex dev.
- Open: Submit and its rewards haven't been seen signed in (tests cover them).

### 8 Oct 2026 · Phase 7: lessons, roadmaps and the Learning board
- Content as files: `learn/lessons/<slug>/` (`lesson.json`, `lesson.md`) and `learn/roadmaps/<slug>/` (`roadmap.json`, `intro.md`), checked by `problems:check` (1 to 3 exercises, 4 to 6 modules of 2 to 4 lessons, only the first module free, a roadmap lesson in one module, a badge per roadmap) and seeded by `problems:seed`, both when run with no slugs.
- Tables `lessons`, `roadmaps`, `lessonProgress`, `roadmapProgress`, `learningXp` (`convex/learn.ts`, `convex/lib/learn.ts`). Opening a lesson signed in records it and finishes it if its exercises are already solved; an accepted Submit finishes any opened lesson waiting on that problem, then its module (100 XP) and roadmap (badge). The solve view's rewards line names the lesson and module finished.
- A weekly set's problem can be an exercise; it stays out of the lesson until its week, and every lesson needs one exercise outside the sets ([decisions §17](notes/decisions.md#17-learn)).
- Pages: `/learn` (roadmaps with your progress, tutorials), `/learn/<slug>` (the lesson, its exercises with Solve buttons, its place in a roadmap, previous and next), `/roadmaps/<slug>` (modules down a path, each filling in once finished, the free preview marked). Server-rendered with the signed-out view for search, then live. Learn is in the main nav.
- Learning and Learning this month boards on Leaderboards, Global, Country and Group. 4 badges (First lesson, one per roadmap; 37 in all). Account deletion removes the new rows.
- First tutorial, Hash maps and sets (Contains Duplicate, Two Sum, Valid Anagram), seeded to dev and checked in the browser at desktop and phone widths: rendered on the server, 404 for unknown slugs, no console errors.
- 4 new tests (438 in all; the two that judge real Python can still time out when the whole suite runs at once). Production build passes. Deployed to Convex dev.
- Open: the signed-in states (opening, finishing, the rewards line) haven't been seen in the browser, since the pane isn't signed in; no roadmap page seen yet, as no roadmap is written.

### 8 Oct 2026 · Phase 7: Learn rules
- Agreed and written up in [decisions §17](notes/decisions.md#17-learn): tutorials and 3 roadmaps, no separate courses; one kind of lesson, finished when opened and its exercises solved (earlier solves count); 15 XP per lesson, 100 per module, 4 badges and a Learning board; the free first module is marked now and locked in phase 8; HTML and CSS challenges checked in the browser against a target page (DOM and computed styles), practice only; curated MDN and Python docs; lessons and roadmaps as files checked and seeded with the problems.
- Phase 6's check (a real group game by hand) is left for the end; phase 6 stays in progress.

### 8 Oct 2026 · Phase 6: bots in your own lobby
- `npm run territory:sim -- [bots] --join <code> [--pace <seconds>]`: the bots (default 2) take seats in a lobby you opened, keep them alive with heartbeats, and play once you start it, waiting about 60 s between Submits (`--pace`) so a person has a chance. They stay afterwards; the teardown removes them and every game only bots played, but keeps games a person played in.
- For testing alone; it doesn't count as the phase check. Clerk's development instance takes test emails (`name+clerk_test…@example.com`, code 424242) for more real accounts, each in its own browser profile or private window.
- Checked: a bad code fails cleanly. Joining a real lobby needs a signed-in host, so it hasn't been run end to end yet.

### 8 Oct 2026 · Phase 6: game screen, Territory board, bot games
- `/territory/<id>`: the countdown (players, ratings, languages, the map's size), then the HUD (server timer, one score bar with a marker at the winning points, everyone's points and regions, Give up) over the map and a solve-style workspace. Picking a region shows why you can or can't take it and the problem that would; the editor follows that problem (drafts per game, problem and language), with Skip, Run and Submit, and says after an accepted Submit whether it took the region, came too late, or is waiting on an earlier one. The game feed, and at the end the placement, rating change, XP, badges and final standings.
- The map (`components/territory/hex-map.tsx`) is SVG hexes, each a button: held regions in their player's colour with the player's initials, a lock while shielded, regions you can take dashed. Checked in light and dark on a throwaway page with made-up owners (both map sizes). Two player colours added for 5 and 6 players, amber and fuchsia ([design.md 2.4](notes/design.md)).
- Territory board on Leaderboards: by rating, with the 1v1 trust rules, Global, Country and Group. 1 new test (434 in all).
- `npm run territory:sim [players]`: bots in a lobby started like a host's Start (the start is now `startLobby`), Submitting reference solutions (and 1 in 5 wrong ones) for the most valuable region they can take, judged in the real Vercel Sandbox; then every trace removed. 3 bots on dev: 66 Submits, the whole map taken, then attacks, ended at time up after 30 minutes with places 1, 1, 3 (the last capture changed both leaders' scores at once, so they tie): PASS. 6 bots on the 61-region map: 116 Submits, all 107 points taken, time up, places 1 to 6 (two on 17 points split by regions held): PASS.
- Production build passes. Deployed to Convex dev.
- Open: none of the signed-in pages (Play's Territory tab, lobbies, the game screen) has been seen in the browser, since the pane isn't signed in; a real game by hand is the phase check. No share card for Territory results yet.

### 8 Oct 2026 · Phase 6: lobbies and Find a match
- Lobbies (`convex/territoryLobbies.ts`): a host opens one, on its own or for a group (members only), and shares `/lobby/<code>`; up to 6 join, each with their own language; the host starts with the 3 to 6 who sent a heartbeat in the last 30 s. A lobby closes after 15 minutes or when the host leaves. Ranked lobbies need everyone at 10 ranked Territory games and within 400, checked at the start.
- Find a match (`convex/territoryQueue.ts`): ranked, with the 1v1 range; `groupPlayers` gathers the closest players in range of everyone already gathered and starts at 6, or at 3+ once the longest-waiting has waited 30 s.
- One thing at a time: joining a queue or lobby leaves the others (a host's lobby closes); a game or 1v1 match takes its players out of every queue and lobby. Account deletion takes a player out too.
- Pages: Play has a 1v1 race / Territory switch (`/play/territory`), with Find a match and Open a lobby (Ranked or Unranked, for anyone with the link or a group); the lobby page with the link, players and their languages, Join, Start and Leave; a Territory card on group pages with the group's open lobbies and "Start a Territory lobby with the group". The banner under the header covers Territory games too. The language picker is shared by both modes.
- 14 new tests (433 in all). Production build passes. Deployed to Convex dev.
- Open: the pages haven't been seen signed in (the browser pane isn't signed in); a started game has no screen yet.

### 8 Oct 2026 · Phase 6: Territory rules and game engine
- Rules agreed and written up in [decisions §16](notes/decisions.md#16-territory): ring values on both maps, home bases on corners, one problem deck per difficulty (8 easy, 8 medium, 5 hard, unsolved first), captures by when the Submit was sent, leavers place last with their regions open to attack, Find a match forms at 6 or at 3+ after 30 s, ranked lobbies with the 1v1 limits.
- The map and its rules are pure (`convex/lib/territoryMap.ts`): 37 regions and 65 points (33 wins) for 3 or 4 players, 61 and 107 (54 wins) for 5 or 6; claims at the region's level, attacks one harder (Hard stays Hard), 60 s shields, placements by points, regions, then who got there first.
- OpenSkill (Plackett–Luce) in `convex/lib/openskill.ts`, on the 1v1 scale (1500, uncertainty 500), checked against the openskill package's outputs, ties included.
- The engine (`convex/lib/territory.ts`, `convex/territory.ts`), with its own tables: a Submit names its region and is refused if it can't take it now; accepted Submits for a region apply in send order, waiting up to 2 minutes for an earlier one; a solve that comes too late takes nothing and keeps its problem. A game ends on a majority, at 30 minutes (after Submits sent in time), or when one player is left; leaving in the countdown cancels it. Counted ranked games rate everyone and give 15 / 40 / 20 XP; the Core holder badge (33 badges now).
- A player in a Territory game can't join the 1v1 queue or accept a challenge; Territory Submits don't count for the daily or weekly; account deletion removes a player's Territory rows.
- 17 new tests, 419 in all. The two 1v1 tests that judge real Python can time out when the whole suite runs at once; they pass on their own. Deployed to Convex dev.
- Open: no way into a game yet (lobbies and the queue come next), and no screen.

### 8 Oct 2026 · Phase 5 done
- The check passes: the daily pick ran by itself on dev at midnight UTC (8 Oct, Word Frequency), and the 6 weekly sets are written, checked and seeded (24 new problems, 54 in all).
- Still open from phase 5, for whenever they come up: the signed-in states of the Daily and Weekly pages, the solve-view chips and the rewards haven't been seen in the browser; the first unattended weekly start is Monday 12 Oct on dev (set 1, Running Totals), and the first settle with the top 10% badge on Monday 19 Oct. The six sets cover six weeks; more are needed before launch so the weekly never runs dry. `weekly.settle` reads a whole week at once, fine until a few thousand players a week.

### 8 Oct 2026 · Phase 5: weekly set 6, Building Up
- Set 6, `weekly/building-up` (dynamic programming, part two), 4 new problems, each with JavaScript and Python references, a wrong solution and a slow one: House Robber (easy), Paths Around Obstacles (medium; modulo 10^9 + 7, blocked first row and column), Equal Halves (medium; subset sum, beats handing items to whoever has less), Pop the Balloons (hard; interval DP, up to 200 balloons so O(n³) fits in Python too). 900 points in all.
- Equal Halves replaces the planned longest common subsequence, too close to Edit Distance in the library ([decisions §15](notes/decisions.md#the-first-6-sets-8-oct-2026)). Two fixes found by `problems:check`: a miscounted example in Paths Around Obstacles, and Equal Halves' first "no split" tests had odd totals, so the brute force ruled them out at once; now they have even totals with an odd half.
- `problems:check` passes for all 54 problems and 6 sets. Seeded to Convex dev: set 6 waits for Monday 16 Nov, its problems hidden from the library (checked in the browser). Production build passes; 393 tests.

### 8 Oct 2026 · Phase 5: weekly set 5, Top of the Heap
- Set 5, `weekly/top-of-the-heap` (heaps and greedy), 4 new problems, each with JavaScript and Python references, a wrong solution and a slow one: Kth Largest (easy; repeats count), Join the Ropes (medium; sorting once isn't enough), Smallest Covering Range (medium; up to 10,000 lists, ties go to the smaller start, widths past 32 bits), Running Median (hard; two heaps, the lower middle on even counts). 900 points in all.
- Task scheduling and merging sorted lists were dropped from the plan, since neither needs a heap ([decisions §15](notes/decisions.md#the-first-6-sets-8-oct-2026)). Smallest Covering Range allows 10,000 lists: with 1,000, scanning every list for the smallest still passed (518 ms).
- `problems:check` passes for all 50 problems and 5 sets; checked by hand that inserting into a sorted list times out on Running Median, as its hint says. Seeded to Convex dev: set 5 waits for Monday 9 Nov, its problems hidden from the library (checked in the browser).

### 8 Oct 2026 · Phase 5: weekly set 4, Lines on a Timeline
- Set 4, `weekly/lines-on-a-timeline` (intervals and sweep lines), 4 new problems, each with JavaScript and Python references, a wrong solution and a slow one: Can Attend All (easy), Most Meetings (medium; greedy by end against greedy by start), Rooms Needed (medium; a meeting may start the minute another ends), The Skyline (hard; sweep with a max-heap, no repeated heights). 900 points in all.
- Most Meetings replaces the planned Insert Interval, which is too close to Merge Intervals in the library ([decisions §15](notes/decisions.md#the-first-6-sets-8-oct-2026)).
- `problems:check` passes for all 46 problems and 4 sets. Seeded to Convex dev: set 4 waits for Monday 2 Nov, its problems hidden from the library (checked in the browser).

### 8 Oct 2026 · Phase 5: weekly set 3, Beyond the Grid
- Set 3, `weekly/beyond-the-grid` (graphs from edge lists), 4 new problems, each with JavaScript and Python references, a wrong solution and a slow one: Connected Components (easy; loops and repeated links), Fewest Terms (medium; topological levels, -1 on a cycle), Signal Time (medium; Dijkstra, against a fewest-links BFS and Bellman–Ford), Critical Links (hard; bridges with repeated links and 100,000-deep chains, any order through the `unordered` checker). 900 points in all.
- `problems:check` passes for all 42 problems and 3 sets. Seeded to Convex dev: set 3 waits for Monday 26 Oct, its problems hidden from the library (checked in the browser).

### 8 Oct 2026 · Phase 5: weekly set 2, Guess the Answer
- Set 2, `weekly/guess-the-answer` (binary search on the answer), 4 new problems, each with JavaScript and Python references, a wrong solution and a slow one: Integer Square Root (easy; the wrong one is a floating-point root, off by one just below squares near 2^53), Minimum Reading Speed (medium), Delivery Capacity (medium), Kth Smallest Pair Distance (hard; `k` passes 32 bits). 900 points in all.
- `problems:check` passes for all 38 problems and both sets. Seeded to Convex dev: set 2 waits for Monday 19 Oct, and its problems are hidden from the library (checked in the browser).

### 8 Oct 2026 · Phase 5: weekly set 1, Running Totals
- The 6 set themes are planned in [decisions §15](notes/decisions.md#the-first-6-sets-8-oct-2026): Running Totals, Guess the Answer, Beyond the Grid, Lines on a Timeline, Top of the Heap, Building Up.
- Set 1, `weekly/running-totals` (prefix sums and difference arrays), 4 new problems, each with JavaScript and Python references, a wrong solution and a slow one: Range Sum Queries (easy), Flight Bookings (medium), Subarray Sum Equals K (medium), Shortest Subarray with Sum at Least K (hard). 900 points in all.
- `problems:seed` now seeds every set that lists a problem it seeded, so new problems and their set go up without re-uploading the rest.
- `problems:check` passes for all 34 problems and the set. Seeded to Convex dev: the set waits for Monday 12 Oct, and its problems are hidden from the library until then (checked in the browser). 393 tests.
- Open: the first unattended start is Monday 12 Oct, 00:00 UTC on dev; the Weekly page with a running set can be checked then.

### 8 Oct 2026 · Phase 5: Weekly page
- `/weekly` (public, "Weekly" in the nav after Daily): the set's title and theme (markdown), the time left, its problems in order with difficulty and points, your clock or solve time on each and Solve, Carry on or Open; Your week: points out of the set's total with a bar, solved, total time, and the rewards. With no set this week it says so and points to the daily.
- The solve view's chip now covers both challenges (`components/solve/challenge-chips.tsx`): on a problem of this week's set it starts that problem's clock (`weekly.open`) and shows "Weekly · n pts" with the clock or solve time.
- `weekly.current` gives each problem's solve time. A Weekly card on the dashboard: your points this week and the set's title.
- Checked in the browser signed out, with no set on dev: the empty state on desktop and phone (no sideways scroll), no console errors. Production build passes; 393 tests. Deployed to Convex dev.
- Open: a page with a running set and the signed-in states haven't been seen; they can be once the first set is seeded.

### 8 Oct 2026 · Phase 5: weekly challenge engine
- Sets live in `weekly/<slug>/` (`set.json` and `theme.md`, [decisions §15](notes/decisions.md#weekly-sets-as-built-8-oct-2026)). `problems:check` checks them (3 to 5 problems, each with a folder and in no other set, a theme, a unique order); `problems:seed` seeds the problems, then the sets (`weekly.seedSet`). A set's problems are unreleased from their first seed, so they never show before their week.
- `weekly.start`, hourly: on Mondays (UTC) the next set by order becomes this week's and its problems join the library; last week is settled (`weekly.settle`: the top 10%, rounded up, of players with points earn Weekly top 10%, once). `force` starts a set on any day, for dev. With no set left it logs an error once.
- A Submit sent during the week to one of the set's problems scores 100 / 200 / 400 points by difficulty, timed from `weekly.open` (or the first Submit), with 25 XP per problem and 100 for the full set (`submissions.weekly`). After the week they're ordinary problems.
- Weekly board on Leaderboards: points, then less total time, with the time shown; last week's board stays readable and gets a final rebuild, older ones are deleted. `weekly.current` returns the set, its problems with your progress, and your total, for the Weekly page.
- An accepted Submit shows "Weekly · +n points" and "set complete".
- Checked: the set checker against throwaway sets (a missing folder, no theme, too few problems, a duplicate order, a problem in two sets); the Weekly tab in the browser, no console errors. 3 new tests. Production build passes; 393 tests. Deployed to Convex dev.
- Open: no sets written yet, so nothing has run on dev; the Weekly page comes next.

### 8 Oct 2026 · Phase 5: Daily page and Daily board
- `/daily` (public, "Daily" in the nav after Play): today's problem with its difficulty and tags, the time to the next problem, Solve or Carry on with your clock running, or your solve time; your streak, best, total solved and freezes, with a nudge when today isn't solved; today's fastest solves with language and time.
- The solve view starts your clock when today's daily opens (`daily.open`) and shows a Daily chip in the toolbar with the clock, or your solve time. An accepted Submit shows "+XP · Daily solved · n-day streak", and "freeze earned" when it earned one.
- Daily board on Leaderboards: streak, then total dailies solved, then who got there first; Global, Country and Group like the others. Rebuilt every 5 minutes with the rest.
- A Daily card on the dashboard: your streak and today's problem.
- The hourly pick ran by itself on dev at midnight UTC: 8 Oct's daily is Word Frequency (Thursday, Medium).
- Checked in the browser signed out: the Daily page (desktop and phone, no sideways scroll), the Daily board tab, no console errors. 1 new test. Production build passes; 390 tests. Deployed to Convex dev.
- Open: the signed-in states (clock, streak card, chip, rewards) haven't been seen in the browser.

### 7 Oct 2026 · Phase 5: daily challenge engine
- Rules agreed and written down in [decisions §15](notes/decisions.md#15-daily-and-weekly-challenges): one streak (the daily), dailies never repeat while unused problems are left, weekly sets are new problems hidden until their week, the daily's difficulty follows the weekday.
- Tables `dailyChallenges`, `dailyResults` and `streaks` (and the weekly tables, used next). `daily.pick` runs on the hour and picks the day's problem: never-used, the weekday's difficulty, then Medium, then any; with none left, the one used longest ago, with a warning in the logs. `daily.settleStreaks` at 00:05 UTC uses a freeze for a missed day or resets the streak.
- An accepted Submit sent on the day solves the daily (not in a match), timed from `daily.open` (or the first Submit): XP 30 + 5 per streak day after the first (max +50), a freeze every 7 days (max 2), and 4 new badges (7-, 30- and 100-day streaks; Weekly top 10% comes with the weekly). The submission records it (`submissions.daily`).
- `problems.unreleased` and `isListed` hide a weekly set's problems everywhere (library, solve page, Submit, matches, ghosts) until its week.
- `daily.today` (problem, reset time, your result and streak) and `daily.fastest` for the page. Account deletion removes streaks and results.
- 11 new tests. 389 tests (two runner tests time out only under the full suite's load, and pass alone). Deployed to Convex dev; today's daily there is Coin Change.

### 7 Oct 2026 · Phase 4 done
- Everything stays local until every phase is built; hosting and the private alpha with 10 to 20 friends move to the release stage (phase 10) ([decisions §12](notes/decisions.md#12-build-plan-phases)).
- Phase 4 is done on what can be checked locally: the runner load test passed (on Hobby) and a real match played end to end by hand.
- Still open from phase 4, for whenever they come up: challenges, ghost races and the share page haven't been tried by hand; the waiting message hasn't been seen; drives of replaced tests files aren't deleted.

### 7 Oct 2026 · Phase 4: first real match, by hand
- Two accounts on the dev deployment (one a Clerk `+clerk_test` account) played a ranked match from Find a match to the result, on Grid Shortest Path: queue, countdown, the problem revealed at the start, Submits judged in Vercel Sandbox, the result.

### 7 Oct 2026 · Phase 4: load test passed on Hobby
- The alpha stays on Vercel's Hobby plan; the load test counts as passed there: every verdict right at every load, at most ~40 judgings a minute before players wait ([decisions §5](notes/decisions.md#5-code-runner-vercel-sandbox)). Move to Pro if alpha players often wait, if the month's 5,000 sandboxes run low, and before launch.
- "Waiting for a free runner…": while a sandbox waits for Vercel's limit, the submission says so (`submissions.waitingForRunner`, set by the runner's `onWait`), on the solve view and the duel screen. A match Submit keeps its place in the race, which goes by when it was sent.
- `npm run load:test --local` runs the load test through the local runner (Docker image, or Node.js and Python), free: 20 at once × 2 rounds, 40/40 right, Submit p50 2.4 s and p95 3.3 s.
- 5 new tests (waiting for and retrying a refused sandbox with the SDK faked, 1 vCPU by default, giving up after 90 s; the waiting mark shown and cleared). 371 tests. Deployed to Convex dev.
- Open: the waiting message hasn't been seen in the browser (it needs a real rate limit while signed in).

### 7 Oct 2026 · Phase 4: runner load test
- `npm run load:test [at once] [rounds] [slug]` (`scripts/load-test.ts`): starts judgings together through the dev deployment, all 7 languages, mostly Submits, and reports p50, p95 and errors.
- First run, 20 at once: 9 of 20 failed with Vercel's 429 "vCPUs allocation rate limit exceeded". The Hobby plan allows 20 rising to 40 vCPUs a minute and 10 sandboxes at once ([decisions §5](notes/decisions.md#5-code-runner-vercel-sandbox)).
- Fixes: a refused sandbox waits and retries for up to 90 s instead of failing; sandboxes use 1 vCPU (`SANDBOX_VCPUS`), measured as fast as 2, so twice as many fit in the quota.
- After: 20 at once × 3 rounds, 60/60 right, Submit p50 5.8 s, p95 24.9 s; 10 at once × 3 rounds, 30/30 right, Submit p50 3.8 s, p95 12.6 s. Every verdict right and no errors at any load; above ~40 judgings a minute, verdicts wait for the quota.
- Open: on Hobby, a busy moment (more than ~40 Runs and Submits a minute) makes players wait tens of seconds; Pro (150 rising to 5,000 vCPUs a minute) removes that, and is needed at launch anyway. Players see "Judging…" while waiting; a "waiting for a free runner" message would be clearer.

### 7 Oct 2026 · Phase 4: tests in batches
- Function-mode tests now run many per process: the harness frames them on stdin, each driver (all 7) loops, times the call itself and marks the end of each test's output. Visible examples and hidden tests run in separate processes, so an example can't reach a hidden input. A timer kills a test that runs past its limit; full programs keep one process per test.
- Drives only for hidden inputs of 1 MB or more (`testDrives.bytes`): below that, uploading is faster than a mount.
- Two Sum Submit, start of the day → now: C++ 5.9–6.3 → 4.5–4.6 s, C# 5.2–5.6 → 4.2–4.3 s, Java 4.0–5.0 → 4.1–4.6 s, Rust 4.2–4.5 → 3.4 s, JavaScript 2.5–2.7 → 2.1–2.7 s, Python 2.3–2.9 → 2.0–2.3 s, TypeScript 3.7–3.9 → 2.1–2.3 s ([decisions §5](notes/decisions.md#5-code-runner-vercel-sandbox)).
- 4 new driver tests (batch results and printed output per test, a slow or crashing test mid-batch, examples apart from hidden tests). 366 tests; `problems:check` passes for all 30 problems, slow solutions still time out. Deployed to Convex dev.
- Open: the compiled languages are still above the 3 s target, mostly sandbox start-up (1.5–2 s) and compiling; warm sandboxes are the next lever, a launch decision.

### 7 Oct 2026 · Phase 4: isolated user code, and hidden tests on drives
- Security fix found while measuring: the user's code could read the job file in the sandbox (every test input) and print hidden inputs during a visible example. Now it runs as `nobody` through `setpriv` with every capability dropped (Vercel Sandbox hands all of them to every process), in its own folder, after the harness has deleted the job. Probed in both images: it can't read the harness's files or memory or switch back. The local Docker runner runs jobs the same way; a new test checks it.
- Hidden test inputs on Vercel drives: `testDrives` and `testDrivesFill.fill` (inputs only, both formats, readable only by the harness). The first Submit of a tests file fills its drive in the background; later Submits mount it instead of uploading. On for the compiled languages only (`SANDBOX_TEST_DRIVES`), since a mount slows the managed image's start more than it saves.
- Measured on Two Sum, median Submit with drive / without: C++ 4.24 / 4.46 s, Java 4.06 / 4.91 s, C# 4.75 / 5.29 s, Rust 4.07 / 4.50 s. Before this work (same day): C++ 5.9–6.3 s, C# 5.2–5.6 s, Java 4.0–5.0 s, Rust 4.2–4.5 s.
- 351 tests. Deployed to Convex dev.
- Open: drives of replaced tests files aren't deleted; all tests in one process is the next speed step.

### 7 Oct 2026 · Phase 4: clear error for a misnamed function
- Closes the known gap from phase 2 ([decisions §8](notes/decisions.md#8-launch-languages)). When an error is in the driver and not in the user's lines (a wrong name like `twosum`, wrong parameter types, no class Solution), the verdict is a Compile error: "Your code needs a function named twoSum, with the parameters and return type of the starter code…", then the starter code, then the original error.
- Each language spec gains `entryName` (twoSum, two_sum, TwoSum) and `missingEntry`: an error in `NjMain.java` or `driver.cs` but not the user's file (Java, C#); errors only on lines after the user's code (C++, Rust); the driver's own "not defined" error (JavaScript, TypeScript, Python), reported once as a Compile error instead of a runtime error on every test.
- Errors in the user's own code are left as they are.
- 2 new driver tests, run in all 7 languages through the runner image. 350 tests; `problems:check` passes for all 30 problems.

### 7 Oct 2026 · Phase 4: share cards
- `matches.result`: a finished match's result, public so it can be shared; null while the match is on, so a link can't reveal a live problem. Ratings (as the match left them) and rating changes only for players past their provisional games.
- `/m/[matchId]`: the public result page ("@ada beat @bob in 4:12", the problem, both sides with language, tests, solve time and Submits, then Play a match), with a link preview from `/m/[matchId]/card`: a 1200 × 630 PNG drawn by `lib/share-card.tsx` with `next/og`, dark, in the duel colours. Ghost races and time-up results have their own wording.
- The duel result has Share (the phone's share sheet, or copies the link) and Card (opens the image).
- Checked in the browser: the card for a solved, a ghost and a time-up result (from a temporary sample route, since removed), and the page and card for a bad id (not-found text, 404). 1 new test. Production build passes; 336 tests. Deployed to Convex dev.
- Open: the page with a real match hasn't been seen yet; link previews need the production domain set as `metadataBase` before launch (they use the current host until then).

### 7 Oct 2026 · Phase 4: ghost races
- `convex/lib/ghosts.ts` and `convex/ghosts.ts`: a ghost is a real player's solve from a finished match, as the times and test counts of their Submits. `ghosts.start` makes an unranked match (`source: "ghost"`) with a ghost player row (`matchPlayers.ghost`), and `ghosts.step` replays each Submit at the same moment after the start, so the progress bars, feed, toasts and "earliest send wins" all work as in a live match.
- The pick: someone else's solve of a problem you haven't solved if possible, among the 5 closest to your rating, from the last 200 finished matches. The recorded player isn't in the race (ghost rows never count as their open match). No rating change and no match XP.
- Play offers "Race a ghost" when nobody is waiting, or after 20 s in the queue. The duel screen labels it "Ghost of @name" and "Ghost race · no rating change", with a fainter progress bar; the result says "You beat the ghost" or "The ghost won".
- 3 new tests. Production build passes; 335 tests. Deployed to Convex dev.
- Open: not checked in the browser yet; there are no ghosts on dev until someone wins a real match there. `ghosts.available` reads up to 200 matches, fine for the alpha, to revisit with more players.

### 7 Oct 2026 · Phase 4: challenges
- `challenges` table and `convex/challenges.ts`: challenge by username or make a link (`/challenge/<code>`, the 8-character codes groups use, now in `convex/lib/codes.ts`). Ranked or unranked; unranked may fix the difficulty. Expires after 15 minutes; at most 5 open, one per opponent. Clear errors for an unknown player, yourself, a duplicate.
- Ranked limits: 10 ranked games each and a gap under 400, checked when sent (for a link, the sender only) and again on accept; the daily pair limit applies when the match ends, as for every ranked game.
- Accepting makes the match at once; both players' other sent challenges are cancelled when their match starts.
- `/play` is now Play: language picker, challenges for you (Accept, Decline) and yours (Copy link, Cancel), then Find a match and Challenge someone side by side. `/challenge/[code]` shows the sender, ranked or not, difficulty, expiry, and why you can't accept when you can't.
- A banner under the header on every signed-in page: "You're in a match · Back to it", or "@ada challenges you · See challenge". A match in its countdown opens by itself, so a challenger who wandered off doesn't miss it.
- 7 new tests. Production build passes; 332 tests. Deployed to Convex dev.
- Open: not checked in the browser yet (needs two signed-in accounts).

### 7 Oct 2026 · Phase 4: duel screen
- `/duel/[matchId]`: a countdown card (you vs them, ratings when not provisional, languages, difficulty and time limit, seconds to the start, Leave), then the HUD (server timer, red in the last minute; both progress bars in the duel colours with tests passed and Submits; Give up) over the solve layout, then a result banner (won, lost or draw and why, rating change, match XP, badges, a note when the pair limit stopped the game counting, Find another match).
- The editor opens in the language picked before the match; code is kept per match and language in this browser. Submit shows the 10 s cooldown; Run and Submit stop at time up. No hints in matches.
- Left panel: Description and a Match feed (Submits as tests passed, never code). A toast bottom-right when the opponent submits or gives up.
- `matches.get` takes any string (a bad link shows "not found") and returns the test count for the progress bars. The verdict panel can leave out practice XP, since a match shows its rewards with the result.
- Production build passes; 325 tests. Deployed to Convex dev.
- Open: not checked in the browser yet (needs two signed-in accounts); the client clock isn't corrected against the server's, so a wrong computer clock shows a wrong timer (the server still decides). (The way back to a running match came with challenges: a banner on every page.)

### 7 Oct 2026 · Phase 4: matchmaking
- Find a match: `matchQueue` (one row per player, with language and rating) and a pairing pass (`queue.pass`) that runs as soon as someone joins, then every 2 s while anyone waits. The rating range starts at ±100 and widens by 50 every 5 s; after a minute anyone is a fair opponent. Longest waiting first, closest rating wins.
- The page sends a heartbeat every 10 s; a row not seen for 30 s is dropped, so nobody is matched after closing the tab. A single `matchmaking` row keeps two pass loops from running at once.
- `/play` page: language picker (remembered in this browser), Find a match, waiting time, players waiting, your 1v1 rating, Cancel. "Play" is first in the nav. When matched it opens `/duel/[id]`.
- 10 new tests. Production build passes; 325 tests. Deployed to Convex dev.
- Open: `/duel/[id]` doesn't exist yet (next step), and the page hasn't been checked signed in.

### 7 Oct 2026 · Phase 4: match engine
- Match rules agreed and written down in [decisions §14](notes/decisions.md#14-1v1-matches): difficulty and time limit from the players' average rating, each player's own language, first accepted Submit wins by the time it was sent, best Submit wins at time up, 10 s between Submits.
- Tables `matches`, `matchPlayers` and `matchEvents`; submissions carry `matchId`. `createMatch` in `convex/lib/matches.ts` picks a problem neither player has solved and schedules the start (after a 10 s countdown) and time up on the server clock.
- `matches.get` shows the clock, both players' progress (counts only) and the feed, and the problem only once the match is active; `matches.current` finds your open match; `matches.forfeit` cancels during the countdown and loses after it.
- Results: ranked games within 3 per pair per day change both ratings (`recordDuel`) and give match XP (10, or 25 for a win). 7 new badges: First win, Comeback, and one per rating tier.
- Account deletion removes the player's match rows and feed events.
- 11 new tests, one of them judging real code through the local runner.
- Open: nothing makes matches yet (matchmaking and challenges are the next steps) and there's no duel screen yet. The schema and functions are pushed to Convex dev.

### 7 Oct 2026 · Phase 3 done
- The check passes, by hand in the browser on Convex dev: an accepted Submit showed +10 XP and the First solve badge, a repeat solve explained why there was no XP, and the dashboard and the Level board (Global, Country, Group) updated after the next rebuild.
- Also checked signed in: settings (country set and cleared), creating a group, its page and board, leaving it.
- Fixed while checking: `/groups` and `/groups/[id]` crashed on load, because their signed-in queries ran before Convex had the sign-in token; they (and the Submissions tab) now wait for it. The leaderboard no longer flashes the signed-out message while sign-in loads. Edge has no name for Western Sahara (EH), so it has a fallback.
- Open: solves from before phase 3 gave no XP or badges (only on dev; there are no real users yet).

### 7 Oct 2026 · Phase 3: progression in the app
- Dashboard: level card with the XP bar, your Level board rank, badges earned, groups.
- Solve view: an accepted Submit shows +XP, a new level and new badges; a repeat solve says why there's no XP. Submissions record `levelReached`.
- New pages: `/leaderboards` (Level, This month, 1v1; Global, Country, Group; your row pinned, Jump to me, paging), `/badges` (by area, rarity, yours), `/groups` and `/groups/[id]` (create, join, invite code, members, owner controls, restore), `/settings` (country, or none).
- Header: Leaderboards and Badges links; on phones the nav folds into a menu so the header no longer scrolls sideways at 375 px. Groups and Settings are in the account menu.
- `user.setCountry` (ISO codes, `convex/lib/countries.ts`); a group page or board you can't see returns nothing instead of an error.
- Deployed to Convex dev; the leaderboard cron runs there. Checked in the browser signed out: leaderboards (all scopes), badges, light and dark, phone width. Production build passes; 306 tests.
- Open: the signed-in pages haven't been checked by hand yet.

### 7 Oct 2026 · Phase 3: leaderboards and groups
- Boards: Level (all time and this month) and 1v1 (decisions §13). Scopes: Global and Country from `leaderboardSnapshots`, rebuilt every 5 minutes by a cron (`convex/crons.ts`) page by page; Group computed live for members. `leaderboards.board` returns rows from any rank plus your live position.
- Ties go to whoever got there first; 1v1 shows only players with 10 ranked games who played in the last 30 days. Old snapshot versions and monthly boards older than last month are deleted.
- Groups (`convex/groups.ts`): create, join by invite code, leave, rename, new code, remove members, soft delete with 30-day restore and a daily purge. 100 members, 10 groups per user.
- Account deletion removes monthly XP and snapshot rows, and hands owned groups to the earliest member.
- 18 new tests, including the phase check end to end: a real solve puts the player on both Level boards.
- Open: no country input yet, so the Country scope stays empty until step 6; join attempts by code aren't rate-limited.

### 7 Oct 2026 · Phase 3: ratings
- Glicko-2 in `convex/lib/glicko2.ts`, matching the worked example in Glickman's paper; one rating period per game (decisions §13).
- Tables `ratings` (one row per user and area: `1v1`, `territory`) and `ratingHistory`. `recordDuel` in `convex/lib/ratings.ts` rates both players of a 1v1 game from their ratings before it and keeps wins, losses and draws.
- Tiers from design.md 2.5; provisional until 10 ranked games. `ratings.mine` returns your ratings with tier and record.
- Account deletion removes ratings and history.
- 15 new tests.
- Open: nothing calls `recordDuel` until 1v1 (phase 4), which also adds the ranked-game limits. Territory's OpenSkill comes in phase 6.

### 7 Oct 2026 · Phase 3: badges
- 21 badges from solves and levels (decisions §13): first solve, 10/50/100/500 problems, first hard, 50 in each language, Polyglot, one per title band. Later badges are listed there with their phase.
- `convex/lib/badges.ts`: definitions and rules. Level badges are checked on every XP award, solve badges on every accepted Submit, in the same transaction. The submission records new badges (`badgesEarned`).
- Tables `userBadges` and `badgeCounts`; `badges.list` returns every badge with its rarity (share of players with a solve) and, signed in, when you earned it. Account deletion removes badges and lowers the counts.
- 14 new tests.

### 7 Oct 2026 · Phase 3: levels and titles
- Total XP on the user row (`users.xp`), updated by `awardXp` in the same transaction as the ledger entry.
- `convex/lib/levels.ts`: level from total XP (start at 1; level n + 1 at 100 × n^1.5, so level 2 at 100 XP, 50 at 34,300) and the roadmap's placeholder titles, Initiate to Legend (decisions §13).
- `user.getCurrentUser` returns `progress` (XP, level, title, where this level starts and the next begins) for the XP bar.
- 7 tests: thresholds, title bands, slower levels as you go, the total matching the ledger.

### 7 Oct 2026 · Phase 3: solves award XP
- An accepted Submit writes to the XP ledger: 10 easy, 20 medium, 40 hard (roadmap, XP sources), first solve per problem per language only. Run and failed Submits give nothing.
- Ledger key `solve:<slug>:<language>` (the slug never changes, decisions §7); `awardXp` keeps it to once even on retries.
- The submission row records what it earned (`xpAwarded`), also returned by `submissions.mine`, for the solve view to show later.
- 4 tests in `convex/submissions.test.ts` (first solve, Run and failures, once per language and per user, difficulty).

### 6 Oct 2026 · Phase 2 done
- The check passes: a new user signs up, picks a username and solves any of 30 problems in any of the 7 code languages. Username onboarding was checked by hand; every problem's references are Accepted by `problems:check` in the runner image, and Two Sum and Sum of a List in all their languages in the real sandbox.
- Phase 2 delivered: the 7 code languages with function and stdio mode; the runner image in Vercel Container Registry; memory limits; username onboarding; the problem library; the designed solve view; 30 problems.
- HTML and CSS moved to phase 7 (decisions §8).
- Carried into later phases (planned in decisions §1, §5 and §8, and the roadmap's phase 4 and 8 rows):
  - Speed of the compiled languages (Java, C#, C++, Rust: Run 2.7–3.8 s, Submit 3.6–7 s): phase 4.
  - Compile errors caused by a wrong function name point at a driver line: phase 4.
  - No autocomplete for Java, C#, C++ and Rust: not scheduled.
  - Redirects from an old username: phase 8.

### 6 Oct 2026 · Phase 2: problem library and solve view
- `/problems` (public): every published problem with search and filters for difficulty, type, topic and, when signed in, status (solved, attempted), plus your solved progress. The dashboard shows progress and where to carry on.
- The solve view per design.md 5.2: a resizable split (drag or arrow keys, sizes remembered) with Description and Submissions tabs, the editor, and results docked under it. Catppuccin Latte and Mocha editor themes. Opening a past submission loads its code. Full-program problems start from a template per language.
- Checked: production build, library in the browser (filters, phone width). The signed-in solve view still needs a look by hand.

### 6 Oct 2026 · Phase 2: memory limits
- Each problem's memory limit is enforced in all 7 languages (decisions §8, as built), with a new verdict, Memory limit exceeded (`MLE`). Tested per language: a program allocating gigabytes gets MLE, a normal one passes under 64 MB. All 30 problems pass under their 256 MB limits.
- Closes the open item carried over from phase 1.

### 6 Oct 2026 · Phase 2: 28 new problems (30 in total)
- 12 easy, 13 medium, 3 hard (fizz-buzz to edit-distance), 4 of them stdio (sum-of-a-list, count-primes, grid-shortest-path, word-frequency).
- Each has JavaScript and Python references written independently: expected outputs come from the first and the second must agree. Every problem has a wrong solution that must fail, and 15 have a slow one that must time out. Hidden tests come from fixed-seed generators: edge cases plus large inputs.
- All 30 pass `problems:check` and are seeded on the dev deployment; sum-of-a-list (stdio, C++ too) is Accepted in the real sandbox.

### 6 Oct 2026 · Phase 2: username onboarding
- Usernames (decisions §1): rules in `convex/lib/usernames.ts`, shared by the server and the form; `user.setUsername` checks uniqueness on the lowercased key in the same transaction; `user.checkUsername` for the form as you type.
- `usernameReservations`: a changed username is held 90 days for its owner only, and a deleted account's for 90 days; changes wait 30 days (the first pick and letter-case changes don't).
- `/onboarding` page; signed-in users without a username are sent there from any app page, then back. The dashboard shows @username.
- 30 tests for the rules, uniqueness, cooldown and reservations.
- Open: redirects from an old username wait for profile pages (`/u/[username]`).

### 6 Oct 2026 · Phase 2: faster verdicts
- JavaScript, TypeScript and Python run on Vercel's managed image again (same Node.js 24 and Python 3.14): Run 1.0–1.2 s, Submit 2.2–3.3 s on Two Sum in the real sandbox.
- Runner image slimmed from 3.2 to 2.45 GB (only Roslyn from the .NET SDK, no ASP.NET, jlink modules or docs). Its sandboxes still take 1.2–1.9 s to start, so size isn't the cause; Vercel caches its managed images on every machine.
- Java, C#, C++, Rust: Run 2.7–3.8 s, Submit 3.6–7 s.
- Open: the compiled languages are over the 3-second target; Submit's test upload (~1.2 s) affects every language.

### 6 Oct 2026 · Phase 2: runner image live in Vercel Sandbox
- Runner image pushed to Vercel Container Registry from GitHub Actions (OIDC, no stored secret) and used by the Convex dev deployment (`SANDBOX_IMAGE=runner:<sha>`). Vercel project connected to the repository; Vercel Git deploys off (`vercel.json`) until we host.
- `npm run sandbox:bench` times every reference solution in the real sandbox (`convex/benchmark.ts`). Two Sum, all 7 languages Accepted. Run 2.2–4.8 s, Submit 2.5–6.9 s; JavaScript, Python and Rust fastest, C++, C# and Java slowest.
- Where the time goes: starting a sandbox from our image takes ~1.5 s against ~0.3 s for Vercel's managed image (same day, same code); uploading Submit's large tests ~1.2 s; compiling 0.5–1 s.
- Open: the 3-second target isn't met yet for the compiled languages.

### 6 Oct 2026 · Phase 2: drivers for all 7 languages
- Function-mode drivers for TypeScript, Java, C#, C++ and Rust, in LeetCode's shapes (decisions §8, as built). Compiled languages use a token format (`convex/judge/wire.ts`) that the judge converts to and from JSON.
- Native crashes say what happened (segmentation fault, division by zero) instead of nothing.
- Tests and `problems:check` run in the runner image (`npm run runner:build`), locally and in CI. Driver tests: every signature type, crashes, error lines, time limits, starter code and stdio mode, in all 7 languages (183 tests).
- Reference solutions in all 7 languages for two-sum and add-two-integers, plus 32-bit-overflow wrong solutions in Java and Rust and an O(n²) C++ one that times out. `problems:check` passes.

### 6 Oct 2026 · Phase 2: runner image
- Runner image `runner/Dockerfile` (Ubuntu 26.04): Node.js 24 (also runs TypeScript), Python 3.14, Java 25, .NET 10, GCC 15, Rust 1.99. 3.2 GB. C# compiles with Roslyn directly (`cs-build`) instead of `dotnet build`; `<bits/stdc++.h>` is precompiled.
- Smoke test `runner/smoke/` builds and runs hello world in all 7 languages. Locally in Docker with 2 CPUs: compile C# 1.2 s, C++ 0.8 s, Java 0.6 s, Rust 0.1 s; every run under 100 ms.
- Workflow `runner-image.yml`: on any push that touches `runner/`, builds and smoke-tests the image and pushes it to Vercel Container Registry as `runner:<sha>`; only `main` moves `latest`.
- Open: pushing needs a VCR OIDC policy on the Vercel team and the repository variables `VERCEL_TEAM_ID` and `VERCEL_TEAM_SLUG`; not yet timed in Vercel Sandbox.

### 6 Oct 2026 · Phase 1 done
- CI green on the phase 1 PR and on `main` after the merge, including `problems:check`. Both checks for phase 1 pass.
- HTML and CSS moved from phase 2 to phase 7 (decisions §8, §12).
- Carried into phase 2: memory limits (only the sandbox's own 4 GB today) and our own runner image (still on Vercel's `universal` image).

### 3 Oct 2026 · Phase 1
- Problem format in code: `problems/two-sum/` (statement, hints, examples, 10 hand-written and 4 generated hidden tests, references in JS and Python, wrong and slow solutions).
- Judge in `convex/judge/`: starter-code and driver generators for JavaScript and Python, the runner harness, checkers (`exact`, `float`, `unordered`), verdicts.
- `npm run problems:check` (references accepted, wrong rejected, slow time out) runs locally and in CI; `npm run problems:seed` uploads through Convex storage. Two Sum is seeded on dev.
- Convex: `submissions` table, `submissions.create` / `get`, the `judging.judge` action with the Vercel Sandbox runner; hidden tests stored as one file per problem version.
- Basic solve view at `/solve/[slug]`: statement, Monaco, Run and Submit, live verdicts.
- 54 tests: drivers round-trip every signature type in both languages; the full submit flow runs in Convex tests against the local runner.
- Vercel project `ninjathons` linked (no deployment yet); token, team and project IDs set in Convex dev.
- Real sandbox runs on Two Sum, both languages, all verdict kinds correct: Run 1.2 s, Submit 2.1–2.7 s. Got there by saving the verdict before stopping the sandbox, gzipping the job and using iad1 (details in decisions §5).
- Warm-up problem `add-two-integers` (its wrong solution overflows 32-bit ints) and a problem list on the dashboard linking to `/solve/<slug>`.
- First hands-on test of the solve view: errors now show only the user's own code (`solution.js:2`, `File "solution.py", line 2`), without Node internals, the driver or temp paths, and Run stops at the first crash or timeout instead of repeating it on every example.
- Open: memory limits aren't enforced (only the sandbox's own 4 GB).

### 3 Oct 2026 · Phase 0
- Phased build plan written into the roadmap and decisions §12; this progress file added.
- Ninjathons brand: full logo and neon green accent.
- Tests (Vitest), CI and `.env.example`.
- Decisions recorded: usernames, Stripe, hybrid judging, data deletion, Vercel Sandbox runner, brand, problem file format, launch languages, docs in ranked, Pro price, V2 modes.
- User row created on sign-in; lint bypass closed.

### 2 Oct 2026 · Phase 0
- XP awarding (`convex/lib/xp.ts`) and the progression schema.

### 27 Sept – 1 Oct 2026 · Phase 0
- Next.js app, Convex and Clerk set up and connected; route protection.
- Convex schema and user functions.
- Project documents (roadmap, plan, architecture) and design system notes.
