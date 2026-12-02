For each sample, take the `k` classes with highest score (ties prefer **lower class index**). The sample is correct if `yTrue` is among them. Return `floor(10000 * accuracy)`.

## Constraints

- One score row per label
- `1 <= k <= num classes`
