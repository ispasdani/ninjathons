Simulate a Lamport logical clock starting at `0`. Parallel arrays `ops` and `times` (same length):

- `ops[i] == 0` — local event: increment clock, append new clock.
- `ops[i] == 1` — send: append clock unchanged.
- `ops[i] == 2` — receive: set `clock = max(clock, times[i]) + 1`, append clock.

## Constraints

- `0 <= ops.length <= 500`
- `0 <= times[i] <= 10^6`
