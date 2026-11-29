**Write-back** cache with explicit flush.

Per index `i` with key `keys[i]`:

- `0` — put `values[i]` into cache (marks dirty).
- `1` — get from cache (`-1` if absent).
- `2` — flush all dirty keys to store (no output).
- `3` — getFromStore: read store (`-1` if absent).

Return outputs from ops `1` and `3`.

## Constraints

- `1 <= ops.length <= 10^4`
