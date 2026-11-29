**Leaky bucket** starting empty at time `0`.

At each aligned `(ops[i], ticks[i])` with `ops[i]==0` request:

1. Leak: `level -= (ticks[i]-lastTick)*leakPerTick` (floor at 0).
2. Admit iff `level + 1 <= capacity`; on admit, `level++`.

Return admit booleans for each request op.

## Constraints

- `1 <= capacity <= 10^4`
