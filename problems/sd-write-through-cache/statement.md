**Write-through** cache backed by a durable store.

Per index `i` with key `keys[i]`:

- `0` — put `values[i]` into cache **and** store.
- `1` — get: cache hit returns cache value; else store value; missing → `-1`.
- `2` — invalidate key from cache only (store unchanged).

Return outputs from get (`1`).

## Constraints

- `1 <= ops.length <= 10^4`
