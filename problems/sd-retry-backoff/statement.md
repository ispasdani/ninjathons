Compute **exponential backoff** delay before a successful attempt.

Attempt `a` (0-based) succeeds if `successesOnAttempt[a] == 1` (array may be shorter than `maxAttempts`). On each failed attempt before success, add `baseDelay * 2^a` to the total delay.

If no attempt succeeds within `maxAttempts`, return `-1`.

## Constraints

- `1 <= maxAttempts <= 20`
- `1 <= baseDelay <= 10^4`
