## Hint

The popcount of `i` relates to `i >> 1` or `i & (i - 1)`.

## Hint

`ans[i] = ans[i >> 1] + (i & 1)` builds the table in one pass.
