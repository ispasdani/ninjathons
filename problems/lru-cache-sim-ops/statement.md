Simulate an LRU cache with positive capacity `capacity`. Parallel arrays `ops`, `keys`, and `values` describe each step (same length):

- `0` — get key `keys[i]`; append its value to output, or `-1` if missing
- `1` — put `keys[i]` → `values[i]` (insert or update); no output

Evict the least recently used key when capacity is exceeded.

## Constraints

- `1 <= capacity <= 3000`
- `0 <= keys[i], values[i] <= 10^4`
