An API lets each client make at most `limit` requests in any window of `windowMs` milliseconds. Write a function that returns a limiter, `allow(t)`, which keeps its own history in a closure: it returns `true` and records the request if fewer than `limit` **accepted** requests happened in the last `windowMs` milliseconds (times `t - windowMs < x <= t`), and `false` otherwise. Rejected requests aren't recorded.

Call it for each time in `times` (which never decreases) and return the results.

## Constraints

- `1 <= times.length <= 10^5`, `0 <= times[i] <= 10^9`
- `1 <= limit <= 1000`, `1 <= windowMs <= 10^6`
