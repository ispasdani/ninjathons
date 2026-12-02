Decide whether a login attempt is **allowed** (`true`) under a sliding window limit.

`fails` and `lastFailTimes` are parallel arrays (same length) describing past attempts; `fails[i] > 0` marks a failed attempt at time `lastFailTimes[i]` (timestamps sorted non-decreasing).

Count failed attempts with `lastFailTimes[i] > now - lockMinutes`. Allow login when that count is **strictly less than** `maxFails`.

## Constraints

- `1 <= maxFails <= 100`
- `0 <= fails.length <= 10^4`, same length as `lastFailTimes`
- times are non-negative integers (minutes as plain ints in this stub)
