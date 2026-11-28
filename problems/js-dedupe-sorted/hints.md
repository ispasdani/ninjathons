## Hint

Keep a value if fewer than two values have been kept so far, or if it differs from the value kept two places back (`nums[k - 2]`).

## Hint

Because the array is sorted, comparing with two places back is enough to know whether this value already appears twice.
