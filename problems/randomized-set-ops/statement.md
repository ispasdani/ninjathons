You maintain a set of integers for a practice drill. Process operations with companion values in `vals`:

- `0` — insert `vals[i]`: append `1` if the value was absent, else `0`.
- `1` — remove `vals[i]`: append `1` if it was present, else `0`.
- `2` — **pick for judging** — append the **smallest** value currently in the set (ties broken by value; an empty set never appears in tests).

Real contests might randomize; here the judge uses that deterministic minimum so answers stay exact.

## Constraints

- All op `2` calls happen while the set is non-empty.
- `vals` length equals the number of `0` and `1` operations combined.
