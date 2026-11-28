Network requests fail now and then. A common fix is to **retry with exponential backoff**: wait `baseDelay` ms after the first failure, twice that after the second, four times after the third, and so on, but never more than `maxDelay` per wait.

`outcomes[i]` is what attempt `i + 1` does: `"ok"`, `"retry"` (a temporary error such as a timeout or a 503) or `"fatal"` (an error retrying won't fix, such as a 404). Attempts past the end of the list succeed.

Make attempts until one succeeds, one fails fatally, or `maxAttempts` attempts have been made. There's no wait after the last attempt. Return `[attemptsMade, totalWaitMs, succeeded ? 1 : 0]`.

## Constraints

- `0 <= outcomes.length <= 30`, `1 <= maxAttempts <= 30`, `1 <= baseDelay <= 1000`, `baseDelay <= maxDelay <= 10^6`
