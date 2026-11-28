Compare two algorithms by counting their steps. `sorted` is in ascending order with no repeats. For each query `q`, count:

- **linear**: scan from the start, counting each element you look at, and stop at the first element that is `>= q` (or at the end of the array).
- **binary**: with `lo = 0` and `hi = n - 1`, while `lo <= hi`: count a step, look at `mid = floor((lo + hi) / 2)`; stop if it equals `q`, otherwise move `lo` to `mid + 1` or `hi` to `mid - 1`.

Return `[linear, binary]` for each query.

## Constraints

- `0 <= sorted.length <= 10^4`, up to 500 queries, all values between `-10^9` and `10^9`.
