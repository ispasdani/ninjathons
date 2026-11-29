**Virtual nodes** on a consistent hash ring.

For each physical `nodes[i]`, place `replicas` virtual hashes `(nodes[i] * 10007 + r * 97) % 1000003` for `r = 0 … replicas-1`. Deduplicate identical hashes. Sort the ring.

For each key hash, walk the ring like consistent hashing and return the **physical node id** owning the chosen virtual hash.

## Constraints

- `1 <= nodes.length <= 50`, `1 <= replicas <= 20`
- `1 <= keyHashes.length <= 10^4`
