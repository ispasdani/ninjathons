Bounded queue with backpressure. `vals` supplies enqueue payloads in order.

- `0` — try enqueue `vals[k]`; append `1` if accepted else `0`
- `1` — dequeue; append value or `-1` if empty

## Constraints

- `0 <= capacity <= 1000`
