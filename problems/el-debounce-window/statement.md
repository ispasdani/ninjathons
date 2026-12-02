A noisy switch logs rising edges at integer timestamps `times` (non-decreasing, length up to 1000). With debounce window `window` (milliseconds, non-negative), keep an event when:

- it is the first timestamp, or
- `times[i] - lastKept >= window` where `lastKept` is the most recent kept event.

Return the kept timestamps in order. An empty `times` array yields `[]`.

## Constraints

- `0 <= len(times) <= 1000`
- `0 <= times[i] <= 10^9`, non-decreasing
- `0 <= window <= 10^6`
