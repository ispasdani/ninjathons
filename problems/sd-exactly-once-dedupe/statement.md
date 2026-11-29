Filter a batch of event ids to those still needing processing. Return ids from `batchIds` that are not in `processed`, preserving order and keeping only the first occurrence of each id within the batch.

## Constraints

- `0 <= batchIds.length <= 10^4`
