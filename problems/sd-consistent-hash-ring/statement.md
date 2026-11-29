Route keys on a sorted **consistent-hash ring**.

`ring` is sorted unique node hashes. For each `keyHashes[i]`, choose the first ring node `>= keyHash`, wrapping to `ring[0]` if none. Return chosen node hash per key.

## Constraints

- `1 <= ring.length <= 10^4`, sorted strictly increasing
- `1 <= keyHashes.length <= 10^4`
