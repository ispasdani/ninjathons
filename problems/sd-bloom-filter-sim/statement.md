Simulate a **Bloom filter** with `m` bits and `k` hash functions.

Hash `i` (0-based): `(value * (i + 1) * 2654435761) % m`.

- `0` — add `values[i]` (set all hashed bits).
- `1` — mightContain: append `true` iff all `k` bits are set.

Return mightContain results.

## Constraints

- `1 <= m <= 10^4`, `1 <= k <= 8`
