# Curriculum (phase 7 content)

Outline for the Learn content, agreed 8 Oct 2026: about 20 tutorials, 3 roadmaps, and the new problems they need. Rules are in [decisions §17](decisions.md#17-learn): a lesson ends in 1 to 3 exercises (at least one outside the weekly sets), a roadmap has 4 to 10 modules of 2 to 6 lessons (4 to 6 of 2 to 4 until 28 Nov 2026), tutorials can be reused in any module, a roadmap lesson lives in one module, and only the first module is free.

Marks: **(new)** is a problem to write; \* is in a weekly set, so it joins its lesson only once its week has started.

## Tutorials (20, free)

Standalone, each on one technique, code in JavaScript and Python. Slugs are the folder names in `learn/lessons/`. A tutorial's worked examples are close cousins of its exercises, never their solutions: the lesson explains the idea, and the exercises are where it's applied.

| # | Tutorial | Exercises |
|---|---|---|
| 1 | `big-o-in-practice`: Big O in practice ✅ | Missing Number, Majority Element |
| 2 | `hash-maps-and-sets`: Hash maps and sets ✅ | Contains Duplicate, Two Sum, Valid Anagram |
| 3 | `two-pointers`: Two pointers ✅ | Valid Palindrome, Move Zeroes, Container With Most Water |
| 4 | `sliding-window`: Sliding windows ✅ | Longest Substring Without Repeats, Sliding Window Maximum |
| 5 | `prefix-sums`: Prefix sums ✅ | Product of Array Except Self, Range Sum Queries\*, Subarray Sum Equals K\* |
| 6 | `binary-search`: Binary search ✅ | Binary Search, First and Last Position ✅, Integer Square Root\* |
| 7 | `binary-search-on-the-answer`: Binary search on the answer ✅ | Smallest Divisor ✅, Minimum Reading Speed\*, Delivery Capacity\* |
| 8 | `stacks`: Stacks and monotonic stacks ✅ | Valid Parentheses, Daily Temperatures |
| 9 | `sorting-and-intervals`: Sorting and intervals ✅ | Merge Intervals, Can Attend All\*, Rooms Needed\* |
| 10 | `heaps`: Heaps and priority queues ✅ | Last Stone Weight ✅, Kth Largest\*, Running Median\* |
| 11 | `grids-bfs-and-dfs`: Grids: BFS and DFS ✅ | Number of Islands, Grid Shortest Path |
| 12 | `graphs`: Graphs from edge lists ✅ | Path Exists ✅, Connected Components\*, Fewest Terms\* |
| 13 | `dynamic-programming`: Dynamic programming, the basics ✅ | Climbing Stairs, Coin Change, House Robber\* |
| 14 | `dp-on-sequences`: DP on strings and sequences ✅ | Longest Increasing Subsequence, Edit Distance |
| 15 | `greedy`: Greedy choices ✅ | Best Time to Buy and Sell Stock, Maximum Subarray, Most Meetings\* |
| 16 | `matrices`: Working with matrices ✅ | Rotate Image, Spiral Order ✅ |
| 17 | `reading-input`: Reading input and printing output ✅ | Sum of a List, Word Frequency |
| 18 | `number-tricks`: Primes, divisors and number tricks ✅ | Count Primes, Greatest Common Divisor ✅ |
| 19 | `html-first-page`: Your first web page (HTML) ✅ | Shopping List, Links and Images ✅ |
| 20 | `css-layout-basics`: CSS: the box model and flexbox ✅ | Profile Card, Nav Bar ✅ |

## Roadmap 1: Programming basics ✅ written 8 Oct 2026

For someone who has never programmed. Every lesson shows JavaScript and Python side by side. Ends with a first web page. Badge: Basics done.

| Module | Lessons | Exercises |
|---|---|---|
| 1. First steps (free) | `pb-values-and-variables`: Values, variables and printing | Add Two Integers, Seconds to Minutes **(new)** |
| | `pb-making-decisions`: Making decisions with if | Fizz Buzz, Grade Letter **(new)** |
| 2. Loops and lists | `pb-loops`: Repeating with loops | Count Evens **(new)**, Sum of Digits **(new)** |
| | `pb-lists`: Lists and arrays | Largest in List **(new)**, Second Largest **(new)** |
| | `pb-strings`: Working with strings | Count Vowels **(new)**, Reverse Words **(new)** |
| 3. Functions and collections | `pb-functions`: Writing functions | Celsius to Fahrenheit **(new)**, Leap Year **(new)** |
| | Tutorial 2: Hash maps and sets | |
| | Tutorial 17: Reading input and printing output | |
| 4. Solving problems | `pb-debugging`: Finding and fixing bugs | Average of a List **(new)** |
| | `pb-testing-with-examples`: Testing your code with examples | Is Sorted **(new)** |
| | Tutorial 1: Big O in practice | |
| 5. Your first web page | Tutorial 19: Your first web page | |
| | Tutorial 20: CSS: the box model and flexbox | |
| | `pb-forms`: Forms | Sign-up Form **(new, HTML)** |

## Roadmap 2: Data structures and algorithms ✅ written 8 Oct 2026

The techniques interviews and contests lean on, mostly tutorials put in order, with one lesson of its own. Badge: Algorithmist.

| Module | Lessons |
|---|---|
| 1. Arrays and hashing (free) | Tutorials 1 (Big O), 2 (hash maps), 3 (two pointers), 5 (prefix sums) |
| 2. Searching and sorting | Tutorials 6 (binary search), 7 (on the answer), 9 (intervals) |
| 3. Stacks, windows and heaps | Tutorials 8 (stacks), 4 (sliding windows), 10 (heaps) |
| 4. Graphs | Tutorials 11 (grids), 12 (graphs); `dsa-shortest-paths`: Shortest paths with Dijkstra: Lowest-Cost Path ✅, Signal Time\* |
| 5. Dynamic programming and greedy | Tutorials 13 (DP basics), 14 (DP on sequences), 15 (greedy) |

## Roadmap 3: Interview prep ✅ written 8 Oct 2026

How to work through a problem with someone watching. Assumes roadmap 2. Its exercises are new problems, so finishing tutorials doesn't finish these lessons at the same time. Badge: Interview ready.

| Module | Lessons | Exercises |
|---|---|---|
| 1. How interviews work (free) | `ip-step-by-step`: The coding interview, step by step | First Unique Character ✅ |
| | `ip-talking-it-through`: Thinking out loud | Merge Sorted Arrays ✅ |
| 2. Edge cases and complexity | `ip-edge-cases`: Finding the edge cases first | String to Integer ✅ |
| | `ip-complexity-out-loud`: Stating time and space | Rotate Array ✅ |
| 3. Spotting the pattern | `ip-array-patterns`: Which pattern? Arrays | Trapping Rain Water |
| | `ip-string-patterns`: Which pattern? Strings | Group Anagrams ✅ |
| | `ip-choosing-a-structure`: Choosing the data structure | Top K Frequent ✅ |
| 4. From brute force to optimal | `ip-brute-force-first`: Start with brute force | Maximum Product Subarray ✅ |
| | `ip-hard-problems`: Breaking down a hard problem | Minimum Window Substring ✅ |
| 5. Mock interviews | `ip-mock-1`: Mock interview: one medium in 30 minutes | Valid Sudoku ✅ |
| | `ip-mock-2`: Mock interview: one hard in 45 minutes | Word Ladder ✅ |

## Totals

- **Lessons:** 20 tutorials + 9 Programming basics + 1 DSA + 11 Interview prep = **41**.
- **New problems: 32**, which takes the library from 56 to 88:
  - Programming basics, 12 (all easy, function mode): Seconds to Minutes, Grade Letter, Count Evens, Sum of Digits, Largest in List, Second Largest, Count Vowels, Reverse Words, Celsius to Fahrenheit, Leap Year, Average of a List, Is Sorted.
  - HTML and CSS, 3: Links and Images, Nav Bar, Sign-up Form.
  - Tutorials, 6: First and Last Position, Smallest Divisor, Last Stone Weight, Path Exists, Spiral Order, Greatest Common Divisor.
  - DSA, 1: Lowest-Cost Path.
  - Interview prep, 10: First Unique Character, Merge Sorted Arrays, String to Integer, Rotate Array, Group Anagrams, Top K Frequent, Maximum Product Subarray, Minimum Window Substring, Valid Sudoku, Word Ladder.
- **Not covered, for lack of types:** linked lists and trees. The function-mode signatures have no ListNode or TreeNode yet (decisions §8, as built in phase 2), so they wait for those types.

## Order of writing

1. ✅ The 12 Programming basics problems and its 9 lessons, so one roadmap is complete end to end (with tutorials 1, 17, 19, 20 and the 3 HTML and CSS challenges).
2. ✅ The 6 tutorial problems, the remaining tutorials (15 after step 1), and the DSA roadmap (1 lesson + 1 problem).
3. ✅ The 10 Interview prep problems and its 11 lessons.
4. The 3 HTML and CSS challenges go with their lessons, in steps 1 and 2.

# Web development roadmaps (28 Nov 2026)

Six more roadmaps, orders 4 to 9, covering the same topics as a full-stack JavaScript path (intermediate and advanced HTML and CSS, JavaScript, React, databases, Node.js), in the usual order but written from scratch: our own explanations, examples, exercises and projects, never text or project briefs copied from another curriculum (other curricula are often CC BY-NC-SA, which a Pro product can't use). Each course has more lessons and more projects than the usual path: topics that are usually one lesson are split where they deserve it, and every course gets extra projects.

- **Slug prefixes:** `ihc-`, `js-`, `ahc-`, `react-`, `db-`, `node-`. Exercises are new problems with the same prefix.
- **Projects are lessons** named "Project: …" whose exercises are bigger problems (a game's rules, a router, a gameboard) or a whole page to build.
- **Exercise kinds:** HTML and CSS courses use web challenges (plus a few function problems, such as specificity and contrast ratio); JavaScript, React and Node use JavaScript/TypeScript function problems that model the idea in plain functions (a reducer, a route matcher, a middleware chain); Databases uses function problems over rows, in any language, since the judge has no SQL.
- **Code examples** are JavaScript (and HTML/CSS), not JavaScript and Python, since these courses are about the web platform.

## Roadmap 4: Intermediate HTML and CSS (badge: Layout crafter)

| Module | Lessons |
|---|---|
| 1. More HTML (free) | `ihc-emmet`, `ihc-svg`, `ihc-tables`, `ihc-lists-in-depth`, `ihc-page-structure` |
| 2. Text and the cascade | `ihc-default-styles`, `ihc-css-units`, `ihc-text-styles`, `ihc-more-css-properties`, `ihc-the-cascade` |
| 3. Selectors and positioning | `ihc-advanced-selectors`, `ihc-pseudo-classes-and-elements`, `ihc-positioning`, `ihc-stacking` |
| 4. CSS power tools | `ihc-css-functions`, `ihc-custom-properties`, `ihc-browser-compatibility`, `ihc-frameworks-and-preprocessors` |
| 5. Forms | `ihc-form-basics`, `ihc-form-controls`, `ihc-form-validation`, `ihc-styling-forms`, `ihc-project-sign-up-page` |
| 6. Grid | `ihc-grid-intro`, `ihc-grid-tracks`, `ihc-grid-placement`, `ihc-grid-advanced`, `ihc-grid-areas`, `ihc-flexbox-or-grid` |
| 7. Projects | `ihc-project-menu-card`, `ihc-project-pricing-table`, `ihc-project-photo-gallery`, `ihc-project-admin-dashboard` |

## Roadmap 5: JavaScript (badge: Script ninja)

| Module | Lessons |
|---|---|
| 1. Objects (free) | `js-objects-in-depth`, `js-constructors`, `js-prototypes`, `js-this`, `js-project-library` |
| 2. Factories, closures and classes | `js-factory-functions`, `js-closures-and-scope`, `js-module-pattern`, `js-project-tic-tac-toe`, `js-classes`, `js-class-features` |
| 3. Tooling | `js-es-modules`, `js-npm`, `js-bundlers`, `js-bundler-config`, `js-project-restaurant-page` |
| 4. Organising an app | `js-json`, `js-oop-principles`, `js-dates`, `js-project-todo-list` |
| 5. JavaScript in the real world | `js-linting-and-formatting`, `js-form-validation`, `js-ecmascript`, `js-error-handling`, `js-project-form-validator` |
| 6. Async and APIs | `js-async-callbacks-promises`, `js-event-loop`, `js-working-with-apis`, `js-async-await`, `js-project-weather-app` |
| 7. Testing | `js-testing-basics`, `js-project-testing-practice`, `js-mocks-and-pure-functions`, `js-tdd-workflow` |
| 8. A bit of computer science | `js-cs-intro`, `js-recursion`, `js-project-recursion`, `js-time-complexity`, `js-space-complexity`, `js-data-structures-tour` |
| 9. Data structure projects | `js-project-linked-list`, `js-hash-maps-inside`, `js-project-hash-map`, `js-project-binary-search-tree`, `js-project-knight-moves` |
| 10. Git and finishing up | `js-git-under-the-hood`, `js-git-remotes`, `js-git-in-a-team`, `js-project-battleship` |

## Roadmap 6: Advanced HTML and CSS (badge: Polished pages)

| Module | Lessons |
|---|---|
| 1. Animation (free) | `ahc-transforms`, `ahc-transitions`, `ahc-keyframes`, `ahc-animation-performance` |
| 2. Accessibility basics | `ahc-accessibility-intro`, `ahc-wcag`, `ahc-semantic-html`, `ahc-color-and-contrast` |
| 3. Accessibility in practice | `ahc-keyboard-navigation`, `ahc-meaningful-text`, `ahc-aria`, `ahc-accessibility-audits` |
| 4. Responsive design | `ahc-responsive-intro`, `ahc-natural-responsiveness`, `ahc-responsive-images`, `ahc-media-queries`, `ahc-container-queries` |
| 5. Projects | `ahc-project-animated-hero`, `ahc-project-accessible-signup`, `ahc-project-portfolio` |

## Roadmap 7: React (badge: Component builder)

| Module | Lessons |
|---|---|
| 1. Getting started (free) | `react-why-react`, `react-setup`, `react-components`, `react-jsx` |
| 2. Rendering and props | `react-rendering-lists`, `react-keys`, `react-props`, `react-conditional-rendering` |
| 3. State and effects | `react-state`, `react-state-in-depth`, `react-lifting-state`, `react-effects`, `react-project-cv-builder` |
| 4. Building apps | `react-styling`, `react-type-checking`, `react-controlled-forms`, `react-project-memory-game` |
| 5. Testing | `react-testing-intro`, `react-mocking-callbacks`, `react-testing-async` |
| 6. Routing and data | `react-routing`, `react-protected-routes`, `react-fetching-data`, `react-project-shopping-cart` |
| 7. Going further | `react-context`, `react-reducers`, `react-refs-and-memo`, `react-custom-hooks`, `react-class-components`, `react-project-kanban-board` |

## Roadmap 8: Databases (badge: Query master)

| Module | Lessons |
|---|---|
| 1. Databases and SQL (free) | `db-intro`, `db-select` |
| 2. Asking better questions | `db-aggregates`, `db-joins`, `db-subqueries` |
| 3. Designing schemas | `db-keys-and-relationships`, `db-normalization`, `db-indexes` |
| 4. Changing data | `db-insert-update-delete`, `db-transactions`, `db-project-query-practice`, `db-project-library-reports` |

## Roadmap 9: NodeJS (badge: Back-end ninja)

| Module | Lessons |
|---|---|
| 1. Getting started (free) | `node-intro`, `node-what-is-node`, `node-modules-and-files`, `node-project-info-site` |
| 2. Express | `node-express-intro`, `node-routes`, `node-controllers`, `node-views`, `node-middleware`, `node-forms-and-validation` |
| 3. Databases from Node | `node-project-message-board`, `node-postgres-intro`, `node-using-pg`, `node-project-inventory-app` |
| 4. ORMs and deployment | `node-prisma`, `node-project-file-uploader`, `node-deployment` |
| 5. Authentication | `node-sessions`, `node-passport`, `node-password-hashing`, `node-security-config`, `node-project-members-only` |
| 6. APIs | `node-rest`, `node-cors`, `node-jwt`, `node-project-blog-api`, `node-project-photo-tagging` |
| 7. Testing and capstones | `node-testing-routes`, `node-testing-databases`, `node-project-messaging-app`, `node-project-social-network` |

## Roadmap 10: Database design (badge: Schema architect) — 17 Dec 2026

Designing the tables the Databases roadmap queries. Exercises are schema problems (`des-*`): DBML or a Postgres subset, graded by comparing the parsed model, with a diagram drawn from that same model. The first modules show the target diagram. Later ones hide it and grade a brief. Practice only, like HTML and CSS. Querying stays on roadmap 8.

| Module | Lessons |
|---|---|
| 1. Tables and keys (free) | `des-tables`, `des-nulls-and-defaults`, `des-keys` |
| 2. Relationships | `des-belongs-to`, `des-one-and-many`, `des-delete-rules` |
| 3. Grain | `des-grain`, `des-enums-and-lookups`, `des-a-sales-schema` |
| 4. Constraints and indexes | `des-checks`, `des-composite-keys`, `des-indexes` |
| 5. Picture to Postgres | `des-dbml-pictures`, `des-create-table`, `des-fix-a-diagram`, `des-groups-and-a-brief` |
