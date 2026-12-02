For dataset size `n`, shuffle indices `0..n-1` deterministically, then pick the first `k = floor(n * testRatioMilli / 10000)` shuffled positions as the **test set**. Return those indices **sorted ascending**.

**LCG** (same family as glibc `rand`): let `x` start at `seed`. Each draw sets `x = (x * 1103515245 + 12345) mod 2³¹`.

**Shuffle** (Fisher–Yates on `arr = [0..n-1]`): for `i` from `n-1` down to `1`, draw `x`, let `j = x mod (i + 1)`, swap `arr[i]` and `arr[j]`.

Test indices are `arr[0 .. k-1]` after the shuffle.

## Constraints

- `0 <= n <= 10^4`
- `0 <= testRatioMilli <= 10000`
- `0 <= seed < 2^31`
