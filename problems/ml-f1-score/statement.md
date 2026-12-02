For binary `0`/`1` labels, compute precision and recall as real ratios, then harmonic mean `F1 = 2PR / (P + R)`. Return `floor(10000 * F1)`.

If `P + R == 0`, return `0`.

## Constraints

- `1 <= n <= 10^4`
- Labels are `0` or `1`
