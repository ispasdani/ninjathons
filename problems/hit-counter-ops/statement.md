Design a hit counter. Process paired arrays `ops` and `times` (same length):

- `0` — record a hit at timestamp `times[i]`
- `1` — getHits at timestamp `times[i]`: count hits in the **half-open** interval `(times[i] - 300, times[i]]` (strictly after `t - 300`, inclusive at `t`)

Append each getHits result to the output.

## Constraints

- `1 <= ops.length <= 10^4`
- `1 <= times[i] <= 10^6`
- Timestamps for hits are non-decreasing within a test case
