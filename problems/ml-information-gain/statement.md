Parent and child arrays are **class count vectors** of equal length. Entropy uses the same bit formula as `entropyBits` (unscaled).

`gain = H(parent) - (n_L H(left) + n_R H(right)) / n`.

Return `floor(1000 * gain)`.

## Constraints

- `left[i] + right[i] == parent[i]`
- Sums match across children
