Opening a database connection is slow, so servers keep a **pool** of open connections (clients) and lend them out. Model a pool of at most `max` clients.

Queries arrive in order; each is `[arrivalTime, duration]` (arrival times never decrease). For each query, in order:

1. If an existing client is free at the arrival time (its last query finished at or before then), use the **lowest-numbered** such client.
2. Otherwise, if fewer than `max` clients exist, open a new one (numbered 1, 2, … in order of creation).
3. Otherwise, wait for the client that becomes free **earliest** (lowest number on ties).

The query runs from `max(arrival, client free time)` for its duration. Output `client C at START`, adding ` (waited W)` if it had to wait.

## Constraints

- `1 <= max <= 20`, up to 10^4 queries, times and durations up to 10^6.
