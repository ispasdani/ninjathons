Contiguous index folding without shuffling: for fold `fold` in `0..k-1`, the validation indices are every `k`-th index starting at `fold`:

`fold`, `fold + k`, `fold + 2k`, ... while `< n`.

Return that list in increasing order (natural construction order).

## Constraints

- `1 <= k <= n <= 10^4`
- `0 <= fold < k`
