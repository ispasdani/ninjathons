Shard integer keys with `key % shardCount`, using non-negative modulo: `((key % shardCount) + shardCount) % shardCount`.

Return the shard id for each key.

## Constraints

- `1 <= shardCount <= 10^4`
- `1 <= keys.length <= 10^4`
