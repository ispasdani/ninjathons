Simulate a **token bucket** rate limiter starting **full** at time `0`.

Each request is `ops[i] == 0` at time `ticks[i]` (other op codes are ignored but aligned). Before deciding:

1. Refill tokens: `tokens += (ticks[i] - lastTick) * refillPerTick`, capped at `capacity` (skip if time did not advance).
2. Allow iff at least one token remains; consuming one token on allow.

Return whether each request (`0`) is allowed.

## Constraints

- `1 <= capacity <= 10^4`
- `0 <= refillPerTick <= 10^4`
- `ops.length == ticks.length <= 10^4`
