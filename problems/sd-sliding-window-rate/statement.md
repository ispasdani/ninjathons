**Sliding-window** rate limiting: for each request at time `times[i]`, allow it only if fewer than `limit` **previously allowed** requests fall in the half-open interval `(times[i] - window, times[i]]`.

Denied requests are not counted later. Return allow/deny for each input time in order.

## Constraints

- `1 <= limit <= 10^4`
- `1 <= window <= 10^4`
- `1 <= times.length <= 10^4`, non-decreasing times
