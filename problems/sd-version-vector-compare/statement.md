Version vectors track per-replica counters. Compare vectors `a` and `b` (same length).

- Return `"equal"` if every component matches.
- Return `"before"` if `a` is strictly dominated by `b` (all `a[i] <= b[i]` and at least one strict `<`).
- Return `"after"` if `a` strictly dominates `b`.
- Otherwise return `"concurrent"` (updates happened in parallel).

## Constraints

- `1 <= a.length <= 50`, `a.length == b.length`
- `0 <= a[i], b[i] <= 10^6`
