Async UI (data that loads, a toast that appears) is tested with `findBy…` queries, which **retry** until the element shows up or a timeout passes.

The element is on screen during each interval `[from, to)` in `appear` (milliseconds). A `findBy` query started at time `s` checks at `s`, `s + interval`, `s + 2·interval`, … up to and including `s + timeout`. For each start time in `queries`, output `found at T` for the first check that sees the element, or `timed out at s + timeout`.

## Constraints

- Up to 20 intervals and 200 queries; times up to 10^5; `1 <= interval <= timeout <= 5000`.
