Bulkhead limiting concurrent work to `max` slots.

- `0` — acquire slot: append `true` if acquired, else `false`
- `1` — release slot: always append `true` (release is best-effort when count is zero)

## Constraints

- `1 <= max <= 100`
