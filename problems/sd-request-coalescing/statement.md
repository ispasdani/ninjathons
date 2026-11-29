**Request coalescing** for in-flight GETs.

Each operation uses `keys[i]` and the request index is the op index among all ops.

- `0` — beginGet: if the same key is already in-flight, append its **leader** index; else start a new leader at this request index.
- `1` — endGet: clear in-flight state for that key.

Return outputs from `beginGet` (`0`).

## Constraints

- `1 <= ops.length <= 10^4`
