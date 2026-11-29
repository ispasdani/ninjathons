Simulate a key-value cache with **TTL**.

Operations consume parallel streams (`keys`, `values`, `times`):

- `0` — **put** `keys[i]` = `values[i]` at time `times[i]`; expires when `time >= putTime + ttl` (exclusive end).
- `1` — **get** `keys[i]` at `times[i]`; append value if present and not expired, else `-1`.

Return outputs from get (`1`) only.

## Constraints

- `1 <= ttl <= 10^6`
- `1 <= ops.length <= 10^4`
