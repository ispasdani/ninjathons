# Exercise growth plan: 266 → 500

Agreed approach: keep the existing problem model (no redesign). Grow the library with **original** statements, tests and references. External sites (doocs/leetcode, [Index 0](https://www.index-0.in/)) are **topic inspiration only** — never copy text, tests or solutions.

**Baseline:** 266 problems (88 classic + web-dev roadmap packs).  
**Target:** 500 total → **+234** new exercises.  
**Light tagging only:** optional track-ish tags (`algorithms`, `ml`, `system-design`, …) on top of existing `tags`; no schema redesign required.

## Batches

| Batch | Area | Count | Notes |
|---|---|---:|---|
| **1** | DSA gaps | **90** | Backtracking, bits, design-ops, hard fillers, medium polish |
| **2** | System design as code | 45 | Load balance, cache, rate limit, hashing, queues as functions |
| **3** | ML/AI as code | 40 | Metrics, GD step, softmax, splits — `float` checker where needed |
| **4** | Security basics as code | 25 | Compare, claims, CORS, sanitize, password rules |
| **5** | Electronics-lite | 15 | Ohm, divider, logic — small math/`function` set |
| **6** | Web/JS polish | 19 | Extra practice, not full new roadmaps |
| | **Total new** | **234** | → **500** |

Difficulty aim for the new set overall: roughly 90 easy / 100 medium / 44 hard.

## Rules

1. Same folders: `problem.json`, `statement.md`, `hints.md`, `tests/`, `solutions/`.
2. Prefer `function` mode and current types (`int` / `long` / `double` / `bool` / `string` and arrays). No `ListNode` / `TreeNode` until those land.
3. At least one `wrong-*` solution; `slow-*` when the time limit is the point.
4. `problems:check` each wave before seeding.
5. Inspiration checklists only — every statement rewritten with our own stories and examples.

## Out of scope for this push

Copying Index 0 or LeetCode content; new judge modes; electronics simulators; full ML training infra; linked-list/tree packs (can still hit 500 without them; unlock later).

---

## Batch 1 — DSA gaps (90)

Status: **done**. Classic library problems (no `js-` / `ihc-` / … prefixes). Mix: **30 easy / 40 medium / 20 hard**.

### Backtracking (1–20)

| # | slug | title | difficulty | tags |
|---|---|---|---|---|
| 1 | `task-permutations` | Task Permutations | easy | backtracking |
| 2 | `unique-subsets` | Unique Subsets | easy | backtracking |
| 3 | `generate-balanced-parens` | Generate Balanced Parens | easy | backtracking |
| 4 | `letter-tile-choices` | Letter Tile Choices | easy | backtracking |
| 5 | `pick-k-from-n` | Pick K From N | easy | backtracking |
| 6 | `binary-strings-no-adjacent` | Binary Strings No Adjacent Ones | easy | backtracking |
| 7 | `beautiful-arrangement-count` | Beautiful Arrangement Count | easy | backtracking |
| 8 | `fence-post-colors` | Fence Post Colors | easy | backtracking, dynamic-programming |
| 9 | `combo-sum-unlimited` | Combo Sum Unlimited | medium | backtracking |
| 10 | `combo-sum-use-once` | Combo Sum Use Once | medium | backtracking |
| 11 | `phone-keypad-words` | Phone Keypad Words | medium | backtracking |
| 12 | `n-queens-placement-count` | N-Queens Placement Count | medium | backtracking |
| 13 | `grid-word-search` | Grid Word Search | medium | backtracking, matrix |
| 14 | `palindrome-partition-strings` | Palindrome Partition Strings | medium | backtracking |
| 15 | `subset-sum-reachable` | Subset Sum Reachable | medium | backtracking, dynamic-programming |
| 16 | `equal-sum-partition` | Equal Sum Partition | medium | backtracking, dynamic-programming |
| 17 | `restore-ipv4-addresses` | Restore IPv4 Addresses | medium | backtracking, strings |
| 18 | `matchstick-square` | Matchstick Square | medium | backtracking |
| 19 | `maze-unique-paths-with-blocks` | Maze Unique Paths With Blocks | medium | backtracking, matrix |
| 20 | `additive-number-splits` | Additive Number Splits | medium | backtracking, strings |

### Bit manipulation (21–35)

| # | slug | title | difficulty | tags |
|---|---|---|---|---|
| 21 | `single-bit-isolated` | Single Bit Isolated | easy | bit-manipulation |
| 22 | `count-one-bits` | Count One Bits | easy | bit-manipulation |
| 23 | `power-of-two-spot` | Power of Two Spot | easy | bit-manipulation |
| 24 | `reverse-bits-fixed` | Reverse Bits Fixed | easy | bit-manipulation |
| 25 | `hamming-gap` | Hamming Gap | easy | bit-manipulation |
| 26 | `swap-even-odd-bits` | Swap Even Odd Bits | easy | bit-manipulation |
| 27 | `rightmost-set-bit` | Rightmost Set Bit | easy | bit-manipulation |
| 28 | `ones-complement-mask` | Ones Complement Mask | easy | bit-manipulation |
| 29 | `missing-two-xor` | Missing Two XOR | medium | bit-manipulation |
| 30 | `divide-integers-bitwise` | Divide Integers Bitwise | medium | bit-manipulation |
| 31 | `gray-code-sequence` | Gray Code Sequence | medium | bit-manipulation |
| 32 | `xor-subset-totals` | XOR Subset Totals | medium | bit-manipulation |
| 33 | `max-xor-pair` | Max XOR Pair | medium | bit-manipulation |
| 34 | `bitwise-and-range` | Bitwise AND Range | medium | bit-manipulation |
| 35 | `single-number-appears-thrice` | Single Number Appears Thrice | medium | bit-manipulation |

### Design-as-ops (36–50)

Ops encoded as string/int arrays; function returns results of queries.

| # | slug | title | difficulty | tags |
|---|---|---|---|---|
| 36 | `min-stack-ops` | Min Stack Ops | easy | design, stack |
| 37 | `two-stack-queue-ops` | Two Stack Queue Ops | easy | design, queues |
| 38 | `hit-counter-ops` | Hit Counter Ops | easy | design |
| 39 | `moving-average-ops` | Moving Average Ops | easy | design |
| 40 | `delete-middle-stack-ops` | Delete Middle Stack Ops | easy | design, stack |
| 41 | `browser-history-ops` | Browser History Ops | easy | design |
| 42 | `max-stack-ops` | Max Stack Ops | medium | design, stack |
| 43 | `recent-request-ring-ops` | Recent Request Ring Ops | medium | design, deque |
| 44 | `lru-cache-sim-ops` | LRU Cache Sim Ops | medium | design, hash-map |
| 45 | `frequency-stack-ops` | Frequency Stack Ops | medium | design, stack |
| 46 | `snapshot-array-ops` | Snapshot Array Ops | medium | design |
| 47 | `randomized-set-ops` | Randomized Set Ops | medium | design, hash-map |
| 48 | `monotonic-deque-window-ops` | Monotonic Deque Window Ops | medium | design, deque |
| 49 | `bounded-active-stack-ops` | Bounded Active Stack Ops | medium | design |
| 50 | `calendar-double-book-ops` | Calendar Double Book Ops | medium | design, intervals |

### Hard fillers (51–70)

| # | slug | title | difficulty | tags |
|---|---|---|---|---|
| 51 | `burst-balloons-max-coins` | Burst Balloons Max Coins | hard | dynamic-programming |
| 52 | `nested-envelopes-chain` | Nested Envelopes Chain | hard | dynamic-programming, binary-search |
| 53 | `collinear-points-most` | Collinear Points Most | hard | math, hash-map |
| 54 | `grid-trapped-water-volume` | Grid Trapped Water Volume | hard | heap, bfs |
| 55 | `merge-k-ordered-lists` | Merge K Ordered Lists | hard | heap |
| 56 | `flip-island-shortest-bridge` | Flip Island Shortest Bridge | hard | bfs |
| 57 | `palindrome-cut-minimum` | Palindrome Cut Minimum | hard | dynamic-programming |
| 58 | `word-break-all-sentences` | Word Break All Sentences | hard | backtracking, dynamic-programming |
| 59 | `wildcard-pattern-match` | Wildcard Pattern Match | hard | dynamic-programming |
| 60 | `distinct-subsequences-count` | Distinct Subsequences Count | hard | dynamic-programming |
| 61 | `largest-rectangle-histogram` | Largest Rectangle Histogram | hard | stack, monotonic-stack |
| 62 | `sliding-window-median-stream` | Sliding Window Median Stream | hard | heap |
| 63 | `concatenated-words-indices` | Concatenated Words Indices | hard | strings, hash-map |
| 64 | `smaller-elements-after` | Smaller Elements After | hard | sorting, divide-conquer |
| 65 | `job-profit-schedule` | Job Profit Schedule | hard | dynamic-programming, binary-search |
| 66 | `split-array-minimize-max-sum` | Split Array Minimize Max Sum | hard | binary-search, greedy |
| 67 | `two-way-cherry-path` | Two Way Cherry Path | hard | dynamic-programming, matrix |
| 68 | `stick-cut-minimum-cost` | Stick Cut Minimum Cost | hard | dynamic-programming |
| 69 | `regex-match-with-dot-star` | Regex Match With Dot Star | hard | dynamic-programming |
| 70 | `gas-station-circuit` | Gas Station Circuit | hard | greedy, arrays |

### Medium pattern polish (71–90)

| # | slug | title | difficulty | tags |
|---|---|---|---|---|
| 71 | `three-sum-target-zero` | Three Sum Target Zero | medium | two-pointers, sorting |
| 72 | `four-sum-tuple-count` | Four Sum Tuple Count | medium | hash-map |
| 73 | `stock-span-widths` | Stock Span Widths | easy | stack, monotonic-stack |
| 74 | `next-greater-to-right` | Next Greater To Right | easy | stack, monotonic-stack |
| 75 | `asteroid-collision-outcome` | Asteroid Collision Outcome | medium | stack, simulation |
| 76 | `dutch-flag-sort-colors` | Dutch Flag Sort Colors | easy | two-pointers |
| 77 | `subarray-product-under-k` | Subarray Product Under K | medium | sliding-window |
| 78 | `peak-index-mountain` | Peak Index Mountain | medium | binary-search |
| 79 | `search-shifted-sorted` | Search Shifted Sorted | medium | binary-search |
| 80 | `eating-speed-minimum` | Eating Speed Minimum | medium | binary-search, greedy |
| 81 | `partition-labels-max-spans` | Partition Labels Max Spans | medium | greedy, hash-map |
| 82 | `interval-overlap-merge` | Interval Overlap Merge | easy | two-pointers, intervals |
| 83 | `longest-mountain-length` | Longest Mountain Length | medium | arrays, two-pointers |
| 84 | `find-all-duplicates` | Find All Duplicates | easy | arrays |
| 85 | `max-ones-flip-window` | Max Ones Flip Window | medium | sliding-window |
| 86 | `reorder-by-sign` | Reorder By Sign | easy | two-pointers |
| 87 | `remove-dupes-sorted-twice` | Remove Dupes Sorted Twice | easy | two-pointers |
| 88 | `closest-sum-triplet` | Closest Sum Triplet | medium | two-pointers, sorting |
| 89 | `meeting-longest-free-gap` | Meeting Longest Free Gap | easy | sorting, intervals |
| 90 | `jump-game-reach` | Jump Game Reach | medium | greedy, arrays |

### Batch 1 progress

| Wave | Slugs | Status |
|---|---|---|
| 1a | 1–20 backtracking | done |
| 1b | 21–35 bits | done |
| 1c | 36–50 design-ops | done |
| 1d | 51–70 hard | done |
| 1e | 71–90 polish | done |

Batch 1 complete: **+90** classic DSA problems. Library was ≈ **356**.

---

## Batch 2 — System design as code (45)

Status: **done**. Slug prefix `sd-*`. Function-mode models of load balancing, caching, rate limits, hashing, queues, replication, and related ideas. Tags include `system-design`.

### Load balancing, rate limits, cache (1–10)

| # | slug | title | difficulty |
|---|---|---|---|
| 1 | `sd-round-robin-balance` | Round Robin Balance | easy |
| 2 | `sd-least-connections` | Least Connections | easy |
| 3 | `sd-token-bucket-rate` | Token Bucket Rate | easy |
| 4 | `sd-sliding-window-rate` | Sliding Window Rate | easy |
| 5 | `sd-ttl-cache-get` | TTL Cache Get | easy |
| 6 | `sd-write-through-cache` | Write Through Cache | medium |
| 7 | `sd-write-back-flush` | Write Back Flush | medium |
| 8 | `sd-consistent-hash-ring` | Consistent Hash Ring | medium |
| 9 | `sd-shard-by-mod` | Shard By Mod | easy |
| 10 | `sd-consistent-hash-virtual` | Consistent Hash Virtual | medium |

### Queues, messaging, resilience (11–23)

| # | slug | title | difficulty |
|---|---|---|---|
| 11 | `sd-message-queue-ack` | Message Queue Ack | easy |
| 12 | `sd-priority-job-queue` | Priority Job Queue | medium |
| 13 | `sd-delayed-queue` | Delayed Queue | medium |
| 14 | `sd-pubsub-fanout` | Pubsub Fanout | easy |
| 15 | `sd-circuit-breaker` | Circuit Breaker | medium |
| 16 | `sd-retry-backoff` | Retry Backoff | easy |
| 17 | `sd-leader-election-votes` | Leader Election Votes | medium |
| 18 | `sd-heartbeat-liveness` | Heartbeat Liveness | easy |
| 19 | `sd-load-shed-threshold` | Load Shed Threshold | easy |
| 20 | `sd-bloom-filter-sim` | Bloom Filter Sim | medium |
| 21 | `sd-rate-limit-leaky-bucket` | Rate Limit Leaky Bucket | medium |
| 22 | `sd-request-coalescing` | Request Coalescing | medium |
| 23 | `sd-idempotent-keys` | Idempotent Keys | easy |

### Replication, IDs, discovery, pools (24–45)

| # | slug | title | difficulty |
|---|---|---|---|
| 24 | `sd-replica-quorum-write` | Replica Quorum Write | medium |
| 25 | `sd-replica-quorum-read` | Replica Quorum Read | medium |
| 26 | `sd-version-vector-compare` | Version Vector Compare | medium |
| 27 | `sd-lamport-clock` | Lamport Clock | easy |
| 28 | `sd-unique-id-snowflake` | Unique Id Snowflake | medium |
| 29 | `sd-url-shorten-codec` | Url Shorten Codec | easy |
| 30 | `sd-cdn-cache-key` | CDN Cache Key | easy |
| 31 | `sd-geo-dns-route` | Geo DNS Route | easy |
| 32 | `sd-health-check-pool` | Health Check Pool | medium |
| 33 | `sd-connection-pool-checkout` | Connection Pool Checkout | medium |
| 34 | `sd-sticky-session-balance` | Sticky Session Balance | medium |
| 35 | `sd-weighted-round-robin` | Weighted Round Robin | medium |
| 36 | `sd-backpressure-queue` | Backpressure Queue | medium |
| 37 | `sd-bulkhead-slots` | Bulkhead Slots | easy |
| 38 | `sd-timeout-budget` | Timeout Budget | medium |
| 39 | `sd-service-discovery-map` | Service Discovery Map | easy |
| 40 | `sd-shard-rebalance-move` | Shard Rebalance Move | medium |
| 41 | `sd-hot-key-detect` | Hot Key Detect | medium |
| 42 | `sd-cache-aside-get` | Cache Aside Get | medium |
| 43 | `sd-event-log-append` | Event Log Append | easy |
| 44 | `sd-partition-assign` | Partition Assign | medium |
| 45 | `sd-exactly-once-dedupe` | Exactly Once Dedupe | medium |

Batch 2 complete: **+45**. Library was ≈ **401**.

---

## Batch 3 — ML/AI as code (40)

Status: **done**. Slug prefix `ml-*`. Metrics, preprocessing, simple models, NLP bits, and tree/ensemble basics as pure functions (mostly milli-scaled ints for exact checking). Tags include `ml`.

### Metrics and prep (1–13)

| # | slug | title | difficulty |
|---|---|---|---|
| 1 | `ml-accuracy-score` | Accuracy Score | easy |
| 2 | `ml-precision-recall` | Precision Recall | easy |
| 3 | `ml-f1-score` | F1 Score | easy |
| 4 | `ml-confusion-matrix` | Confusion Matrix | easy |
| 5 | `ml-mse-mae` | MSE MAE | easy |
| 6 | `ml-rmse-score` | RMSE Score | easy |
| 7 | `ml-r2-score` | R2 Score | medium |
| 8 | `ml-train-test-split` | Train Test Split | easy |
| 9 | `ml-kfold-indices` | KFold Indices | medium |
| 10 | `ml-standardize-zscore` | Standardize ZScore | medium |
| 11 | `ml-min-max-scale` | Min Max Scale | easy |
| 12 | `ml-one-hot-encode` | One Hot Encode | easy |
| 13 | `ml-label-encode` | Label Encode | easy |

### Models and activations (14–24)

| # | slug | title | difficulty |
|---|---|---|---|
| 14 | `ml-gradient-descent-step` | Gradient Descent Step | easy |
| 15 | `ml-softmax-probs` | Softmax Probs | medium |
| 16 | `ml-cross-entropy-loss` | Cross Entropy Loss | medium |
| 17 | `ml-sigmoid-logit` | Sigmoid Logit | easy |
| 18 | `ml-relu-activation` | ReLU Activation | easy |
| 19 | `ml-cosine-similarity` | Cosine Similarity | medium |
| 20 | `ml-euclidean-distance` | Euclidean Distance | easy |
| 21 | `ml-knn-vote` | KNN Vote | medium |
| 22 | `ml-knn-regress` | KNN Regress | medium |
| 23 | `ml-linear-predict` | Linear Predict | easy |
| 24 | `ml-perceptron-update` | Perceptron Update | medium |

### NLP, trees, training utils (25–40)

| # | slug | title | difficulty |
|---|---|---|---|
| 25 | `ml-bag-of-words` | Bag Of Words | easy |
| 26 | `ml-tf-idf-vector` | TF-IDF Vector | medium |
| 27 | `ml-ngram-counts` | Ngram Counts | easy |
| 28 | `ml-tokenize-simple` | Tokenize Simple | easy |
| 29 | `ml-edit-distance-align` | Edit Distance Align | medium |
| 30 | `ml-variance-explain` | Variance Explain | easy |
| 31 | `ml-entropy-bits` | Entropy Bits | medium |
| 32 | `ml-gini-impurity` | Gini Impurity | easy |
| 33 | `ml-information-gain` | Information Gain | medium |
| 34 | `ml-decision-stump` | Decision Stump | medium |
| 35 | `ml-naive-bayes-log` | Naive Bayes Log | medium |
| 36 | `ml-batch-norm-1d` | Batch Norm 1D | medium |
| 37 | `ml-dropout-mask` | Dropout Mask | easy |
| 38 | `ml-moving-average-smooth` | Moving Average Smooth | easy |
| 39 | `ml-roc-auc-trap` | ROC AUC Trap | medium |
| 40 | `ml-top-k-accuracy` | Top K Accuracy | easy |

Batch 3 complete: **+40**. Library was ≈ **441**.

---

## Batch 4 — Security basics as code (25)

Status: **done**. Slug prefix `sec-*`. Auth, input safety, headers, and teaching stubs for hash/HMAC (deterministic, no crypto libraries). Tags include `security`.

| # | slug | title | difficulty |
|---|---|---|---|
| 1 | `sec-constant-time-compare` | Constant Time Compare | easy |
| 2 | `sec-password-policy` | Password Policy | easy |
| 3 | `sec-password-strength-score` | Password Strength Score | easy |
| 4 | `sec-timing-safe-eq-ints` | Timing Safe Eq Ints | easy |
| 5 | `sec-path-traversal-reject` | Path Traversal Reject | easy |
| 6 | `sec-sanitize-filename` | Sanitize Filename | easy |
| 7 | `sec-html-escape` | HTML Escape | easy |
| 8 | `sec-sql-ident-quote` | SQL Ident Quote | easy |
| 9 | `sec-cors-origin-allow` | CORS Origin Allow | easy |
| 10 | `sec-csp-source-check` | CSP Source Check | easy |
| 11 | `sec-jwt-claims-exp` | JWT Claims Exp | medium |
| 12 | `sec-jwt-required-claims` | JWT Required Claims | medium |
| 13 | `sec-bearer-token-parse` | Bearer Token Parse | easy |
| 14 | `sec-basic-auth-parse` | Basic Auth Parse | medium |
| 15 | `sec-rate-limit-login` | Rate Limit Login | easy |
| 16 | `sec-session-token-rotate` | Session Token Rotate | medium |
| 17 | `sec-csrf-token-match` | CSRF Token Match | easy |
| 18 | `sec-redirect-url-safe` | Redirect URL Safe | medium |
| 19 | `sec-ssrf-block-private` | SSRF Block Private | medium |
| 20 | `sec-hash-password-stub` | Hash Password Stub | medium |
| 21 | `sec-verify-password-stub` | Verify Password Stub | medium |
| 22 | `sec-api-key-scope` | API Key Scope | easy |
| 23 | `sec-hmac-sign-stub` | HMAC Sign Stub | medium |
| 24 | `sec-hmac-verify-stub` | HMAC Verify Stub | medium |
| 25 | `sec-secure-headers-check` | Secure Headers Check | easy |

Batch 4 complete: **+25**. Library ≈ **466**. Next: Batch 5 (electronics-lite).

---

## Batch 5 — Electronics-lite (15)

Status: **done**. Slug prefix `el-*`. Ohm’s law, passive networks, LED sizing, power/RC, digital logic, debounce, PWM, ADC, thermometer codes. Tags include `electronics`; milli-units (mV, mA, mW) for exact checking.

| # | slug | title | difficulty |
|---|---|---|---|
| 1 | `el-ohms-law-current` | Ohms Law Current | easy |
| 2 | `el-ohms-law-voltage` | Ohms Law Voltage | easy |
| 3 | `el-ohms-law-resistance` | Ohms Law Resistance | easy |
| 4 | `el-voltage-divider` | Voltage Divider Output | easy |
| 5 | `el-series-resistance` | Series Resistance | easy |
| 6 | `el-parallel-resistance` | Parallel Resistance | easy |
| 7 | `el-led-resistor` | LED Ballast Resistor | easy |
| 8 | `el-power-dissipation` | Power Dissipation Milliwatts | easy |
| 9 | `el-rc-time-constant` | RC Time Constant Microseconds | easy |
| 10 | `el-truth-table-and` | Logic And Lane | easy |
| 11 | `el-truth-table-xor` | Logic Xor Lane | easy |
| 12 | `el-debounce-window` | Debounce Event Window | medium |
| 13 | `el-duty-cycle-pwm` | PWM Duty Cycle Milli | easy |
| 14 | `el-adc-to-voltage` | ADC Code To Millivolts | easy |
| 15 | `el-binary-to-thermometer` | Binary Thermometer Code | easy |

Batch 5 complete: **+15**. Library was ≈ **481**.

---

## Batch 6 — Web/JS polish (19)

Status: **done**. Slug prefix `wp-*`. HTTP/web utility function problems (query strings, cookies, headers, URLs, pagination) — not HTML/CSS web challenges. Tags include `web` / `javascript` as appropriate.

| # | slug | title | difficulty |
|---|---|---|---|
| 1 | `wp-query-string-parse` | Query String Parse | easy |
| 2 | `wp-query-string-build` | Query String Build | easy |
| 3 | `wp-slugify-title` | Slugify Title | easy |
| 4 | `wp-clamp-number` | Clamp Number | easy |
| 5 | `wp-deep-merge-shallow` | Deep Merge Shallow | medium |
| 6 | `wp-unique-by-key` | Unique By Key | medium |
| 7 | `wp-group-by-key` | Group By Key | medium |
| 8 | `wp-paginate-slice` | Paginate Slice | easy |
| 9 | `wp-retry-delays` | Retry Delays | easy |
| 10 | `wp-etag-weak-match` | ETag Weak Match | easy |
| 11 | `wp-content-type-essence` | Content Type Essence | easy |
| 12 | `wp-path-join-url` | Path Join URL | easy |
| 13 | `wp-cookie-parse` | Cookie Parse | easy |
| 14 | `wp-set-cookie-flags` | Set Cookie Flags | easy |
| 15 | `wp-is-absolute-url` | Is Absolute URL | easy |
| 16 | `wp-normalize-header-name` | Normalize Header Name | easy |
| 17 | `wp-byte-size-format` | Byte Size Format | easy |
| 18 | `wp-range-header-parse` | Range Header Parse | medium |
| 19 | `wp-accept-language-best` | Accept Language Best | medium |

**Growth plan complete:** Batches 1–6 done. Library **500**.
