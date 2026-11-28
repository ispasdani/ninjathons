## Hint

Wait number k (after the k-th failure) is `min(maxDelay, baseDelay * 2 ** (k - 1))`.

## Hint

In real code, add random jitter to each wait so thousands of clients don't all retry at the same instant.
